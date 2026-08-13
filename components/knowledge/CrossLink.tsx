"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { CrossLink as CrossLinkData } from "@/data/knowledge-points";

export function CrossLink({ link }: { link: CrossLinkData }) {
  return (
    <Link
      href={`/modules/${link.moduleId}${link.topicId ? `/${link.topicId}` : ""}`}
      className="group flex items-start gap-3 rounded-control border bg-card p-3 transition-colors hover:border-fin-accent/50 hover:bg-muted"
    >
      <div className="min-w-0 flex-1">
        <div className="text-sm font-medium">{link.label}</div>
        <div className="mt-1 text-xs text-muted-foreground">{link.reason}</div>
      </div>
      <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fin-accent" />
    </Link>
  );
}
