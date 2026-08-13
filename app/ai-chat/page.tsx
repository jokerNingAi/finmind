import { Suspense } from "react";
import { Bot, BookMarked, FlaskConical, Quote } from "lucide-react";

import { ChatWindow } from "@/components/ai/ChatWindow";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const capabilities = [
  {
    icon: BookMarked,
    title: "严格教材检索",
    description: "回答基于曼昆微观、宏观与米什金货币金融学，并标注引用。",
  },
  {
    icon: Quote,
    title: "四步回答",
    description: "先直觉，再定义，再公式，再时事案例。",
  },
  {
    icon: FlaskConical,
    title: "多轮追问",
    description: "支持追问、对比、举例、出题和“再简单点说”。",
  },
];

export default function AIChatPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div className="grid gap-3 md:grid-cols-3">
        {capabilities.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.title}>
              <CardContent className="flex items-start gap-3 p-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-fin-accent/10">
                  <Icon className="h-4 w-4 text-fin-accent" />
                </div>
                <div>
                  <div className="text-sm font-medium">{item.title}</div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Bot className="h-4 w-4" />
        FinMind AI 导师
        <Badge variant="accent">GLM-4-Flash</Badge>
        <Badge variant="outline">RAG</Badge>
      </div>

      <Suspense fallback={<div className="h-96 animate-pulse rounded-card border" />}>
        <ChatWindow />
      </Suspense>
    </div>
  );
}
