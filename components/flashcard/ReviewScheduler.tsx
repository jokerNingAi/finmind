"use client";

import { useState } from "react";

import {
  getNextReviewSummary,
  qualityLabels,
  type ReviewQuality,
} from "@/lib/spaced-repetition/sm2";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const ratings: Array<{ value: ReviewQuality; emoji: string }> = [
  { value: 0, emoji: "😵" },
  { value: 1, emoji: "🤔" },
  { value: 2, emoji: "🙂" },
  { value: 3, emoji: "😊" },
  { value: 4, emoji: "🌟" },
];

export function ReviewScheduler({
  card,
  onRate,
}: {
  card: {
    easinessFactor: number;
    intervalDays: number;
    repetitions: number;
    lapses: number;
  };
  onRate?: (quality: ReviewQuality) => void;
}) {
  const [selected, setSelected] = useState<ReviewQuality | null>(null);

  const summary = selected === null ? null : getNextReviewSummary(card, selected);

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-5 gap-2">
        {ratings.map((rating) => (
          <button
            key={rating.value}
            type="button"
            onClick={() => setSelected(rating.value)}
            className={cn(
              "flex flex-col items-center gap-1 rounded-control border p-3 transition-colors hover:border-fin-accent/50",
              selected === rating.value && "border-fin-accent bg-fin-accent/5",
            )}
          >
            <span className="text-2xl">{rating.emoji}</span>
            <span className="text-xs text-muted-foreground">
              {qualityLabels[rating.value]}
            </span>
          </button>
        ))}
      </div>
      {summary && (
        <div className="rounded-control bg-muted p-3 text-sm">
          下次复习：{summary.label}
        </div>
      )}
      <Button
        className="w-full"
        disabled={selected === null}
        onClick={() => selected !== null && onRate?.(selected)}
      >
        确认并安排下次复习
      </Button>
    </div>
  );
}
