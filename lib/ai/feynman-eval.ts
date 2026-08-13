import { buildFeynmanPrompt } from "./prompts";
import { zhipuJson } from "./zhipu";
import type { FeynmanEvaluation } from "@/lib/types";

export function heuristicFeynmanScore(input: {
  concept: string;
  standardDefinition: string;
  userExplanation: string;
}): FeynmanEvaluation {
  const text = input.userExplanation.trim();
  const length = text.length;
  const containsConcept = text.includes(input.concept);
  const containsExample =
    /比如|例如|像|假设|想象|朋友|生活中/.test(text);
  const containsCause =
    /因为|所以|导致|因此|从而|先|然后|最终/.test(text);

  const accuracyScore = Math.min(
    100,
    Math.round(50 + (containsConcept ? 30 : 0) + Math.min(20, length / 20)),
  );
  const clarityScore = Math.min(
    100,
    Math.round(45 + (containsExample ? 40 : 0) + Math.min(15, length / 30)),
  );
  const completenessScore = Math.min(
    100,
    Math.round(40 + (containsConcept ? 25 : 0) + Math.min(25, length / 24)),
  );
  const logicScore = Math.min(
    100,
    Math.round(45 + (containsCause ? 40 : 0) + Math.min(15, length / 25)),
  );

  const totalScore = Math.round(
    accuracyScore * 0.4 +
      clarityScore * 0.3 +
      completenessScore * 0.2 +
      logicScore * 0.1,
  );
  const level: FeynmanEvaluation["level"] =
    totalScore >= 90
      ? "大师"
      : totalScore >= 75
        ? "精通"
        : totalScore >= 60
          ? "进阶"
          : "入门";

  return {
    accuracyScore,
    clarityScore,
    completenessScore,
    logicScore,
    totalScore,
    level,
    feedback: [
      containsExample ? "用了生活化表达，容易理解。" : "可以增加一个生活化比喻。",
      containsCause ? "因果链比较清楚。" : "建议补全因果链。",
    ],
    suggestions: [
      "尝试用一句话先给结论，再展开解释。",
      "把专业术语替换成日常语言后再复述一遍。",
    ],
    modelExplanation: `${input.concept}可以用一个生活场景来理解：${input.standardDefinition}`,
  };
}

export async function evaluateFeynman(input: {
  concept: string;
  standardDefinition: string;
  userExplanation: string;
}) {
  if (!process.env.ZHIPU_API_KEY) {
    return heuristicFeynmanScore(input);
  }

  const prompt = buildFeynmanPrompt(input);
  return zhipuJson<FeynmanEvaluation>([
    {
      role: "user",
      content: prompt,
    },
  ]);
}
