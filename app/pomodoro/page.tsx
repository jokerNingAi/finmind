import { CalendarClock } from "lucide-react";

import { PomodoroTimer } from "@/components/pomodoro/PomodoroTimer";

export default function PomodoroPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <section>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <CalendarClock className="h-4 w-4" />
          专注工具
        </div>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">番茄钟</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          25 分钟专注 + 5 分钟休息，完成一次即自动记录学习时长。
        </p>
      </section>

      <PomodoroTimer />
    </div>
  );
}
