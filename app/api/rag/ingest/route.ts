import pdfParse from "pdf-parse";

import { embedTexts } from "@/lib/ai/embeddings";
import { createAdminClient } from "@/lib/supabase/admin";

export const runtime = "nodejs";
export const maxDuration = 300;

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

export async function POST(request: Request) {
  let text = "";
  let sourceBook = "";
  let chapter = "";
  let moduleId: number | undefined;
  let depthLevel = "教材";
  let pageRange = "";

  const contentType = request.headers.get("content-type") ?? "";

  if (contentType.includes("multipart/form-data")) {
    const formData = await request.formData();
    const file = formData.get("file");
    sourceBook = String(formData.get("sourceBook") ?? "");
    chapter = String(formData.get("chapter") ?? "");
    moduleId = formData.get("moduleId")
      ? Number(formData.get("moduleId"))
      : undefined;
    depthLevel = String(formData.get("depthLevel") ?? "教材");
    pageRange = String(formData.get("pageRange") ?? "");

    if (!(file instanceof File)) {
      return Response.json({ error: "缺少 PDF 文件" }, { status: 400 });
    }
    const buffer = Buffer.from(await file.arrayBuffer());
    const parsed = await pdfParse(buffer);
    text = parsed.text;
  } else {
    const body = await request.json().catch(() => ({}));
    text = String(body.text ?? "");
    sourceBook = String(body.sourceBook ?? "");
    chapter = String(body.chapter ?? "");
    moduleId = body.moduleId ? Number(body.moduleId) : undefined;
    depthLevel = String(body.depthLevel ?? "教材");
    pageRange = String(body.pageRange ?? "");
  }

  if (!text.trim()) {
    return Response.json({ error: "缺少待入库文本" }, { status: 400 });
  }

  const chunks = chunkText(text);
  const embeddings = await embedTexts(chunks);
  const hasSupabase =
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
    Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);

  if (hasSupabase) {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("knowledge_chunks")
      .insert(
        chunks.map((content, index) => ({
          content,
          embedding: embeddings[index],
          source_book: sourceBook || "未知教材",
          chapter: chapter || "未标注章节",
          page_range: pageRange || null,
          module_id: moduleId,
          depth_level: depthLevel,
        })),
      )
      .select("id, source_book, chapter");

    if (error) {
      return Response.json(
        { error: `向量入库失败：${error.message}` },
        { status: 500 },
      );
    }

    return Response.json({
      ingested: data?.length ?? 0,
      chunks: data,
    });
  }

  return Response.json({
    ingested: chunks.length,
    chunks: chunks.slice(0, 5).map((content, index) => ({
      id: crypto.randomUUID(),
      source_book: sourceBook || "未知教材",
      chapter: chapter || "未标注章节",
      chunk_index: index,
      content,
    })),
    message: "未配置 Supabase，已完成本地解析与向量化预览。",
  });
}
