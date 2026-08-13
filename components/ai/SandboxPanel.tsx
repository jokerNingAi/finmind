"use client";

import { useMemo, useState } from "react";
import { FlaskConical } from "lucide-react";

import {
  defaultSandboxParams,
  runSandboxScenario,
} from "@/lib/ai/sandbox-engine";
import type { SandboxParams } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DataChartGenerator } from "./DataChartGenerator";

const scenarios = [
  { value: "expansion_fiscal", label: "扩张性财政政策" },
  { value: "monetary_easing", label: "央行降息传导链" },
  { value: "currency_depreciation", label: "汇率贬值对贸易影响" },
  { value: "phillips_curve", label: "通胀螺旋模拟" },
  { value: "custom", label: "自定义经济沙盘" },
];

const parameterConfig: Array<{
  key: keyof SandboxParams;
  label: string;
  min: number;
  max: number;
  step: number;
}> = [
  { key: "interestRate", label: "利率 %", min: 0, max: 12, step: 0.1 },
  { key: "reserveRequirement", label: "准备金率 %", min: 2, max: 20, step: 0.5 },
  { key: "taxRate", label: "税率 %", min: 0, max: 50, step: 1 },
  { key: "governmentSpending", label: "政府支出", min: 20, max: 300, step: 5 },
  { key: "moneySupply", label: "基础货币", min: 50, max: 500, step: 5 },
  { key: "exchangeRate", label: "汇率", min: 5, max: 10, step: 0.1 },
  { key: "priceLevel", label: "价格水平", min: 80, max: 150, step: 1 },
  { key: "expectedInflation", label: "预期通胀 %", min: 0, max: 10, step: 0.1 },
];

export function SandboxPanel() {
  const [scenario, setScenario] = useState("expansion_fiscal");
  const [params, setParams] = useState<SandboxParams>(defaultSandboxParams);

  const result = useMemo(
    () => runSandboxScenario(scenario, params),
    [scenario, params],
  );

  return (
    <div className="grid gap-5 lg:grid-cols-[340px_1fr]">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <FlaskConical className="h-4 w-4 text-fin-accent" />
            参数调节
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <Select value={scenario} onValueChange={setScenario}>
            <SelectTrigger>
              <SelectValue placeholder="选择推演场景" />
            </SelectTrigger>
            <SelectContent>
              {scenarios.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {parameterConfig.map((config) => (
            <div key={config.key}>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span>{config.label}</span>
                <span className="font-medium text-fin-accent">
                  {params[config.key]}
                </span>
              </div>
              <Slider
                value={[params[config.key]]}
                min={config.min}
                max={config.max}
                step={config.step}
                onValueChange={([value]) =>
                  setParams((current) => ({
                    ...current,
                    [config.key]: value,
                  }))
                }
              />
            </div>
          ))}

          <Button
            variant="outline"
            className="w-full"
            onClick={() => setParams(defaultSandboxParams)}
          >
            恢复默认参数
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <Card>
          <CardHeader className="pb-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle className="text-base">{result.scenario}</CardTitle>
              <Badge variant="accent">{result.model}</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{result.summary}</p>
          </CardContent>
        </Card>

        <DataChartGenerator data={result.chartData} />

        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">推演结果</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {result.tableData.map((row) => (
                <div
                  key={String(row.指标)}
                  className="flex items-center justify-between border-b pb-2 text-sm last:border-0"
                >
                  <span className="text-muted-foreground">
                    {String(row.指标)}
                  </span>
                  <span className="font-medium">{row.数值}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">推演步骤与风险</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <ol className="list-inside list-decimal space-y-1 text-sm">
                {result.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <div className="rounded-control bg-red-500/5 p-3 text-xs text-red-700 dark:text-red-400">
                {result.risks[0]}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
