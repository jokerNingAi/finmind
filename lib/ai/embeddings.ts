import { ZHIPU_BASE_URL } from "./zhipu";

const EMBEDDING_MODEL =
  process.env.ZHIPU_EMBEDDING_MODEL || "embedding-3";

function hashEmbedding(text: string, dimensions = 1024) {
  // 无 API Key 时的本地降级向量。它不是语义模型，但可让本地开发流程跑通。
  const vector = new Array<number>(dimensions).fill(0);
  const normalized = text.trim().toLowerCase();

  for (let index = 0; index < normalized.length; index += 1) {
    const code = normalized.charCodeAt(index);
    const position = (code * 31 + index * 17) % dimensions;
    vector[position] += 1;
  }

  const norm = Math.sqrt(
    vector.reduce((sum, value) => sum + value * value, 0),
  );
  return norm === 0 ? vector : vector.map((value) => value / norm);
}

async function requestEmbeddings(texts: string[]) {
  const response = await fetch(`${ZHIPU_BASE_URL}/embeddings`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.ZHIPU_API_KEY ?? ""}`,
    },
    body: JSON.stringify({
      model: EMBEDDING_MODEL,
      input: texts,
      dimensions: 1024,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`智谱 Embedding API 请求失败：${response.status} ${errorText}`);
  }

  const data = await response.json();
  const embeddings = data.data as Array<{ embedding: number[] }>;
  return embeddings.map((item) => item.embedding);
}

export async function embedText(text: string) {
  if (!process.env.ZHIPU_API_KEY) {
    return hashEmbedding(text);
  }

  const embeddings = await requestEmbeddings([text]);
  return embeddings[0];
}

export async function embedTexts(texts: string[]) {
  if (texts.length === 0) return [];
  if (!process.env.ZHIPU_API_KEY) {
    return texts.map((text) => hashEmbedding(text));
  }

  const batches: string[][] = [];
  for (let index = 0; index < texts.length; index += 8) {
    batches.push(texts.slice(index, index + 8));
  }

  const result: number[][] = [];
  for (const batch of batches) {
    const batchResult = await requestEmbeddings(batch);
    result.push(...batchResult);
  }

  return result;
}
