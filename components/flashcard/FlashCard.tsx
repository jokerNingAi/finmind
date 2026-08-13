"use client";

import { useState } from "react";
import { Lightbulb, RotateCw } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function FlashCard({
  front,
  back,
  hint,
  flipped,
  onFlip,
}: {
  front: string;
  back: string;
  hint?: string;
  flipped?: boolean;
  onFlip?: (nextFlipped: boolean) => void;
}) {
  const [internalFlipped, setInternalFlipped] = useState(false);
  const isFlipped = flipped ?? internalFlipped;

  const flip = () => {
    const next = !isFlipped;
    if (onFlip) onFlip(next);
    else setInternalFlipped(next);
  };

  return (
    <div className="mx-auto w-full max-w-2xl [perspective:1200px]">
      <button
        type="button"
        onClick={flip}
        className="relative h-[320px] w-full text-left [transform-style:preserve-3d] transition-transform duration-500"
        style={{ transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
      >
        <div className="absolute inset-0 flex flex-col rounded-card border bg-card p-8 shadow-sm [backface-visibility:hidden]">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>问题</span>
            <RotateCw className="h-4 w-4" />
          </div>
          <div className="flex flex-1 items-center justify-center px-4 text-center text-xl font-medium leading-relaxed">
            {front}
          </div>
          {hint && (
            <div className="flex items-center gap-2 rounded-control bg-muted p-3 text-sm text-muted-foreground">
              <Lightbulb className="h-4 w-4 text-amber-500" />
              {hint}
            </div>
          )}
        </div>

        <div className="absolute inset-0 flex flex-col rounded-card border bg-fin-indigo p-8 text-white shadow-sm [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div className="text-xs text-white/60">答案</div>
          <div className="flex flex-1 items-center justify-center whitespace-pre-line px-4 text-center text-lg leading-relaxed">
            {back}
          </div>
          <div className="text-center text-xs text-white/50">点击翻回问题</div>
        </div>
      </button>
    </div>
  );
}
