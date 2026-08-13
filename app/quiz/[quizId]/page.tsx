"use client";

import { useParams } from "next/navigation";

import { QuizPractice } from "@/components/quiz/QuizPractice";

export default function QuizDetailPage() {
  const params = useParams<{ quizId: string }>();
  const moduleId = params.quizId.startsWith("module-")
    ? params.quizId
    : undefined;

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <h1 className="text-2xl font-semibold">专项测验</h1>
      <QuizPractice moduleId={moduleId} />
    </div>
  );
}
