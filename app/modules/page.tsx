"use client";

import { useMemo, useState } from "react";
import { BookOpen, Filter } from "lucide-react";

import { modules, type ModuleCategory } from "@/data/modules";
import { pblQuestions } from "@/data/pbl-questions";
import { KnowledgeCard } from "@/components/knowledge/KnowledgeCard";
import { Button } from "@/components/ui/button";

type FilterStatus = "全部" | "未学" | "进行中" | "已完成";

export default function ModulesPage() {
  const [category, setCategory] = useState<ModuleCategory | "全部">("全部");
  const [status, setStatus] = useState<FilterStatus>("全部");

  const filtered = useMemo(() => {
    return modules.filter((module) => {
      const categoryMatch =
        category === "全部" || module.category === category;
      const statusMatch = status === "全部";
      return categoryMatch && statusMatch;
    });
  }, [category, status]);

  const getQuestion = (moduleId: string) =>
    pblQuestions.find((question) => question.moduleId === moduleId)?.question;

  const getProgress = (moduleId: string) => {
    const index = modules.findIndex((module) => module.id === moduleId);
    return Math.max(18, 72 - index * 6);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <section className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <BookOpen className="h-4 w-4" />
            三本核心教材
          </div>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">主题模块</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            12 个主题模块完整覆盖曼昆微观、宏观与米什金货币金融学，每个模块都从一个核心问题出发。
          </p>
        </div>
      </section>

      <section className="flex flex-col gap-3 rounded-card border bg-card p-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          {(["全部", "微观", "宏观", "金融"] as const).map((item) => (
            <Button
              key={item}
              variant={category === item ? "default" : "outline"}
              size="sm"
              onClick={() => setCategory(item)}
            >
              {item}
            </Button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {(["全部", "未学", "进行中", "已完成"] as const).map((item) => (
            <Button
              key={item}
              variant={status === item ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setStatus(item)}
            >
              {item}
            </Button>
          ))}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((module) => (
          <KnowledgeCard
            key={module.id}
            module={module}
            progress={getProgress(module.id)}
            pblQuestion={getQuestion(module.id)}
          />
        ))}
      </section>
    </div>
  );
}
