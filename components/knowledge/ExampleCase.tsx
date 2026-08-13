"use client";

import { CalendarDays, CircleHelp } from "lucide-react";

import type { CaseStudy } from "@/data/knowledge-points";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function ExampleCase({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <Card className="border-fin-accent/20">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <CardTitle className="text-base">{caseStudy.title}</CardTitle>
          <Badge variant="accent">
            <CalendarDays className="mr-1 h-3 w-3" />
            {caseStudy.year}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <div className="mb-1 text-xs font-medium text-muted-foreground">
            事件背景
          </div>
          <p className="text-sm leading-relaxed">{caseStudy.event}</p>
        </div>
        <div>
          <div className="mb-1 text-xs font-medium text-muted-foreground">
            相关理论
          </div>
          <p className="text-sm leading-relaxed">{caseStudy.theory}</p>
        </div>
        <div>
          <div className="mb-1 text-xs font-medium text-muted-foreground">
            理论分析
          </div>
          <p className="text-sm leading-relaxed">{caseStudy.analysis}</p>
        </div>
        <div>
          <div className="mb-1 text-xs font-medium text-muted-foreground">
            数据佐证
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {caseStudy.data}
          </p>
        </div>
        <div className="flex items-start gap-2 rounded-control bg-muted p-3">
          <CircleHelp className="mt-0.5 h-4 w-4 shrink-0 text-fin-accent" />
          <p className="text-sm font-medium">{caseStudy.question}</p>
        </div>
      </CardContent>
    </Card>
  );
}
