import { embedText } from "./embeddings";
import { buildRagSystemPrompt, SYSTEM_PROMPT } from "./prompts";
import { createAdminClient } from "@/lib/supabase/admin";
import { zhipuChat } from "./zhipu";
import type { AIMessage, Citation, RAGChunk } from "@/lib/types";

export interface RAGSearchOptions {
  limit?: number;
  minSimilarity?: number;
  moduleId?: number;
  book?: string;
}

export async function searchKnowledge(
  query: string,
  options: RAGSearchOptions = {},
) {
  const queryEmbedding = await embedText(query);
  const supabase = createAdminClient();

  let chunks: RAGChunk[] = [];

  const { data, error } = await supabase.rpc("match_knowledge_chunks", {
    query_embedding: queryEmbedding,
    match_limit: options.limit ?? 5,
    min_similarity: options.minSimilarity ?? 0,
  });

  if (!error && data) {
    chunks = data as RAGChunk[];
  } else {
    // 当前 Supabase 项目还没有 match_knowledge_chunks 函数时，
    // 回退为拉取全量向量并在服务端做余弦相似度排序。
    const { data: rows, error: fallbackError } = await supabase
      .from("knowledge_chunks")
      .select(
        "id,content,source_book,chapter,page_range,module_id,topic,depth_level,embedding",
      );

    if (fallbackError) {
      throw new Error(`向量检索失败：${fallbackError.message}`);
    }

    chunks = (rows ?? [])
      .map((row) => {
        const embedding = parseEmbedding(row.embedding);
        return {
          ...row,
          similarity: cosineSimilarity(queryEmbedding, embedding),
        };
      })
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, options.limit ?? 5);
  }

  if (options.moduleId) {
    chunks = chunks.filter((chunk) => chunk.module_id === options.moduleId);
  }

  if (options.book) {
    chunks = chunks.filter((chunk) =>
      chunk.source_book.toLowerCase().includes(options.book!.toLowerCase()),
    );
  }

  return chunks;
}

function parseEmbedding(value: unknown) {
  if (Array.isArray(value)) return value as number[];
  if (typeof value === "string") {
    try {
      return JSON.parse(value) as number[];
    } catch {
      return [];
    }
  }
  return [];
}

function cosineSimilarity(a: number[], b: number[]) {
  if (!a.length || !b.length) return 0;
  const length = Math.min(a.length, b.length);
  let dot = 0;
  let normA = 0;
  let normB = 0;

  for (let index = 0; index < length; index += 1) {
    dot += a[index] * b[index];
    normA += a[index] * a[index];
    normB += b[index] * b[index];
  }

  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

export function chunksToContext(chunks: RAGChunk[]) {
  if (chunks.length === 0) {
    return "未检索到匹配的教材片段，请基于教材框架谨慎回答，并明确告知未找到对应页码。";
  }

  return chunks
    .map(
      (chunk, index) =>
        `[片段${index + 1} | ${chunk.source_book} | ${chunk.chapter} | ${chunk.page_range ?? "页码未标注"}]
${chunk.content}`,
    )
    .join("\n\n");
}

export function chunksToCitations(chunks: RAGChunk[]): Citation[] {
  return chunks.map((chunk) => ({
    book: chunk.source_book,
    chapter: chunk.chapter,
    page: chunk.page_range ?? "页码未标注",
    excerpt: chunk.content.slice(0, 180),
    similarity: chunk.similarity,
  }));
}

export async function generateRagAnswer(input: {
  query: string;
  history?: AIMessage[];
  chunks: RAGChunk[];
}) {
  const history = (input.history ?? [])
    .filter((message) => message.role !== "system")
    .slice(-8);

  if (input.chunks.length === 0) {
    const answer = await zhipuChat(
      [
        { role: "system", content: SYSTEM_PROMPT },
        ...history,
        { role: "user", content: input.query },
      ],
      { temperature: 0.5 },
    );
    return { answer, citations: [] };
  }

  const context = chunksToContext(input.chunks);
  const system = buildRagSystemPrompt(context);

  const answer = await zhipuChat(
    [
      { role: "system", content: system },
      ...history,
      { role: "user", content: input.query },
    ],
    { temperature: 0.5 },
  );

  return {
    answer,
    citations: chunksToCitations(input.chunks),
  };
}

export async function answerWithRag(input: {
  query: string;
  history?: AIMessage[];
  searchOptions?: RAGSearchOptions;
}) {
  const chunks = await searchKnowledge(input.query, input.searchOptions);
  return generateRagAnswer({
    query: input.query,
    history: input.history,
    chunks,
  });
}
