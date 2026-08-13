"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import type { DepthSection } from "@/data/knowledge-points";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FormulaBlock } from "./FormulaBlock";

export function ConceptExplainer({
  section,
  title,
}: {
  section: DepthSection;
  title: string;
}) {
  return (
    <div className="space-y-5">
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {section.intro}
        </ReactMarkdown>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">{title}核心要点</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {section.keyPoints.map((point, index) => (
            <div key={`${point}-${index}`} className="flex items-start gap-3">
              <Badge variant="outline" className="mt-0.5 shrink-0">
                {index + 1}
              </Badge>
              <p className="text-sm leading-relaxed">{point}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      {section.formulas.map((formula) => (
        <FormulaBlock key={formula.latex} formula={formula} />
      ))}

      {section.examTips.length > 0 && (
        <div className="rounded-card border border-amber-500/30 bg-amber-500/5 p-4">
          <div className="mb-2 text-sm font-medium text-amber-700 dark:text-amber-400">
            高频考点
          </div>
          <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
            {section.examTips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </div>
      )}

      {section.mistakes.length > 0 && (
        <div className="rounded-card border border-red-500/30 bg-red-500/5 p-4">
          <div className="mb-2 text-sm font-medium text-red-700 dark:text-red-400">
            易错点
          </div>
          <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
            {section.mistakes.map((mistake) => (
              <li key={mistake}>{mistake}</li>
            ))}
          </ul>
        </div>
      )}

      {section.frontier.length > 0 && (
        <div className="rounded-card border border-fin-indigo/30 bg-fin-indigo/5 p-4">
          <div className="mb-2 text-sm font-medium text-fin-indigo dark:text-blue-300">
            前沿与政策
          </div>
          <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
            {section.frontier.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {section.reading.length > 0 && (
        <div>
          <div className="mb-2 text-sm font-medium">延伸阅读</div>
          <div className="flex flex-wrap gap-2">
            {section.reading.map((item) => (
              <Badge key={item} variant="secondary">
                {item}
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
