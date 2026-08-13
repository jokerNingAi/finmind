"use client";

import { Award, BrainCircuit, Medal, Sparkles, Trophy } from "lucide-react";

import { cn } from "@/lib/utils";

const levels = [
  { level: "入门", icon: Sparkles, color: "text-amber-500" },
  { level: "进阶", icon: BrainCircuit, color: "text-blue-500" },
  { level: "精通", icon: Trophy, color: "text-emerald-500" },
  { level: "大师", icon: Award, color: "text-purple-500" },
];

export function FeynmanLevel({ level }: { level: string }) {
  const activeIndex = levels.findIndex((item) => item.level === level);

  return (
    <div className="flex items-center gap-2">
      {levels.map((item, index) => {
        const Icon = item.icon;
        const active = index <= activeIndex;
        return (
          <div
            key={item.level}
            className={cn(
              "flex items-center gap-1 rounded-full border px-3 py-1 text-xs",
              active
                ? `${item.color} border-current bg-background`
                : "border-border text-muted-foreground",
            )}
          >
            <Icon className="h-3.5 w-3.5" />
            {item.level}
          </div>
        );
      })}
    </div>
  );
}
