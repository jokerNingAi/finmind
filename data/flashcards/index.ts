import { knowledgePoints } from "@/data/knowledge-points";

export interface FlashcardSeed {
  id: string;
  moduleId: string;
  topicId: string;
  deck: string;
  front: string;
  back: string;
  hint: string;
  source: string;
}

function buildFlashcardsForPoint(
  point: (typeof knowledgePoints)[number],
): FlashcardSeed[] {
  const conceptCard: FlashcardSeed = {
    id: `${point.id}-concept`,
    moduleId: point.moduleId,
    topicId: point.id,
    deck: "概念卡",
    front: `什么是“${point.title}”？`,
    back: `${point.oneLiner}\n\n生活化理解：${point.analogy}`,
    hint: `可以从“${point.tags.slice(0, 3).join("、")}”这些关键词入手。`,
    source: `${point.book} ${point.chapter}`,
  };

  const recallCard: FlashcardSeed = {
    id: `${point.id}-recall`,
    moduleId: point.moduleId,
    topicId: point.id,
    deck: "主动回忆卡",
    front: `先不要看答案：请说出“${point.title}”的三个关键要素。`,
    back: point.tags.slice(0, 3).join("；"),
    hint: point.analogy,
    source: `${point.book} ${point.chapter}`,
  };

  return [conceptCard, recallCard];
}

export const flashcards: FlashcardSeed[] = knowledgePoints.flatMap(
  buildFlashcardsForPoint,
);

export function getFlashcardsByModule(moduleId: string) {
  return flashcards.filter((card) => card.moduleId === moduleId);
}

export function getFlashcardsByTopic(topicId: string) {
  return flashcards.filter((card) => card.topicId === topicId);
}

export function getFlashcard(id: string) {
  return flashcards.find((card) => card.id === id);
}
