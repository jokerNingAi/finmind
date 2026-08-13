"use client";

import { CheckCircle2, Circle, Clock3 } from "lucide-react";

import type { LearningPathResult } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export function LearningPathTimeline({
  path,
}: {
  path: LearningPathResult;
}) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-semibold">{path.title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{path.summary}</p>
      </div>
      <div className="space-y-3">
        {path.dailyTasks.map((task, index) => (
          <div
            key={task.id}
            className="relative flex gap-3 rounded-card border bg-card p-4"
          >
            <div className="flex flex-col items-center">
              <Circle className="h-4 w-4 text-muted-foreground" />
              {index < path.dailyTasks.length - 1 && (
                <div className="mt-1 h-full w-px bg-border" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-medium">{task.title}</span>
                <Badge
                  variant={
                    task.priority === "high"
                      ? "destructive"
                      : task.priority === "medium"
                        ? "warning"
                        : "secondary"
                  }
                >
                  {task.priority === "high"
                    ? "高优先级"
                    : task.priority === "medium"
                      ? "中优先级"
                      : "低优先级"}
                </Badge>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{task.reason}</p>
              <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                <Clock3 className="h-3.5 w-3.5" />
                {task.estimatedMinutes} 分钟
                <CheckCircle2 className="ml-auto h-4 w-4 text-emerald-500" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
