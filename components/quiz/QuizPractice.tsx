"use client";

import { useMemo, useState } from "react";

import { quizBank } from "@/data/quiz-bank";
import type { QuizQuestion } from "@/lib/quiz/generator";
import { gradeObjective } from "@/lib/quiz/generator";
import { QuizQuestion as QuizQuestionView } from "./QuizQuestion";
import { QuizResult } from "./QuizResult";
import { Button } from "@/components/ui/button";

export function QuizPractice({
  moduleId,
  limit,
}: {
  moduleId?: string;
  limit?: number;
}) {
  const questions = useMemo(() => {
    const filtered = moduleId
      ? quizBank.filter((question) => question.moduleId === moduleId)
      : quizBank;
    return limit ? filtered.slice(0, limit) : filtered;
  }, [moduleId, limit]);

  const [answers, setAnswers] = useState<
    Record<string, string | string[] | undefined>
  >({});
  const [submitted, setSubmitted] = useState(false);

  const correctCount = questions.reduce((count, question) => {
    const answer = answers[question.id];
    if (question.type === "short_answer" || !answer) return count;
    return count + (gradeObjective(question, answer) ? 1 : 0);
  }, 0);

  const score =
    questions.length === 0 ? 0 : Math.round((correctCount / questions.length) * 100);

  const reset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  if (questions.length === 0) {
    return (
      <div className="rounded-card border border-dashed p-10 text-center">
        当前模块暂无题目，AI 出题功能将在后续接入。
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="space-y-5">
        <QuizResult
          score={score}
          total={questions.length}
          correctCount={correctCount}
          onRetry={reset}
        />
        <div className="space-y-4">
          {questions.map((question: QuizQuestion, index) => (
            <QuizQuestionView
              key={question.id}
              question={question}
              index={index}
              selected={answers[question.id]}
              showAnswer
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {questions.map((question, index) => (
        <QuizQuestionView
          key={question.id}
          question={question}
          index={index}
          selected={answers[question.id]}
          onSelect={(answer) =>
            setAnswers((current) => ({ ...current, [question.id]: answer }))
          }
        />
      ))}
      <div className="flex justify-end">
        <Button
          onClick={() => setSubmitted(true)}
          disabled={questions.some((question) => !answers[question.id])}
        >
          提交测验
        </Button>
      </div>
    </div>
  );
}
