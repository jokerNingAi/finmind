"use client";

import { useState } from "react";
import { Bot, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ScenarioSimulator() {
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const run = async () => {
    if (!question.trim() || loading) return;
    setLoading(true);
    try {
      const response = await fetch("/api/sandbox", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const data = await response.json();
      setResult(data.explanation ?? "已完成本地推演，请查看上方图表。");
    } catch {
      setResult("AI 推演暂时不可用，可使用预设场景查看本地结果。");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-card border bg-card p-4">
      <div className="mb-3 flex items-center gap-2 text-sm font-medium">
        <Bot className="h-4 w-4 text-fin-accent" />
        自定义经济场景推演
      </div>
      <div className="flex gap-2">
        <Input
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="例如：准备金率从 10% 降到 8%，推演 M2、信贷和 GDP"
        />
        <Button size="icon" onClick={run} disabled={loading || !question.trim()}>
          <Send className="h-4 w-4" />
        </Button>
      </div>
      {result && (
        <div className="mt-3 rounded-control bg-muted p-3 text-sm">
          {result}
        </div>
      )}
    </div>
  );
}
