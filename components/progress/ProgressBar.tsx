"use client";

import { cn } from "@/lib/utils";

export function ProgressBar({
  value,
  label,
  color = "bg-fin-accent",
  className,
}: {
  value: number;
  label?: string;
  color?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      {label && (
        <div className="mb-2 flex items-center justify-between text-sm">
          <span>{label}</span>
          <span className="text-muted-foreground">{value}%</span>
        </div>
      )}
      <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
        <div
          className={cn("h-full rounded-full transition-all", color)}
          style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        />
      </div>
    </div>
  );
}
