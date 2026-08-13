import { knowledgePoints } from "../data/knowledge-points";
import { embedTexts } from "../lib/ai/embeddings";
import { createAdminClient } from "../lib/supabase/admin";

function sectionText(point: (typeof knowledgePoints)[number], level: string) {
  const section = point.depth[level as keyof typeof point.depth];
  return [
    `# ${point.title}`,
    `层级：${level}`,
    `一句话理解：${point.oneLiner}`,
    `生活化比喻：${point.analogy}`,
    section.intro,
    `关键要点：${section.keyPoints.join("；")}`,
    section.formulas.length
      ? `公式：${section.formulas.map((item) => item.latex).join("；")}`
      : "",
    section.examTips.length
      ? `高频考点：${section.examTips.join("；")}`
      : "",
    section.mistakes.length
      ? `易错点：${section.mistakes.join("；")}`
      : "",
    section.frontier.length
      ? `前沿与政策：${section.frontier.join("；")}`
      : "",
  ]
    .filter(Boolean)
    .join("\n");
}

async function main() {
  const levels = ["通识", "教材", "考研", "前沿"] as const;
  const chunks = knowledgePoints.flatMap((point) =>
    levels.map((level) => ({
      content: sectionText(point, level),
      source_book: point.book,
      chapter: point.chapter,
      page_range: "对应教材章节",
      module_id: Number(point.moduleId.replace("module-", "")),
      topic: point.id,
      depth_level: level,
    })),
  );

  console.log(`准备写入 ${chunks.length} 个知识分块。`);
  const texts = chunks.map((chunk) => chunk.content);
  const embeddings = await embedTexts(texts);

  const hasSupabase =
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
    Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);

  if (!hasSupabase) {
    console.log("未配置 Supabase，仅完成本地向量化。");
    return;
  }

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("knowledge_chunks")
    .insert(
      chunks.map((chunk, index) => ({
        ...chunk,
        embedding: embeddings[index],
      })),
    )
    .select("id, source_book, chapter");

  if (error) {
    console.error("知识库写入失败：", error.message);
    process.exit(1);
  }

  console.log(`成功写入 ${data?.length ?? 0} 个知识分块。`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
