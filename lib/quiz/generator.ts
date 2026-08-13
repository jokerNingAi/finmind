import { shuffle } from "@/lib/utils";

export type QuizQuestionType =
  | "single"
  | "multiple"
  | "true_false"
  | "short_answer";

export interface QuizQuestion {
  id: string;
  type: QuizQuestionType;
  stem: string;
  options?: string[];
  answer: string | string[];
  explanation: string;
  source?: string;
  difficulty?: "easy" | "medium" | "hard";
  moduleId?: string;
  topicId?: string;
}

export interface QuizAnswer {
  questionId: string;
  answer: string | string[];
  timeSpentMs?: number;
}

export function buildQuiz(
  questions: QuizQuestion[],
  options: {
    count?: number;
    moduleId?: string;
    types?: QuizQuestionType[];
  } = {},
) {
  let filtered = questions;

  if (options.moduleId) {
    filtered = filtered.filter((question) => question.moduleId === options.moduleId);
  }

  if (options.types && options.types.length > 0) {
    filtered = filtered.filter((question) => options.types!.includes(question.type));
  }

  const count = Math.min(options.count ?? filtered.length, filtered.length);
  return shuffle(filtered).slice(0, count);
}

export function gradeObjective(
  question: QuizQuestion,
  answer: string | string[],
) {
  if (question.type === "multiple") {
    const expected = [...(question.answer as string[])].sort();
    const actual = [...(answer as string[])].sort();
    return JSON.stringify(expected) === JSON.stringify(actual);
  }

  return String(question.answer).trim() === String(answer).trim();
}

export function gradeQuiz(
  questions: QuizQuestion[],
  answers: QuizAnswer[],
) {
  let correctCount = 0;
  const results = questions.map((question) => {
    const answer = answers.find((item) => item.questionId === question.id);
    const isCorrect =
      question.type !== "short_answer" && answer
        ? gradeObjective(question, answer.answer)
        : false;
    if (isCorrect) correctCount += 1;

    return {
      question,
      answer: answer?.answer,
      isCorrect,
      timeSpentMs: answer?.timeSpentMs ?? 0,
    };
  });

  return {
    correctCount,
    total: questions.length,
    accuracy:
      questions.length === 0 ? 0 : Math.round((correctCount / questions.length) * 100),
    results,
  };
}

export function analyzeWeaknesses(
  results: Array<{
    question: QuizQuestion;
    isCorrect: boolean;
  }>,
) {
  const byTopic = new Map<string, { correct: number; total: number }>();

  results.forEach(({ question, isCorrect }) => {
    const key = question.topicId ?? question.moduleId ?? "未分类";
    const current = byTopic.get(key) ?? { correct: 0, total: 0 };
    current.total += 1;
    if (isCorrect) current.correct += 1;
    byTopic.set(key, current);
  });

  return [...byTopic.entries()]
    .map(([topic, value]) => ({
      topic,
      accuracy: value.total === 0 ? 0 : Math.round((value.correct / value.total) * 100),
      correct: value.correct,
      total: value.total,
    }))
    .sort((a, b) => a.accuracy - b.accuracy);
}
