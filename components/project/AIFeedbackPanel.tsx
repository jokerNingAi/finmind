"use client";

import { useState } from "react";
import { Bot, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export function AIFeedbackPanel({
  projectTitle,
  requirements,
}: {
  projectTitle: string;
  requirements: string;
}) {
  const [submission, setSubmission] = useState("");
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!submission.trim() || loading) return;
    setLoading(true);
    try {
      const response = await fetch("/api/project", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectTitle, requirements, submission }),
      });
      const data = await response.json();
      setFeedback(data.feedback ?? "已完成反馈。");
    } catch {
      setFeedback("AI 反馈服务暂时不可用，请稍后再试。");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3 rounded-card border bg-card p-4">
      <div className="flex items-center gap-2 text-sm font-medium">
        <Bot className="h-4 w-4 text-fin-accent" />
        AI 实时反馈
      </div>
      <Textarea
        value={submission}
        onChange={(event) => setSubmission(event.target.value)}
        placeholder="粘贴你的成果内容，获取评审反馈..."
        className="min-h-32"
      />
      <Button onClick={submit} disabled={loading || !submission.trim()}>
        <Send className="mr-2 h-4 w-4" />
        {loading ? "评审中..." : "提交评审"}
      </Button>
      {feedback && (
        <div className="whitespace-pre-line rounded-control bg-muted p-3 text-sm">
          {feedback}
        </div>
      )}
    </div>
  );
}
