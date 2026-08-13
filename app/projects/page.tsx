import { FolderKanban } from "lucide-react";

import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/project/ProjectCard";

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <section>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <FolderKanban className="h-4 w-4" />
          项目式学习
        </div>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          像分析师一样思考
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
          六个递进式实战项目，从经济体检到宏观年度展望，把三本教材的知识真正用起来。
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </section>
    </div>
  );
}
