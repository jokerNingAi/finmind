"use client";

import { cn } from "@/lib/utils";

function intensity(level: number) {
  if (level <= 0) return "bg-muted";
  if (level === 1) return "bg-fin-accent/20";
  if (level === 2) return "bg-fin-accent/45";
  if (level === 3) return "bg-fin-accent/70";
  return "bg-fin-accent";
}

export function HeatmapCalendar({
  data = [],
  days = 90,
}: {
  data?: Array<{ date: string; level: number }>;
  days?: number;
}) {
  const cells = Array.from({ length: days }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (days - index - 1));
    const key = date.toISOString().slice(0, 10);
    const match = data.find((item) => item.date === key);
    return {
      key,
      level: match?.level ?? 0,
      day: date.getDate(),
    };
  });

  const weeks: typeof cells[] = [];
  for (let index = 0; index < cells.length; index += 7) {
    weeks.push(cells.slice(index, index + 7));
  }

  return (
    <div className="overflow-x-auto">
      <div className="flex gap-1">
        {weeks.map((week, weekIndex) => (
          <div key={weekIndex} className="flex flex-col gap-1">
            {week.map((cell) => (
              <div
                key={cell.key}
                title={`${cell.key}：${cell.level} 次学习`}
                className={cn("h-4 w-4 rounded-sm", intensity(cell.level))}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-end gap-2 text-xs text-muted-foreground">
        少
        <span className={cn("h-3 w-3 rounded-sm", intensity(0))} />
        <span className={cn("h-3 w-3 rounded-sm", intensity(1))} />
        <span className={cn("h-3 w-3 rounded-sm", intensity(2))} />
        <span className={cn("h-3 w-3 rounded-sm", intensity(3))} />
        <span className={cn("h-3 w-3 rounded-sm", intensity(4))} />
        多
      </div>
    </div>
  );
}
