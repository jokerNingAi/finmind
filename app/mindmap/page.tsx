"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Network } from "lucide-react";

import { modules } from "@/data/modules";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";

const KnowledgeGraph = dynamic(
  () =>
    import("@/components/mindmap/KnowledgeGraph").then(
      (mod) => mod.KnowledgeGraph,
    ),
  {
    ssr: false,
    loading: () => <Skeleton className="h-[650px] w-full" />,
  },
);

export default function MindmapPage() {
  const [moduleId, setModuleId] = useState<string>("all");

  return (
    <div className="mx-auto max-w-7xl space-y-5">
      <section className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Network className="h-4 w-4" />
            知识图谱
          </div>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">金融经济学知识网络</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            节点代表模块和知识点，边代表关联关系。支持缩放、拖拽和全屏探索。
          </p>
        </div>
        <Select value={moduleId} onValueChange={setModuleId}>
          <SelectTrigger className="w-64">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部模块</SelectItem>
            {modules.map((module) => (
              <SelectItem key={module.id} value={module.id}>
                {module.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </section>

      <KnowledgeGraph moduleId={moduleId === "all" ? undefined : moduleId} />
    </div>
  );
}
