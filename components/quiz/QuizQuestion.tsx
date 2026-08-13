"use client";

import { CheckCircle2, Circle, CircleX } from "lucide-react";

import type { QuizQuestion as QuizQuestionData } from "@/lib/quiz/generator";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function QuizQuestion({
  question,
  index,
  selected,
  onSelect,
  showAnswer = false,
}: {
  question: QuizQuestionData;
  index: number;
  selected?: string | string[];
  onSelect?: (answer: string | string[]) => void;
  showAnswer?: boolean;
}) {
  const isMultiple = question.type === "multiple";
  const selectedArray = Array.isArray(selected) ? selected : selected ? [selected] : [];

  const toggle = (option: string) => {
    if (!onSelect) return;
    if (isMultiple) {
      const next = selectedArray.includes(option)
        ? selectedArray.filter((item) => item !== option)
        : [...selectedArray, option];
      onSelect(next);
      return;
    }
    onSelect(option);
  };

  const isCorrectOption = (option: string) => {
    if (!showAnswer) return false;
    if (isMultiple) {
      return (question.answer as string[]).includes(option);
    }
    return question.answer === option;
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <CardTitle className="text-base">
            {index + 1}. {question.stem}
          </CardTitle>
          <Badge variant="outline">{question.type === "single" ? "单选" : question.type === "multiple" ? "多选" : question.type === "true_false" ? "判断" : "简答"}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {question.options?.map((option) => {
          const selectedOption = selectedArray.includes(option);
          const correct = isCorrectOption(option);
          return (
            <button
              key={option}
              type="button"
              onClick={() => toggle(option)}
              className={cn(
                "flex w-full items-center gap-3 rounded-control border p-3 text-left text-sm transition-colors",
                selectedOption && !showAnswer && "border-fin-accent bg-fin-accent/5",
                correct && "border-emerald-500 bg-emerald-500/5",
                selectedOption && showAnswer && !correct && "border-red-500 bg-red-500/5",
                !showAnswer && "hover:border-fin-accent/50 hover:bg-muted",
              )}
            >
              {showAnswer ? (
                correct ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                ) : selectedOption ? (
                  <CircleX className="h-4 w-4 shrink-0 text-red-500" />
                ) : (
                  <Circle className="h-4 w-4 shrink-0 text-muted-foreground" />
                )
              ) : selectedOption ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-fin-accent" />
              ) : (
                <Circle className="h-4 w-4 shrink-0 text-muted-foreground" />
              )}
              <span>{option}</span>
            </button>
          );
        })}

        {showAnswer && (
          <div className="rounded-control bg-muted p-3 text-sm">
            <div className="mb-1 font-medium">解析</div>
            <p className="text-muted-foreground">{question.explanation}</p>
          </div>
        )}

        {question.type === "short_answer" && (
          <textarea
            className="min-h-28 w-full rounded-control border bg-transparent p-3 text-sm outline-none focus:ring-1 focus:ring-fin-accent"
            placeholder="请输入你的答案"
            value={typeof selected === "string" ? selected : ""}
            onChange={(event) => onSelect?.(event.target.value)}
          />
        )}
      </CardContent>
    </Card>
  );
}
