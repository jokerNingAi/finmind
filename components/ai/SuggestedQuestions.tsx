"use client";

import { Sparkles } from "lucide-react";

export function SuggestedQuestions({
  questions,
  onSelect,
}: {
  questions: string[];
  onSelect: (question: string) => void;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Sparkles className="h-3.5 w-3.5 text-fin-accent" />
        你可以这样问
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        {questions.map((question) => (
          <button
            key={question}
            type="button"
            onClick={() => onSelect(question)}
            className="rounded-control border bg-card p-3 text-left text-sm transition-colors hover:border-fin-accent/50 hover:bg-muted"
          >
            {question}
          </button>
        ))}
      </div>
    </div>
  );
}
