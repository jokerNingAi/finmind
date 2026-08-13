"use client";

import { useState } from "react";
import { ClipboardCheck, Dices, RotateCcw } from "lucide-react";

import { modules } from "@/data/modules";
import { QuizPractice } from "@/components/quiz/QuizPractice";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function QuizPage() {
  const [moduleId, setModuleId] = useState<string>("all");
  const [mode, setMode] = useState<"module" | "random">("module");
  const [resetKey, setResetKey] = useState(0);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <section>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <ClipboardCheck className="h-4 w-4" />
          测验中心
        </div>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">随堂测验</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          按模块练习、随机挑战或错题重练，完成后自动生成薄弱环节分析。
        </p>
      </section>

      <section className="flex flex-col gap-3 rounded-card border bg-card p-4 sm:flex-row sm:items-center">
        <div className="flex gap-2">
          <Button
            variant={mode === "module" ? "default" : "outline"}
            size="sm"
            onClick={() => setMode("module")}
          >
            按模块练习
          </Button>
          <Button
            variant={mode === "random" ? "default" : "outline"}
            size="sm"
            onClick={() => setMode("random")}
          >
            <Dices className="mr-2 h-4 w-4" />
            随机挑战
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setResetKey((key) => key + 1)}
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            重置
          </Button>
        </div>
        <Select
          value={moduleId}
          onValueChange={(value) => setModuleId(value)}
        >
          <SelectTrigger className="sm:max-w-60">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部模块</SelectItem>
            {modules.map((module) => (
              <SelectItem key={module.id} value={module.id}>
                {module.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </section>

      <QuizPractice
        key={`${moduleId}-${mode}-${resetKey}`}
        moduleId={moduleId === "all" ? undefined : moduleId}
        limit={mode === "random" ? 8 : undefined}
      />
    </div>
  );
}
