"use client";

import { FlaskConical } from "lucide-react";

import { SandboxPanel } from "@/components/ai/SandboxPanel";
import { ScenarioSimulator } from "@/components/ai/ScenarioSimulator";

export default function AISandboxPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <section>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <FlaskConical className="h-4 w-4" />
          AI 案例工程师
        </div>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          交互式经济沙盘
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
          调整利率、准备金率、税率、汇率等参数，实时观察 IS-LM、货币政策传导和汇率影响。
        </p>
      </section>

      <SandboxPanel />
      <ScenarioSimulator />
    </div>
  );
}
