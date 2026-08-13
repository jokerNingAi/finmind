"use client";

import { CheckCircle2, RotateCcw, XCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export function QuizResult({
  score,
  total,
  correctCount,
  onRetry,
}: {
  score: number;
  total: number;
  correctCount: number;
  onRetry?: () => void;
}) {
  const passed = score >= 60;

  return (
    <Card className="mx-auto max-w-xl">
      <CardHeader className="text-center">
        <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
          {passed ? (
            <CheckCircle2 className="h-8 w-8 text-emerald-500" />
          ) : (
            <XCircle className="h-8 w-8 text-fin-accent" />
          )}
        </div>
        <CardTitle className="text-2xl">{score} 分</CardTitle>
        <p className="text-sm text-muted-foreground">
          共 {total} 题，答对 {correctCount} 题
        </p>
      </CardHeader>
      <CardContent className="space-y-5">
        <Progress value={score} className="h-3" />
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="rounded-control bg-muted p-3">
            <div className="text-lg font-semibold">{total}</div>
            <div className="text-xs text-muted-foreground">总题数</div>
          </div>
          <div className="rounded-control bg-emerald-500/10 p-3">
            <div className="text-lg font-semibold text-emerald-600">
              {correctCount}
            </div>
            <div className="text-xs text-muted-foreground">答对</div>
          </div>
          <div className="rounded-control bg-red-500/10 p-3">
            <div className="text-lg font-semibold text-red-600">
              {total - correctCount}
            </div>
            <div className="text-xs text-muted-foreground">答错</div>
          </div>
        </div>
        {onRetry && (
          <Button className="w-full" onClick={onRetry}>
            <RotateCcw className="mr-2 h-4 w-4" />
            再做一次
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
