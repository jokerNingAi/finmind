export type ChatRole = "system" | "user" | "assistant";

export interface AIMessage {
  role: ChatRole;
  content: string;
}

export interface Citation {
  book: string;
  chapter: string;
  page: string;
  excerpt: string;
  similarity: number;
}

export interface RAGChunk {
  id: string;
  content: string;
  source_book: string;
  chapter: string;
  page_range: string | null;
  module_id: number | null;
  topic: string | null;
  depth_level: string;
  similarity: number;
}

export interface FeynmanEvaluation {
  accuracyScore: number;
  clarityScore: number;
  completenessScore: number;
  logicScore: number;
  totalScore: number;
  level: "入门" | "进阶" | "精通" | "大师";
  feedback: string[];
  suggestions: string[];
  modelExplanation: string;
}

export interface DailyTask {
  id: string;
  title: string;
  type: "知识" | "测验" | "闪卡" | "费曼" | "项目";
  moduleId?: string;
  topicId?: string;
  estimatedMinutes: number;
  priority: "high" | "medium" | "low";
  reason: string;
}

export interface LearningPathResult {
  title: string;
  summary: string;
  weeklyGoal: string;
  focusAreas: string[];
  dailyTasks: DailyTask[];
  suggestions: string[];
  metrics: {
    microAccuracy: number;
    macroAccuracy: number;
    financeAccuracy: number;
    dueFlashcards: number;
    weakTopics: string[];
  };
}

export interface SandboxParams {
  interestRate: number;
  reserveRequirement: number;
  taxRate: number;
  governmentSpending: number;
  moneySupply: number;
  exchangeRate: number;
  priceLevel: number;
  expectedInflation: number;
  marginalPropensityToConsume: number;
}

export interface SandboxPoint {
  name: string;
  [key: string]: string | number;
}

export interface SandboxResult {
  scenario: string;
  model: string;
  summary: string;
  inputs: SandboxParams;
  outputs: Record<string, number>;
  chartData: SandboxPoint[];
  tableData: Array<Record<string, string | number>>;
  steps: string[];
  risks: string[];
}
