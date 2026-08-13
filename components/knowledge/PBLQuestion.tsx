"use client";

import { Lightbulb } from "lucide-react";

export function PBLQuestion({
  question,
  shortQuestion,
}: {
  question: string;
  shortQuestion?: string;
}) {
  return (
    <section className="relative overflow-hidden rounded-card bg-fin-deep p-6 text-white md:p-8">
      <div className="absolute right-6 top-6 opacity-10">
        <Lightbulb className="h-20 w-20" />
      </div>
      <div className="relative">
        <div className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-white/60">
          本模块核心驱动问题
        </div>
        <h2 className="max-w-3xl text-2xl font-semibold leading-tight md:text-3xl">
          {question}
        </h2>
        {shortQuestion && (
          <p className="mt-3 max-w-2xl text-sm text-white/70">
            换个问法：{shortQuestion}
          </p>
        )}
      </div>
    </section>
  );
}
