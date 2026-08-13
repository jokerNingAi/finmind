"use client";

import { useMemo, useState } from "react";
import { Target } from "lucide-react";

import { flashcards } from "@/data/flashcards";
import { modules } from "@/data/modules";
import {
  calculateForgettingCurve,
  sm2Review,
  type ReviewQuality,
} from "@/lib/spaced-repetition/sm2";
import { FlashCard } from "@/components/flashcard/FlashCard";
import { ReviewScheduler } from "@/components/flashcard/ReviewScheduler";
import { ActiveRecall } from "@/components/flashcard/ActiveRecall";
import { ForgettingCurve } from "@/components/flashcard/ForgettingCurve";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function FlashcardsPage() {
  const [moduleId, setModuleId] = useState("all");
  const [mode, setMode] = useState<"normal" | "active">("normal");
  const [index, setIndex] = useState(0);
  const [cardState, setCardState] = useState({
    easinessFactor: 2.5,
    intervalDays: 0,
    repetitions: 0,
    lapses: 0,
  });

  const cards = useMemo(() => {
    return moduleId === "all"
      ? flashcards
      : flashcards.filter((card) => card.moduleId === moduleId);
  }, [moduleId]);

  const current = cards[index % Math.max(cards.length, 1)];
  const forgettingData = calculateForgettingCurve([
    { quality: 2 },
    { quality: 3 },
    { quality: 4 },
  ]);

  const rate = (quality: ReviewQuality) => {
    const result = sm2Review(cardState, quality);
    setCardState(result);
    setIndex((currentIndex) => (currentIndex + 1) % Math.max(cards.length, 1));
  };

  if (cards.length === 0) {
    return <div className="rounded-card border p-10 text-center">暂无闪卡。</div>;
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <section className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Target className="h-4 w-4" />
            SM-2 间隔重复
          </div>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">闪卡复习</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            先回忆，再揭示；根据五级自评自动安排下一次复习时间。
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant={mode === "normal" ? "default" : "outline"}
            size="sm"
            onClick={() => setMode("normal")}
          >
            3D 翻转卡
          </Button>
          <Button
            variant={mode === "active" ? "default" : "outline"}
            size="sm"
            onClick={() => setMode("active")}
          >
            主动回忆
          </Button>
        </div>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-3">
        <Select value={moduleId} onValueChange={setModuleId}>
          <SelectTrigger className="w-56">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部模块</SelectItem>
            {modules.map((module) => (
              <SelectItem key={module.id} value={module.id}>
                {module.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Badge variant="secondary">
          第 {index + 1} / {cards.length} 张
        </Badge>
      </section>

      {mode === "normal" ? (
        <div className="space-y-4">
          <FlashCard
            key={current.id}
            front={current.front}
            back={current.back}
            hint={current.hint}
          />
          <ReviewScheduler card={cardState} onRate={rate} />
        </div>
      ) : (
        <ActiveRecall prompt={current.front} answer={current.back} />
      )}

      <section>
        <h2 className="mb-4 text-xl font-semibold">遗忘曲线</h2>
        <ForgettingCurve data={forgettingData} />
      </section>
    </div>
  );
}
