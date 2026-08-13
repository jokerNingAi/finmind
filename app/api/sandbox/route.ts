import { SYSTEM_PROMPT } from "@/lib/ai/prompts";
import { runSandboxScenario } from "@/lib/ai/sandbox-engine";
import { zhipuChat } from "@/lib/ai/zhipu";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const scenario = String(body.scenario ?? "custom");
  const params = body.params ?? {};
  const question = String(body.question ?? "");

  if (question && process.env.ZHIPU_API_KEY) {
    try {
      const explanation = await zhipuChat([
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: `请进行经济沙盘推演，并逐步解释。用户问题：${question}`,
        },
      ]);
      return Response.json({ explanation });
    } catch (error) {
      return Response.json(
        {
          explanation:
            error instanceof Error ? error.message : "AI 沙盘推演失败",
        },
        { status: 500 },
      );
    }
  }

  const result = runSandboxScenario(scenario, params);
  return Response.json({
    ...result,
    explanation: result.steps.join(" "),
  });
}
