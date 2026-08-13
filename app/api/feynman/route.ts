import { evaluateFeynman } from "@/lib/ai/feynman-eval";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const concept = String(body.concept ?? "");
  const standardDefinition = String(body.standardDefinition ?? "");
  const userExplanation = String(body.userExplanation ?? "");

  if (!concept || !userExplanation) {
    return Response.json(
      { error: "缺少 concept 或 userExplanation" },
      { status: 400 },
    );
  }

  const result = await evaluateFeynman({
    concept,
    standardDefinition,
    userExplanation,
  });
  return Response.json(result);
}
