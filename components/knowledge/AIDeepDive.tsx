"use client";

import { useState } from "react";
import { Bot, Send, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function AIDeepDive({
  topicId,
  defaultQuestion,
}: {
  topicId: string;
  defaultQuestion?: string;
}) {
  const [messages, setMessages] = useState<
    Array<{ role: "user" | "assistant"; content: string }>
  >([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const ask = async (question: string) => {
    if (!question.trim() || loading) return;
    const nextMessages = [
      ...messages,
      { role: "user" as const, content: question },
    ];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: question,
          topicId,
          history: messages,
        }),
      });
      const data = await response.json();
      setMessages([
        ...nextMessages,
        { role: "assistant", content: data.answer ?? "暂时无法回答。" },
      ]);
    } catch {
      setMessages([
        ...nextMessages,
        { role: "assistant", content: "AI 服务暂时不可用，请稍后再试。" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <Bot className="h-4 w-4 text-fin-accent" />
          AI 深入解读
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-2">
          {messages.map((message, index) => (
            <div
              key={index}
              className={
                message.role === "user"
                  ? "rounded-control bg-fin-accent/10 p-3 text-sm"
                  : "rounded-control bg-muted p-3 text-sm"
              }
            >
              {message.content}
            </div>
          ))}
          {messages.length === 0 && (
            <button
              type="button"
              onClick={() => ask(defaultQuestion ?? `请解释 ${topicId}`)}
              className="flex w-full items-center gap-2 rounded-control border border-dashed p-3 text-left text-sm text-muted-foreground transition-colors hover:border-fin-accent/50 hover:text-foreground"
            >
              <Sparkles className="h-4 w-4 text-fin-accent" />
              {defaultQuestion ?? "请 AI 深入讲解这个知识点"}
            </button>
          )}
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            ask(input);
          }}
          className="flex gap-2"
        >
          <Input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="继续追问，例如：再简单点说"
          />
          <Button type="submit" size="icon" disabled={loading || !input.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
