"use client";

import Link from "next/link";
import { ArrowRight, FolderKanban, ListChecks } from "lucide-react";

import type { ProjectDefinition } from "@/data/projects";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export function ProjectCard({
  project,
  progress = 0,
}: {
  project: ProjectDefinition;
  progress?: number;
}) {
  const levelVariant =
    project.level === "入门"
      ? "success"
      : project.level === "进阶"
        ? "warning"
        : project.level === "高阶"
          ? "accent"
          : "destructive";

  return (
    <Link href={`/projects/${project.id}`} className="group block">
      <Card className="h-full transition-all hover:-translate-y-1 hover:shadow-md">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <Badge variant={levelVariant}>{project.level}</Badge>
              <CardTitle className="mt-3 text-lg">{project.title}</CardTitle>
              <CardDescription className="mt-2 line-clamp-2">
                {project.subtitle}
              </CardDescription>
            </div>
            <FolderKanban className="h-5 w-5 text-muted-foreground" />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="line-clamp-3 text-sm text-muted-foreground">
            {project.description}
          </p>
          <div>
            <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <ListChecks className="h-3.5 w-3.5" />
                {project.tasks.length} 个任务
              </span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
