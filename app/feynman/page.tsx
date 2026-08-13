"use client";

import { BrainCircuit } from "lucide-react";

import { FeynmanChallenge } from "@/components/feynman/FeynmanChallenge";
import { FeynmanLevel } from "@/components/feynman/FeynmanLevel";

export default function FeynmanPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <section className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <BrainCircuit className="h-4 w-4" />
            费曼学习法
          </div>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            教，是最好的学
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            随机抽取一个知识点，用自己的话解释它。AI 从准确性、通俗性、完整性和逻辑性四维评分。
          </p>
        </div>
        <FeynmanLevel level="进阶" />
      </section>

      <FeynmanChallenge />
    </div>
  );
}
