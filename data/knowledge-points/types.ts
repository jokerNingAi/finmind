export type DepthLevel = "通识" | "教材" | "考研" | "前沿";

export interface FormulaBlock {
  latex: string;
  plain: string;
}

export interface CaseStudy {
  title: string;
  year: string;
  event: string;
  theory: string;
  analysis: string;
  data: string;
  question: string;
}

export interface CrossLink {
  moduleId: string;
  topicId?: string;
  label: string;
  reason: string;
}

export interface DepthSection {
  intro: string;
  keyPoints: string[];
  formulas: FormulaBlock[];
  examples: string[];
  examTips: string[];
  mistakes: string[];
  frontier: string[];
  reading: string[];
}

export interface KnowledgePoint {
  id: string;
  moduleId: string;
  title: string;
  subtitle: string;
  book: string;
  chapter: string;
  pageRange: string;
  difficulty: 1 | 2 | 3;
  estimatedMinutes: number;
  oneLiner: string;
  analogy: string;
  crossDiscipline: string;
  nextQuestion: string;
  tags: string[];
  cases: CaseStudy[];
  crossLinks: CrossLink[];
  depth: Record<DepthLevel, DepthSection>;
}
