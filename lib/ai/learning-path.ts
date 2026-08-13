import { buildLearningPathPrompt } from "./prompts";
import { zhipuJson } from "./zhipu";
import type { LearningPathResult } from "@/lib/types";

const fallbackPath: LearningPathResult = {
  title: "本周均衡复习计划",
  summary: "当前数据不足，先按三本教材的核心模块均衡推进。",
  weeklyGoal: "完成薄弱模块复习，并保持闪卡节奏。",
  focusAreas: ["货币政策", "AD-AS 模型", "市场失灵"],
  dailyTasks: [
    {
      id: "task-1",
      title: "复习央行与货币政策",
      type: "知识",
      moduleId: "module-8",
      topicId: "monetary-policy-tools",
      estimatedMinutes: 35,
      priority: "high",
      reason: "该模块是金融专硕高频考点。",
    },
    {
      id: "task-2",
      title: "完成到期闪卡复习",
      type: "闪卡",
      estimatedMinutes: 15,
      priority: "medium",
      reason: "保持间隔重复节奏。",
    },
    {
      id: "task-3",
      title: "费曼检验：IS-LM 模型",
      type: "费曼",
      moduleId: "module-8",
      topicId: "islm-model",
      estimatedMinutes: 15,
      priority: "medium",
      reason: "通过输出检验理解程度。",
    },
  ],
  suggestions: [
    "先完成错题重练，再进入新知识。",
    "每天固定 15 分钟闪卡，利用碎片时间。",
  ],
  metrics: {
    microAccuracy: 0,
    macroAccuracy: 0,
    financeAccuracy: 0,
    dueFlashcards: 0,
    weakTopics: [],
  },
};

export async function generateLearningPath(input: {
  progress: Record<string, number>;
  quizAccuracy: Record<string, number>;
  errorDistribution: Record<string, number>;
  dueFlashcards: number;
  studyMinutes: number;
  preferences?: string;
}) {
  if (!process.env.ZHIPU_API_KEY) {
    return fallbackPath;
  }

  const prompt = buildLearningPathPrompt(input);
  return zhipuJson<LearningPathResult>([
    {
      role: "user",
      content: prompt,
    },
  ]);
}
