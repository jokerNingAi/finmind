"use client";

import { useMemo } from "react";
import ReactFlow, {
  Background,
  Controls,
  MarkerType,
  MiniMap,
} from "reactflow";
import "reactflow/dist/style.css";

import { buildMindmap } from "@/data/mindmap-data";

export function KnowledgeGraph({ moduleId }: { moduleId?: string }) {
  const graph = useMemo(() => buildMindmap(moduleId), [moduleId]);

  const nodes = graph.nodes.map((node) => ({
    id: node.id,
    position: node.position,
    data: {
      label: node.data.label,
    },
    style:
      node.type === "module"
        ? {
            background: "#e94560",
            color: "#ffffff",
            border: "none",
            borderRadius: "12px",
            padding: "14px 18px",
            fontWeight: 600,
            width: 190,
          }
        : {
            background: "var(--background)",
            color: "var(--foreground)",
            border: "1px solid var(--border)",
            borderRadius: "8px",
            padding: "10px 14px",
            width: 180,
          },
  }));

  const edges = graph.edges.map((edge) => ({
    id: edge.id,
    source: edge.source,
    target: edge.target,
    label: edge.label,
    animated: false,
    style: { stroke: "var(--border)", strokeWidth: 1.5 },
    labelStyle: { fill: "var(--muted-foreground)", fontSize: 10 },
    markerEnd: { type: MarkerType.ArrowClosed, color: "var(--border)" },
  }));

  return (
    <div className="h-[650px] w-full rounded-card border bg-card">
      <ReactFlow nodes={nodes} edges={edges} fitView minZoom={0.2} maxZoom={1.5}>
        <MiniMap
          pannable
          zoomable
          nodeColor={(node) =>
            node.data?.label && String(node.data.label).length > 6
              ? "#e94560"
              : "#16213e"
          }
        />
        <Controls />
        <Background gap={20} color="var(--border)" />
      </ReactFlow>
    </div>
  );
}
