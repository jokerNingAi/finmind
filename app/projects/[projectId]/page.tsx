"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  FileCheck2,
  FolderKanban,
  ListChecks,
  MessageSquare,
} from "lucide-react";

import { getProject } from "@/data/projects";
import { getModule } from "@/data/modules";
import { TaskChecklist } from "@/components/project/TaskChecklist";
import { ProjectWorkspace } from "@/components/project/ProjectWorkspace";
import { AIFeedbackPanel } from "@/components/project/AIFeedbackPanel";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ProjectDetailPage() {
  const params = useParams<{ projectId: string }>();
  const project = getProject(params.projectId);

  if (!project) {
    return <div className="rounded-card border p-10 text-center">项目不存在。</div>;
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <Link
        href="/projects"
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        返回项目列表
      </Link>

      <section className="rounded-card bg-fin-deep p-6 text-white md:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="accent">{project.level}</Badge>
          <Badge className="bg-white/10 text-white">{project.order}</Badge>
        </div>
        <h1 className="mt-4 text-3xl font-semibold">{project.title}</h1>
        <p className="mt-2 text-lg text-white/70">{project.subtitle}</p>
        <p className="mt-4 max-w-3xl text-sm text-white/70">
          {project.description}
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <FolderKanban className="h-4 w-4 text-fin-accent" />
              学习目标
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {project.goals.map((goal) => (
              <div key={goal} className="flex items-start gap-2 text-sm">
                <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                {goal}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <BookOpen className="h-4 w-4 text-fin-accent" />
              所需知识点
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {project.requiredKnowledge.map((moduleId) => {
              const module = getModule(moduleId);
              return (
                <Link
                  key={moduleId}
                  href={`/modules/${moduleId}`}
                  className="rounded-control border px-3 py-2 text-sm transition-colors hover:border-fin-accent/50 hover:bg-muted"
                >
                  {module?.title ?? moduleId}
                </Link>
              );
            })}
          </CardContent>
        </Card>
      </section>

      <section>
        <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold">
          <ListChecks className="h-5 w-5 text-fin-accent" />
          分步骤任务清单
        </h2>
        <TaskChecklist tasks={project.tasks} />
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold">项目工作区</h2>
        <ProjectWorkspace />
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <AIFeedbackPanel
          projectTitle={project.title}
          requirements={project.referenceDraft}
        />
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <MessageSquare className="h-4 w-4 text-fin-accent" />
              AI 角色说明
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm">{project.aiRole}</p>
            <div className="rounded-control bg-muted p-3 text-sm">
              <div className="mb-1 font-medium">最终产出</div>
              {project.deliverable}
            </div>
            <div className="rounded-control bg-muted p-3 text-sm">
              <div className="mb-1 font-medium">参考范文方向</div>
              {project.referenceDraft}
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
