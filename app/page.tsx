import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  Clock3,
  Flame,
  MessageSquare,
  Target,
  Timer,
} from "lucide-react";

import { getGreeting, formatDuration } from "@/lib/utils";
import { modules } from "@/data/modules";
import { knowledgePoints } from "@/data/knowledge-points";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { HeatmapCalendar } from "@/components/progress/HeatmapCalendar";
import { MarketPulse } from "@/components/finance/MarketPulse";

export default function HomePage() {
  const greeting = getGreeting();
  const firstPoint = knowledgePoints[0];
  const overallProgress = 68;
  const streak = 12;
  const todayMinutes = 86;

  const quickActions = [
    { href: "/ai-chat", label: "AI 问答", icon: MessageSquare, color: "#e94560" },
    { href: "/quiz", label: "随机测验", icon: Target, color: "#0f766e" },
    { href: "/feynman", label: "费曼挑战", icon: BrainCircuit, color: "#7c3aed" },
    { href: "/pomodoro", label: "番茄钟", icon: Timer, color: "#f59e0b" },
  ];

  const heatmapData = Array.from({ length: 48 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (48 - index - 1));
    return {
      date: date.toISOString().slice(0, 10),
      level: Math.floor(Math.random() * 5),
    };
  });

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <section className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="text-sm text-muted-foreground">{greeting}，研究生同学</div>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            今天继续把金融经济学学透
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            基于你的错题分布、闪卡到期情况和学习路径，今天重点复习货币政策与
            AD-AS 模型。
          </p>
        </div>
        <div className="flex gap-2">
          <Badge variant="accent">
            <Flame className="mr-1 h-3.5 w-3.5" />
            连续 {streak} 天
          </Badge>
          <Badge variant="secondary">
            <Clock3 className="mr-1 h-3.5 w-3.5" />
            今日 {formatDuration(todayMinutes * 60)}
          </Badge>
        </div>
      </section>

      <MarketPulse />

      <section className="grid gap-4 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">今日学习概览</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="relative flex h-32 w-32 shrink-0 items-center justify-center">
                <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke="var(--muted)"
                    strokeWidth="10"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke="#e94560"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={`${(overallProgress / 100) * 314} 314`}
                  />
                </svg>
                <div className="absolute text-center">
                  <div className="text-2xl font-semibold">{overallProgress}%</div>
                  <div className="text-xs text-muted-foreground">总体进度</div>
                </div>
              </div>
              <div className="flex-1 space-y-3">
                {modules.slice(0, 5).map((module, index) => (
                  <div key={module.id}>
                    <div className="mb-1 flex justify-between text-xs">
                      <span>{module.title}</span>
                      <span className="text-muted-foreground">
                        {Math.max(20, overallProgress - index * 8)}%
                      </span>
                    </div>
                    <Progress
                      value={Math.max(20, overallProgress - index * 8)}
                    />
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">AI 今日推荐</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link
              href="/modules/module-8/money-15"
              className="block rounded-control border p-3 transition-colors hover:border-fin-accent/40 hover:bg-muted"
            >
              <div className="text-sm font-medium">复习货币政策工具</div>
              <div className="mt-1 text-xs text-muted-foreground">
                你在该知识点连续错 3 题，建议先复习再做 10 道专项练习。
              </div>
            </Link>
            <Link
              href="/flashcards"
              className="block rounded-control border p-3 transition-colors hover:border-fin-accent/40 hover:bg-muted"
            >
              <div className="text-sm font-medium">15 分钟闪卡晨检</div>
              <div className="mt-1 text-xs text-muted-foreground">
                你有 5 张闪卡即将到期。
              </div>
            </Link>
            <Link
              href="/feynman"
              className="block rounded-control border p-3 transition-colors hover:border-fin-accent/40 hover:bg-muted"
            >
              <div className="text-sm font-medium">费曼检验：IS-LM 模型</div>
              <div className="mt-1 text-xs text-muted-foreground">
                用教别人的方式检验是否真正理解。
              </div>
            </Link>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">近 90 天学习热力图</CardTitle>
          </CardHeader>
          <CardContent>
            <HeatmapCalendar data={heatmapData} days={90} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">继续上次学习</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {firstPoint && (
              <Link
                href={`/modules/${firstPoint.moduleId}/${firstPoint.id}`}
                className="block rounded-card bg-fin-indigo p-4 text-white"
              >
                <div className="flex items-center gap-2 text-xs text-white/60">
                  <BookOpen className="h-4 w-4" />
                  {firstPoint.book} {firstPoint.chapter}
                </div>
                <div className="mt-3 text-lg font-semibold">{firstPoint.title}</div>
                <div className="mt-2 flex items-center justify-between text-sm text-white/70">
                  <span>{firstPoint.oneLiner}</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </Link>
            )}
            <div>
              <div className="mb-2 text-sm font-medium">快速入口</div>
              <div className="grid grid-cols-2 gap-2">
                {quickActions.map((action) => {
                  const Icon = action.icon;
                  return (
                    <Link
                      key={action.href}
                      href={action.href}
                      className="flex items-center gap-2 rounded-control border p-3 text-sm transition-colors hover:bg-muted"
                    >
                      <Icon
                        className="h-4 w-4"
                        style={{ color: action.color }}
                      />
                      {action.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
