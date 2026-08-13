"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Bot, UserRound } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Citation } from "@/lib/types";
import { Badge } from "@/components/ui/badge";

export function ChatMessage({
  role,
  content,
  citations = [],
  streaming = false,
}: {
  role: "user" | "assistant";
  content: string;
  citations?: Citation[];
  streaming?: boolean;
}) {
  const isUser = role === "user";

  return (
    <div className={cn("flex gap-3", isUser && "flex-row-reverse")}>
      <div
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
          isUser ? "bg-fin-indigo text-white" : "bg-fin-accent text-white",
        )}
      >
        {isUser ? (
          <UserRound className="h-4 w-4" />
        ) : (
          <Bot className="h-4 w-4" />
        )}
      </div>
      <div
        className={cn(
          "max-w-[85%] rounded-card px-4 py-3",
          isUser ? "bg-fin-indigo text-white" : "bg-card border",
        )}
      >
        <div
          className={cn(
            "prose prose-sm max-w-none dark:prose-invert",
            isUser && "text-white prose-strong:text-white prose-p:text-white",
          )}
        >
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {content}
          </ReactMarkdown>
          {streaming && (
            <span className="ml-1 inline-block h-4 w-1 animate-pulse bg-current" />
          )}
        </div>

        {!isUser && citations.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2 border-t pt-3">
            {citations.map((citation, index) => (
              <Badge key={`${citation.book}-${index}`} variant="secondary">
                📖 {citation.book} {citation.chapter} {citation.page}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
