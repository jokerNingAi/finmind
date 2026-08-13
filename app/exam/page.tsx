"use client";

import { useEffect, useState } from "react";
import { GraduationCap, Timer } from "lucide-react";

import { QuizPractice } from "@/components/quiz/QuizPractice";
import { Badge } from "@/components/ui/badge";

const EXAM_SECONDS = 150 * 60;

export default function ExamPage() {
  const [seconds, setSeconds] = useState(EXAM_SECONDS);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSeconds((current) => (current <= 1 ? 0 : current - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const rest = seconds % 60;

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <section className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <GraduationCap className="h-4 w-4" />
            金融专硕模拟考试
          </div>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            全真模拟卷
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            客观题自动判分，主观题由 AI 评分。正式版将包含单选、多选、判断、简答和论述。
          </p>
        </div>
        <Badge variant="accent" className="h-10 px-4 text-base">
          <Timer className="mr-2 h-4 w-4" />
          {hours}:{String(minutes).padStart(2, "0")}:{String(rest).padStart(2, "0")}
        </Badge>
      </section>

      <QuizPractice limit={20} />
    </div>
  );
}
