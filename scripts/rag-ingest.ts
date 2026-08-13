import { readFile } from "node:fs/promises";
import path from "node:path";
import pdfParse from "pdf-parse";

import { embedTexts } from "../lib/ai/embeddings";
import { createAdminClient } from "../lib/supabase/admin";

function chunkText(text: string, maxLength = 650, overlap = 80) {
  const clean = text.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  const chunks: string[] = [];
  let start = 0;

  while (start < clean.length) {
    const end = Math.min(start + maxLength, clean.length);
    const chunk = clean.slice(start, end).trim();
    if (chunk) chunks.push(chunk);
    if (end >= clean.length) break;
    start = Math.max(start + 1, end - overlap);
  }

  return chunks;
}

function argValue(name: string) {
  const index = process.argv.indexOf(`--${name}`);
  return index >= 0 ? process.argv[index + 1] : undefined;
}

async function main() {
  const filePath = argValue("file");
  const sourceBook = argValue("sourceBook") ?? "未知教材";
  const chapter = argValue("chapter") ?? "未标注章节";
  const moduleId = argValue("moduleId") ? Number(argValue("moduleId")) : undefined;
  const depthLevel = argValue("depthLevel") ?? "教材";
  const pageRange = argValue("pageRange") ?? "";

  if (!filePath) {
    console.error(
      "用法：pnpm rag:ingest -- --file <PDF路径> --sourceBook <书名> --chapter <章节> --moduleId <模块编号> --depthLevel <通识|教材|考研|前沿>",
    );
    process.exit(1);
  }

  const buffer = await readFile(path.resolve(filePath));
  const parsed = await pdfParse(buffer);
  const chunks = chunkText(parsed.text);
  const embeddings = await embedTexts(chunks);

  console.log(`解析完成：${parsed.numpages} 页，切分 ${chunks.length} 个文本块。`);

  const hasSupabase =
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
    Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);

  if (!hasSupabase) {
    console.log("未配置 Supabase，仅输出本地向量化预览。");
    console.log(
      chunks.slice(0, 3).map((chunk) => chunk.slice(0, 120)).join("\n---\n"),
    );
    return;
  }

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("knowledge_chunks")
    .insert(
      chunks.map((content, index) => ({
        content,
        embedding: embeddings[index],
        source_book: sourceBook,
        chapter,
        page_range: pageRange || null,
        module_id: moduleId,
        depth_level: depthLevel,
      })),
    )
    .select("id, source_book, chapter");

  if (error) {
    console.error("入库失败：", error.message);
    process.exit(1);
  }

  console.log(`成功入库 ${data?.length ?? 0} 个知识分块。`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
