import {
  chapterSeeds,
  getChapterSeed,
  getNextSeed,
  getPreviousSeed,
  type ChapterSeed,
} from "./chapters";
import { getModuleCases } from "./cases";
import type {
  CaseStudy,
  CrossLink,
  DepthLevel,
  DepthSection,
  FormulaBlock,
  KnowledgePoint,
} from "./types";

const CROSS_DISCIPLINE: Record<string, string> = {
  "module-1": "与心理学中的稀缺心态、政治学中的政策权衡有关。",
  "module-2": "与心理学中的效用与满足感、法学中的税收制度有关。",
  "module-3": "与博弈论、产业组织和管理学中的竞争战略有关。",
  "module-4": "与环境科学、法学、信息科学和公共管理有关。",
  "module-5": "与统计学、国民经济核算和社会福利测量有关。",
  "module-6": "与会计学、金融学和支付技术有关。",
  "module-7": "与金融工程、行为金融和公司金融有关。",
  "module-8": "与政治经济学、中央银行学和宏观金融有关。",
  "module-9": "与劳动经济学、社会政策和国际经济有关。",
  "module-10": "与增长理论、发展经济学和创新经济学有关。",
  "module-11": "与公共财政、政治经济学和债务管理有关。",
  "module-12": "与国际金融、地缘政治和金融稳定有关。",
};

function difficultyFor(moduleId: string): 1 | 2 | 3 {
  if (["module-1", "module-2", "module-5", "module-6"].includes(moduleId)) {
    return 1;
  }
  if (["module-3", "module-4", "module-7", "module-9", "module-10"].includes(moduleId)) {
    return 2;
  }
  return 3;
}

function section(seed: ChapterSeed, level: DepthLevel): DepthSection {
  const formula = seed.formulaLatex
    ? [{ latex: seed.formulaLatex, plain: seed.formulaPlain ?? seed.oneLiner }]
    : [];

  if (level === "通识") {
    return {
      intro: `${seed.oneLiner}\n\n一个生活化理解：${seed.analogy}`,
      keyPoints: [seed.oneLiner, seed.analogy],
      formulas: [],
      examples: [],
      examTips: [],
      mistakes: [],
      frontier: seed.frontier.slice(0, 2),
      reading: ["教材对应章节概览", "国家统计局或主要央行公开数据页面"],
    };
  }

  if (level === "教材") {
    return {
      intro: `${seed.subtitle}。${seed.oneLiner}`,
      keyPoints: seed.keyPoints,
      formulas: formula,
      examples: [
        ...seed.keyPoints.slice(0, 3).map((point) => `以“${point}”为线索理解本章。`),
      ],
      examTips: seed.examFocus.slice(0, 3),
      mistakes: seed.commonMistakes,
      frontier: [],
      reading: ["教材对应章节精读", "课后习题与本章小结"],
    };
  }

  if (level === "考研") {
    return {
      intro: `严格定义与推导重点：${seed.subtitle}。`,
      keyPoints: seed.examFocus,
      formulas: formula,
      examples: [],
      examTips: [
        ...seed.examFocus.map((point) => `高频考点：${point}`),
        "注意与相关模块交叉出题。",
      ],
      mistakes: seed.commonMistakes,
      frontier: [],
      reading: ["金融专硕 431 历年真题", "名校考研真题分类汇编"],
    };
  }

  return {
    intro: `现实政策与学术前沿：${seed.frontier[0] ?? seed.subtitle}。`,
    keyPoints: seed.frontier,
    formulas: formula,
    examples: [],
    examTips: [],
    mistakes: [],
    frontier: seed.frontier,
    reading: ["NBER / IMF / BIS 工作论文", "2024-2026 央行货币政策执行报告"],
  };
}

function makeKnowledgePoint(seed: ChapterSeed): KnowledgePoint {
  return {
    id: seed.id,
    moduleId: seed.moduleId,
    title: seed.title,
    subtitle: seed.subtitle,
    book: seed.book,
    chapter: seed.chapter,
    pageRange: "对应教材章节，精确页码以 RAG 检索结果为准",
    difficulty: difficultyFor(seed.moduleId),
    estimatedMinutes: Math.max(20, seed.keyPoints.length * 4 + 10),
    oneLiner: seed.oneLiner,
    analogy: seed.analogy,
    crossDiscipline: CROSS_DISCIPLINE[seed.moduleId] ?? "与其他学科存在交叉联系。",
    nextQuestion: seed.nextQuestion,
    tags: seed.keyPoints,
    cases: getModuleCases(seed.moduleId),
    crossLinks: seed.crossLinks,
    depth: {
      通识: section(seed, "通识"),
      教材: section(seed, "教材"),
      考研: section(seed, "考研"),
      前沿: section(seed, "前沿"),
    },
  };
}

export const knowledgePoints: KnowledgePoint[] =
  chapterSeeds.map(makeKnowledgePoint);

export function getKnowledgePoint(id: string) {
  return knowledgePoints.find((point) => point.id === id);
}

export function getKnowledgePointsByModule(moduleId: string) {
  return knowledgePoints.filter((point) => point.moduleId === moduleId);
}

export function getKnowledgePointNeighbors(id: string) {
  const current = getChapterSeed(id);
  const previous = getPreviousSeed(id);
  const next = getNextSeed(id);
  return {
    current,
    previous,
    next,
  };
}

export function getAllKnowledgePointIds() {
  return knowledgePoints.map((point) => point.id);
}

export type {
  KnowledgePoint,
  DepthLevel,
  DepthSection,
  CaseStudy,
  CrossLink,
  FormulaBlock,
};
