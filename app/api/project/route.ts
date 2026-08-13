import { buildProjectFeedbackPrompt } from "@/lib/ai/prompts";
import { zhipuJson } from "@/lib/ai/zhipu";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const projectTitle = String(body.projectTitle ?? "项目");
  const requirements = String(body.requirements ?? "");
  const submission = String(body.submission ?? "");

  if (!submission) {
    return Response.json({ error: "缺少 submission" }, { status: 400 });
  }

  if (process.env.ZHIPU_API_KEY) {
    try {
      const result = await zhipuJson([
        {
          role: "user",
          content: buildProjectFeedbackPrompt({
            projectTitle,
            goals: requirements,
            submission,
            requirements,
          }),
        },
      ]);
      return Response.json(result);
    } catch {
      // 回退到本地评价。
    }
  }

  const score = Math.min(92, Math.max(55, 62 + Math.floor(submission.length / 200)));
  return Response.json({
    score,
    summary: "本地降级评价：提交内容已接收，配置智谱 API 后可由 AI 给出完整评审。",
    strengths: ["内容有基本结构", "体现了主动输出"],
    weaknesses: ["理论依据可以更具体", "数据支撑可以加强"],
    logicIssues: ["注意区分相关关系与因果关系"],
    improvements: ["每个结论后补充教材依据", "增加 2024-2026 时事数据"],
    referenceDraft: "围绕目标、理论、数据、政策含义和风险提示展开。",
  });
}
