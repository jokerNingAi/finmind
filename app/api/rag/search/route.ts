import { searchKnowledge } from "@/lib/ai/rag";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const query = String(body.query ?? "");

  if (!query) {
    return Response.json({ error: "缺少 query" }, { status: 400 });
  }

  const hasRagEnv =
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
    Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);

  if (!hasRagEnv) {
    return Response.json({
      chunks: [],
      message: "未配置 Supabase 环境变量，无法执行向量检索。",
    });
  }

  try {
    const chunks = await searchKnowledge(query, {
      limit: Number(body.limit ?? 5),
      minSimilarity: Number(body.minSimilarity ?? 0),
      moduleId: body.moduleId ? Number(body.moduleId) : undefined,
      book: body.book,
    });
    return Response.json({ chunks });
  } catch (error) {
    return Response.json(
      {
        chunks: [],
        error: error instanceof Error ? error.message : "向量检索失败",
      },
      { status: 500 },
    );
  }
}
