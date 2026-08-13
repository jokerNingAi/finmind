"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import { Button } from "@/components/ui/button";

export function ActiveRecall({
  prompt,
  answer,
}: {
  prompt: string;
  answer: string;
}) {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="rounded-card border bg-card p-6">
      <div className="text-sm text-muted-foreground">主动回忆模式</div>
      <h3 className="mt-2 text-lg font-medium">{prompt}</h3>
      <div className="mt-4">
        {revealed ? (
          <div className="rounded-control bg-fin-indigo p-4 text-white">
            {answer}
          </div>
        ) : (
          <div className="rounded-control border border-dashed p-4 text-sm text-muted-foreground">
            先闭上眼睛回忆，再点击查看答案。
          </div>
        )}
      </div>
      <Button
        variant={revealed ? "outline" : "default"}
        className="mt-4"
        onClick={() => setRevealed((current) => !current)}
      >
        {revealed ? (
          <>
            <EyeOff className="mr-2 h-4 w-4" />
            隐藏答案
          </>
        ) : (
          <>
            <Eye className="mr-2 h-4 w-4" />
            查看答案
          </>
        )}
      </Button>
    </div>
  );
}
