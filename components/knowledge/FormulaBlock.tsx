"use client";

import "katex/dist/katex.min.css";
import { BlockMath } from "react-katex";

import type { FormulaBlock as FormulaBlockData } from "@/data/knowledge-points";

export function FormulaBlock({ formula }: { formula: FormulaBlockData }) {
  return (
    <div className="overflow-hidden rounded-card border bg-muted/60">
      <div className="flex items-center justify-between border-b px-4 py-2">
        <span className="text-xs font-medium text-muted-foreground">公式</span>
      </div>
      <div className="overflow-x-auto px-4 py-5">
        <BlockMath math={formula.latex} />
      </div>
      <div className="border-t px-4 py-3 text-sm text-muted-foreground">
        这个公式说的是：{formula.plain}
      </div>
    </div>
  );
}
