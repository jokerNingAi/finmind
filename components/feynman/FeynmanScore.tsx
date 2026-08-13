"use client";

import type { FeynmanEvaluation } from "@/lib/types";
import { FeynmanLevel } from "./FeynmanLevel";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function FeynmanScore({
  evaluation,
}: {
  evaluation: FeynmanEvaluation;
}) {
  const dimensions = [
    { label: "准确性 40%", value: evaluation.accuracyScore },
    { label: "通俗性 30%", value: evaluation.clarityScore },
    { label: "完整性 20%", value: evaluation.completenessScore },
    { label: "逻辑性 10%", value: evaluation.logicScore },
  ];

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <CardTitle className="text-lg">费曼评分</CardTitle>
          <FeynmanLevel level={evaluation.level} />
        </div>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="flex items-center gap-5">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-4 border-fin-accent/20">
            <div className="text-center">
              <div className="text-2xl font-semibold text-fin-accent">
                {evaluation.totalScore}
              </div>
              <div className="text-[10px] text-muted-foreground">总分</div>
            </div>
          </div>
          <div className="flex-1 space-y-3">
            {dimensions.map((dimension) => (
              <div key={dimension.label}>
                <div className="mb-1 flex justify-between text-xs">
                  <span>{dimension.label}</span>
                  <span>{dimension.value}</span>
                </div>
                <Progress value={dimension.value} />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <div className="mb-1 text-sm font-medium">反馈</div>
            <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
              {evaluation.feedback.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="mb-1 text-sm font-medium">修改建议</div>
            <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
              {evaluation.suggestions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="mb-1 text-sm font-medium">满分示范解释</div>
            <p className="rounded-control bg-fin-indigo p-4 text-sm text-white">
              {evaluation.modelExplanation}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
