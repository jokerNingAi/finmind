"use client";

import { Activity, Flame } from "lucide-react";

import { modules } from "@/data/modules";
import { ProgressBar } from "@/components/progress/ProgressBar";
import { HeatmapCalendar } from "@/components/progress/HeatmapCalendar";
import { StatsChart } from "@/components/progress/StatsChart";
import { RadarChart } from "@/components/progress/RadarChart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ProgressPage() {
  const studyData = [
    { name: "周一", 学习时长: 86, 测验正确率: 72 },
    { name: "周二", 学习时长: 112, 测验正确率: 78 },
    { name: "周三", 学习时长: 64, 测验正确率: 69 },
    { name: "周四", 学习时长: 138, 测验正确率: 84 },
    { name: "周五", 学习时长: 96, 测验正确率: 81 },
    { name: "周六", 学习时长: 74, 测验正确率: 76 },
    { name: "周日", 学习时长: 45, 测验正确率: 70 },
  ];

  const heatmapData = Array.from({ length: 90 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (90 - index - 1));
    return {
      date: date.toISOString().slice(0, 10),
      level: Math.floor(Math.random() * 5),
    };
  });

  const radarData = [
    { name: "概念", value: 78 },
    { name: "公式", value: 65 },
    { name: "案例", value: 82 },
    { name: "计算", value: 70 },
    { name: "论述", value: 61 },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <section>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Activity className="h-4 w-4" />
          学习分析
        </div>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">学习进度</h1>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">总体完成度</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold text-fin-accent">68%</div>
            <ProgressBar value={68} className="mt-3" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">累计学习</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold">46.8 小时</div>
            <p className="mt-2 text-xs text-muted-foreground">近 30 天</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Flame className="h-4 w-4 text-fin-accent" />
              连续打卡
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold">12 天</div>
            <p className="mt-2 text-xs text-muted-foreground">继续保持</p>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">各模块进度</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {modules.slice(0, 8).map((module, index) => (
              <ProgressBar
                key={module.id}
                value={Math.max(15, 80 - index * 9)}
                label={module.title}
              />
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">各题型掌握雷达图</CardTitle>
          </CardHeader>
          <CardContent>
            <RadarChart data={radarData} />
          </CardContent>
        </Card>
      </section>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">学习时长与正确率趋势</CardTitle>
        </CardHeader>
        <CardContent>
          <StatsChart
            data={studyData}
            type="line"
            dataKeys={["学习时长", "测验正确率"]}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">打卡热力图</CardTitle>
        </CardHeader>
        <CardContent>
          <HeatmapCalendar data={heatmapData} days={90} />
        </CardContent>
      </Card>
    </div>
  );
}
