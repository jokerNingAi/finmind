import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BrainCircuit,
  Clock3,
  FileQuestion,
  Layers3,
  Target,
} from "lucide-react";

import { getModule } from "@/data/modules";
import { getKnowledgePointsByModule } from "@/data/knowledge-points";
import { getPBLQuestionByModule } from "@/data/pbl-questions";
import { PBLQuestion } from "@/components/knowledge/PBLQuestion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function ModuleDetailPage({
  params,
}: {
  params: Promise<{ moduleId: string }>;
}) {
  const { moduleId } = await params;
  const module = getModule(moduleId);
  if (!module) notFound();

  const points = getKnowledgePointsByModule(moduleId);
  const pbl = getPBLQuestionByModule(moduleId);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PBLQuestion
        question={pbl?.question ?? "本模块核心驱动问题"}
        shortQuestion={pbl?.shortQuestion}
      />

      <section className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Layers3 className="h-4 w-4 text-fin-accent" />
              模块信息
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">分类</span>
              <Badge variant="accent">{module.category}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">难度</span>
              <Badge variant="secondary">{module.difficulty}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">知识点</span>
              <span>{points.length} 个</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">预计时长</span>
              <span>{module.estimatedMinutes} 分钟</span>
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">教材章节映射</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {module.books.map((book, index) => (
                <div key={book} className="text-sm">
                  <div className="font-medium">{book}</div>
                  <div className="mt-1 text-muted-foreground">
                    {module.chapters[index]}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">知识点列表</h2>
          <span className="text-sm text-muted-foreground">
            按教材章节顺序排列
          </span>
        </div>
        <div className="grid gap-3">
          {points.map((point, index) => (
            <Link
              key={point.id}
              href={`/modules/${moduleId}/${point.id}`}
              className="group flex flex-col gap-3 rounded-card border bg-card p-4 transition-colors hover:border-fin-accent/40 hover:bg-muted/40 sm:flex-row sm:items-center"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-muted text-sm font-medium text-muted-foreground">
                {index + 1}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-medium">{point.title}</span>
                  <Badge variant="outline">{point.chapter}</Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {point.subtitle}
                </p>
              </div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock3 className="h-3.5 w-3.5" />
                  {point.estimatedMinutes} 分钟
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-3 md:grid-cols-3">
        <Link
          href={`/quiz?module=${moduleId}`}
          className="flex items-center gap-3 rounded-card border bg-card p-4 transition-colors hover:border-fin-accent/40"
        >
          <FileQuestion className="h-5 w-5 text-fin-accent" />
          <div>
            <div className="text-sm font-medium">本模块测验</div>
            <div className="text-xs text-muted-foreground">检验学习效果</div>
          </div>
        </Link>
        <Link
          href={`/flashcards?module=${moduleId}`}
          className="flex items-center gap-3 rounded-card border bg-card p-4 transition-colors hover:border-fin-accent/40"
        >
          <Target className="h-5 w-5 text-fin-accent" />
          <div>
            <div className="text-sm font-medium">本模块闪卡</div>
            <div className="text-xs text-muted-foreground">间隔重复复习</div>
          </div>
        </Link>
        <Link
          href="/feynman"
          className="flex items-center gap-3 rounded-card border bg-card p-4 transition-colors hover:border-fin-accent/40"
        >
          <BrainCircuit className="h-5 w-5 text-fin-accent" />
          <div>
            <div className="text-sm font-medium">费曼挑战</div>
            <div className="text-xs text-muted-foreground">教是最好的学</div>
          </div>
        </Link>
      </section>
    </div>
  );
}
