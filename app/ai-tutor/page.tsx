"use client";

import { useState } from "react";
import { Bot, RefreshCcw, Sparkles } from "lucide-react";

import type { LearningPathResult } from "@/lib/types";
import { LearningPathTimeline } from "@/components/ai/LearningPathTimeline";
import { RadarChart } from "@/components/progress/RadarChart";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AITutorPage() {
  const [path, setPath] = useState<LearningPathResult | null>(null);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/learning-path", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          progress: {},
          quizAccuracy: {},
          errorDistribution: { "货币政策工具": 3, "汇率决定": 2 },
          dueFlashcards: 5,
          studyMinutes: 86,
          preferences: "我想先学完货币金融学再回头学宏观",
        }),
      });
      setPath(await response.json());
    } finally {
      setLoading(false);
    }
  };

  const radarData = [
    { name: "微观", value: path?.metrics.microAccuracy ?? 0 },
    { name: "宏观", value: path?.metrics.macroAccuracy ?? 0 },
    { name: "金融", value: path?.metrics.financeAccuracy ?? 0 },
    { name: "计算", value: 68 },
    { name: "论述", value: 61 },
    { name: "案例", value: 74 },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <section className="flex flex-col gap-4 rounded-card bg-fin-deep p-6 text-white md:flex-row md:items-center md:justify-between">
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-white/60">
            AI 学习规划师
          </div>
          <h1 className="mt-2 text-3xl font-semibold">动态学习路径</h1>
          <p className="mt-2 max-w-2xl text-sm text-white/70">
            基于你的错题分布、测验正确率、闪卡遗忘曲线和学习时长，生成今日任务与本周计划。
          </p>
        </div>
        <Button
          variant="outline"
          className="border-white/30 bg-transparent text-white hover:bg-white/10"
          onClick={generate}
          disabled={loading}
        >
          {loading ? (
            <RefreshCcw className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          生成学习路径
        </Button>
      </section>

      {path ? (
        <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">本周学习计划</CardTitle>
            </CardHeader>
            <CardContent>
              <LearningPathTimeline path={path} />
            </CardContent>
          </Card>

          <div className="space-y-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">薄弱知识点雷达图</CardTitle>
              </CardHeader>
              <CardContent>
                <RadarChart data={radarData} />
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">学习建议</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {path.suggestions.map((suggestion) => (
                  <div
                    key={suggestion}
                    className="flex items-start gap-2 rounded-control bg-muted p-3 text-sm"
                  >
                    <Bot className="mt-0.5 h-4 w-4 shrink-0 text-fin-accent" />
                    {suggestion}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      ) : (
        <div className="flex min-h-96 flex-col items-center justify-center rounded-card border border-dashed p-10 text-center">
          <Sparkles className="h-10 w-10 text-fin-accent" />
          <h2 className="mt-4 text-lg font-medium">还没有生成学习路径</h2>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            点击上方按钮，AI 会根据你的真实学习数据生成一份可执行计划。
          </p>
        </div>
      )}
    </div>
  );
}
