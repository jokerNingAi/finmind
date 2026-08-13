import { modules } from "@/data/modules";
import { knowledgePoints } from "@/data/knowledge-points";

export interface MindmapNode {
  id: string;
  type: "module" | "knowledge";
  position: { x: number; y: number };
  data: {
    label: string;
    moduleId?: string;
    description?: string;
  };
}

export interface MindmapEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
}

export function buildMindmap(moduleId?: string) {
  const selectedModules = moduleId
    ? modules.filter((module) => module.id === moduleId)
    : modules;

  const nodes: MindmapNode[] = [];
  const edges: MindmapEdge[] = [];

  selectedModules.forEach((module, moduleIndex) => {
    const points = knowledgePoints.filter((point) => point.moduleId === module.id);
    const baseY = moduleIndex * 320;

    nodes.push({
      id: module.id,
      type: "module",
      position: { x: 0, y: baseY },
      data: { label: module.title, description: module.subtitle },
    });

    points.forEach((point, pointIndex) => {
      const column = pointIndex % 3;
      const row = Math.floor(pointIndex / 3);
      const pointId = point.id;

      nodes.push({
        id: pointId,
        type: "knowledge",
        position: { x: 320 + column * 320, y: baseY - 140 + row * 150 },
        data: {
          label: point.title,
          moduleId: module.id,
          description: point.oneLiner,
        },
      });

      edges.push({
        id: `${module.id}-${pointId}`,
        source: module.id,
        target: pointId,
        label: point.chapter,
      });
    });

    points.forEach((point, pointIndex) => {
      const nextPoint = points[pointIndex + 1];
      if (!nextPoint) return;
      edges.push({
        id: `${point.id}-to-${nextPoint.id}`,
        source: point.id,
        target: nextPoint.id,
        label: "知识链",
      });
    });
  });

  knowledgePoints.forEach((point) => {
    point.crossLinks.forEach((link) => {
      if (moduleId && link.moduleId !== moduleId) return;
      edges.push({
        id: `${point.id}-cross-${link.moduleId}`,
        source: point.id,
        target: link.moduleId,
        label: link.reason,
      });
    });
  });

  return { nodes, edges };
}

export const mindmapData = buildMindmap();
