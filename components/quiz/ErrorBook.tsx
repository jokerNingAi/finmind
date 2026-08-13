"use client";

import { BookX, CheckCircle2, RotateCcw } from "lucide-react";

import type { QuizQuestion } from "@/lib/quiz/generator";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function ErrorBook({
  errors,
  onReview,
}: {
  errors: Array<{
    id: string;
    question: QuizQuestion;
    wrongAnswer?: string | string[];
    reviewCount: number;
    mastery: "NEW" | "LEARNING" | "REVIEWING" | "MASTERED";
  }>;
  onReview?: (id: string) => void;
}) {
  if (errors.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-card border border-dashed p-10 text-center">
        <CheckCircle2 className="h-10 w-10 text-emerald-500" />
        <div className="mt-3 font-medium">错题本还是空的</div>
        <p className="mt-1 text-sm text-muted-foreground">
          完成测验后，错题会自动进入这里。
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {errors.map((error) => (
        <div key={error.id} className="rounded-card border bg-card p-4">
          <div className="flex items-start gap-3">
            <BookX className="mt-1 h-4 w-4 shrink-0 text-fin-accent" />
            <div className="min-w-0 flex-1">
              <div className="text-sm font-medium">{error.question.stem}</div>
              <p className="mt-1 text-sm text-muted-foreground">
                正确答案：{String(error.question.answer)}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <Badge variant="secondary">复习 {error.reviewCount} 次</Badge>
                <Badge variant={error.mastery === "MASTERED" ? "success" : "warning"}>
                  {error.mastery === "MASTERED" ? "已掌握" : "待掌握"}
                </Badge>
              </div>
            </div>
            {onReview && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onReview(error.id)}
                aria-label="复习此题"
              >
                <RotateCcw className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
