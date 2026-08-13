import { quizBank } from "@/data/quiz-bank";
import { buildQuizPrompt } from "@/lib/ai/prompts";
import { zhipuJson } from "@/lib/ai/zhipu";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const moduleId = body.moduleId as string | undefined;
  const topic = String(body.topic ?? "金融经济学核心概念");
  const count = Number(body.count ?? 5);
  const level = (body.level ?? "教材") as "通识" | "教材" | "考研";

  if (process.env.ZHIPU_API_KEY) {
    try {
      const questions = await zhipuJson(
        [
          {
            role: "user",
            content: buildQuizPrompt({ topic, level, count }),
          },
        ],
      );
      return Response.json({ questions });
    } catch {
      // AI 出题失败时回退到本地题库。
    }
  }

  const filtered = moduleId
    ? quizBank.filter((question) => question.moduleId === moduleId)
    : quizBank;

  return Response.json({
    questions: filtered.slice(0, count),
  });
}
