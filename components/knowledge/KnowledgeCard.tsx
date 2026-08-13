"use client";

import Link from "next/link";
import { ArrowRight, Clock3, Layers3 } from "lucide-react";

import type { LearningModule } from "@/data/modules";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export function KnowledgeCard({
  module,
  progress = 0,
  pblQuestion,
}: {
  module: LearningModule;
  progress?: number;
  pblQuestion?: string;
}) {
  const categoryVariant =
    module.category === "微观"
      ? "accent"
      : module.category === "宏观"
        ? "success"
        : "warning";

  return (
    <Link href={`/modules/${module.id}`} className="group block">
      <Card className="h-full overflow-hidden transition-all hover:-translate-y-1 hover:shadow-md">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <Badge variant={categoryVariant}>{module.category}</Badge>
              <CardTitle className="mt-3 text-lg">{module.title}</CardTitle>
              <CardDescription className="mt-2 line-clamp-2">
                {module.description}
              </CardDescription>
            </div>
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-card"
              style={{ backgroundColor: `${module.color}18` }}
            >
              <Layers3 style={{ color: module.color }} className="h-5 w-5" />
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 pb-3">
          {pblQuestion && (
            <div className="rounded-control bg-muted p-3 text-sm">
              <div className="mb-1 text-xs text-muted-foreground">核心驱动问题</div>
              <p className="line-clamp-2 font-medium">{pblQuestion}</p>
            </div>
          )}
          <div>
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="text-muted-foreground">学习进度</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} />
          </div>
        </CardContent>
        <CardFooter className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Clock3 className="h-3.5 w-3.5" />
              {module.estimatedMinutes} 分钟
            </span>
            <span>{module.knowledgePointCount} 个知识点</span>
          </div>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </CardFooter>
      </Card>
    </Link>
  );
}
