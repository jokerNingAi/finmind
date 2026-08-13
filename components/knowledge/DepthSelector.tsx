"use client";

import { BookOpen, FlaskConical, GraduationCap, Sparkles } from "lucide-react";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { DepthLevel } from "@/data/knowledge-points";

const levels: Array<{
  value: DepthLevel;
  label: string;
  icon: typeof BookOpen;
}> = [
  { value: "通识", label: "通识层", icon: Sparkles },
  { value: "教材", label: "教材层", icon: BookOpen },
  { value: "考研", label: "考研层", icon: GraduationCap },
  { value: "前沿", label: "前沿层", icon: FlaskConical },
];

export function DepthSelector({
  value,
  onChange,
}: {
  value: DepthLevel;
  onChange: (value: DepthLevel) => void;
}) {
  return (
    <Tabs
      value={value}
      onValueChange={(nextValue) => onChange(nextValue as DepthLevel)}
    >
      <TabsList className="h-11 w-full justify-start overflow-x-auto rounded-card bg-muted p-1">
        {levels.map((level) => {
          const Icon = level.icon;
          return (
            <TabsTrigger
              key={level.value}
              value={level.value}
              className="min-w-28 gap-2 data-[state=active]:bg-background"
            >
              <Icon className="h-4 w-4" />
              {level.label}
            </TabsTrigger>
          );
        })}
      </TabsList>
    </Tabs>
  );
}
