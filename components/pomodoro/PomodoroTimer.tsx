"use client";

import { useEffect, useState } from "react";
import { Coffee, Pause, Play, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";

const FOCUS_SECONDS = 25 * 60;
const BREAK_SECONDS = 5 * 60;

export function PomodoroTimer() {
  const [mode, setMode] = useState<"focus" | "break">("focus");
  const [seconds, setSeconds] = useState(FOCUS_SECONDS);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(0);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setSeconds((current) => {
        if (current > 1) return current - 1;
        const nextMode = mode === "focus" ? "break" : "focus";
        setMode(nextMode);
        if (mode === "focus") setCompleted((count) => count + 1);
        return nextMode === "focus" ? FOCUS_SECONDS : BREAK_SECONDS;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running, mode]);

  const total = mode === "focus" ? FOCUS_SECONDS : BREAK_SECONDS;
  const progress = ((total - seconds) / total) * 100;
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;

  return (
    <div className="mx-auto flex max-w-md flex-col items-center rounded-card border bg-card p-8">
      <div className="mb-6 flex rounded-control bg-muted p-1">
        <button
          type="button"
          onClick={() => {
            setMode("focus");
            setSeconds(FOCUS_SECONDS);
          }}
          className={`rounded-control px-5 py-2 text-sm ${
            mode === "focus" ? "bg-background font-medium shadow" : "text-muted-foreground"
          }`}
        >
          专注 25
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("break");
            setSeconds(BREAK_SECONDS);
          }}
          className={`rounded-control px-5 py-2 text-sm ${
            mode === "break" ? "bg-background font-medium shadow" : "text-muted-foreground"
          }`}
        >
          休息 5
        </button>
      </div>

      <div
        className="relative flex h-64 w-64 items-center justify-center rounded-full"
        style={{
          background: `conic-gradient(#e94560 ${progress}%, var(--border) ${progress}%)`,
        }}
      >
        <div className="flex h-56 w-56 flex-col items-center justify-center rounded-full bg-background">
          <div className="text-5xl font-semibold tabular-nums">
            {String(minutes).padStart(2, "0")}:{String(rest).padStart(2, "0")}
          </div>
          <div className="mt-2 text-sm text-muted-foreground">
            {mode === "focus" ? "保持专注" : "休息一下"}
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-3">
        <Button
          size="icon"
          onClick={() => setRunning((current) => !current)}
          aria-label={running ? "暂停" : "开始"}
        >
          {running ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={() => {
            setSeconds(mode === "focus" ? FOCUS_SECONDS : BREAK_SECONDS);
            setRunning(false);
          }}
          aria-label="重置"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>
      </div>

      <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
        <Coffee className="h-4 w-4" />
        今日已完成 {completed} 个番茄钟
      </div>
    </div>
  );
}
