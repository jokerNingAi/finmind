"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

import type { ProjectTask } from "@/data/projects";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/components/ui/checkbox";

export function TaskChecklist({
  tasks,
  initialDone = [],
}: {
  tasks: ProjectTask[];
  initialDone?: string[];
}) {
  const [done, setDone] = useState<Set<string>>(new Set(initialDone));

  const toggle = (id: string) => {
    setDone((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="space-y-2">
      {tasks.map((task, index) => {
        const checked = done.has(task.id);
        return (
          <div
            key={task.id}
            className={cn(
              "flex items-start gap-3 rounded-control border p-3 transition-colors",
              checked && "border-emerald-500/40 bg-emerald-500/5",
            )}
          >
            <Checkbox
              id={task.id}
              checked={checked}
              onCheckedChange={() => toggle(task.id)}
            />
            <div className="min-w-0 flex-1">
              <label
                htmlFor={task.id}
                className={cn(
                  "flex items-center gap-2 text-sm font-medium",
                  checked && "text-muted-foreground line-through",
                )}
              >
                {checked && <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
                {index + 1}. {task.title}
              </label>
              <p className="mt-1 text-xs text-muted-foreground">
                {task.description} · 约 {task.estimatedMinutes} 分钟
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
