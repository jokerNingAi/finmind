"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Send, Sparkles } from "lucide-react";

import type { AIMessage, Citation } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ChatMessage } from "./ChatMessage";
import { SuggestedQuestions } from "./SuggestedQuestions";

const templates = [
  "解释：什么是机会成本？",
  "对比：凯恩斯理论与货币主义对货币政策的看法",
  "举例：用 2025 年真实事件说明外部性",
  "考研：IS-LM 模型推导财政政策效果",
  "出题：给我 3 道关于菲利普斯曲线的选择题",
];

export function ChatWindow() {
  const searchParams = useSearchParams();
  const [messages, setMessages] = useState<
    Array<{ role: "user" | "assistant"; content: string; citations: Citation[] }>
  >([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    const query = searchParams.get("q");
    if (query) {
      send(query);
    }
    // 页面切换时只处理一次初始 query。
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const send = async (text: string) => {
    const question = text.trim();
    if (!question || loading) return;

    const history: AIMessage[] = messages
      .slice(-8)
      .map((message) => ({ role: message.role, content: message.content }));

    setMessages((current) => [
      ...current,
      { role: "user", content: question, citations: [] },
    ]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: question, history }),
      });
      const data = await response.json();
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: data.answer ?? "暂时无法回答。",
          citations: data.citations ?? [],
        },
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: "AI 服务暂时不可用，请检查环境变量或稍后再试。",
          citations: [],
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-[calc(100vh-9rem)] flex-col overflow-hidden rounded-card border bg-background">
      <div className="flex-1 overflow-y-auto p-4 md:p-6">
        {messages.length === 0 ? (
          <div className="mx-auto flex h-full max-w-3xl flex-col justify-center">
            <div className="mb-6 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-card bg-fin-accent/10">
                <Sparkles className="h-7 w-7 text-fin-accent" />
              </div>
              <h1 className="text-xl font-semibold">FinMind AI 导师</h1>
              <p className="mt-2 text-sm text-muted-foreground">
                严格基于三本教材检索回答，先直觉、再定义、再公式、再案例。
              </p>
            </div>
            <SuggestedQuestions questions={templates} onSelect={send} />
          </div>
        ) : (
          <div className="mx-auto max-w-3xl space-y-4">
            {messages.map((message, index) => (
              <ChatMessage
                key={index}
                role={message.role}
                content={message.content}
                citations={message.citations}
                streaming={loading && index === messages.length - 1}
              />
            ))}
          </div>
        )}
      </div>

      <div className="border-t p-3 md:p-4">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            send(input);
          }}
          className="mx-auto flex max-w-3xl gap-2"
        >
          <Textarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                send(input);
              }
            }}
            placeholder="向 FinMind 提问，支持追问、对比、举例和出题"
            className="min-h-12 resize-none"
          />
          <Button type="submit" size="icon" disabled={loading || !input.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
        <div className="mx-auto mt-2 max-w-3xl text-center text-xs text-muted-foreground">
          Enter 发送，Shift + Enter 换行
        </div>
      </div>
    </div>
  );
}
