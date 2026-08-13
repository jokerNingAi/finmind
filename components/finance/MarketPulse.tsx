"use client";

import { Activity, Banknote, CandlestickChart, Globe2 } from "lucide-react";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import { Card, CardContent } from "@/components/ui/card";

const cards = [
  {
    title: "沪深300",
    value: "4,021.55",
    change: "+0.64%",
    icon: Activity,
    color: "#e94560",
    data: [
      { value: 34 }, { value: 38 }, { value: 36 }, { value: 42 },
      { value: 45 }, { value: 43 }, { value: 49 }, { value: 54 },
    ],
  },
  {
    title: "中债10Y",
    value: "2.14%",
    change: "-2.3bp",
    icon: Banknote,
    color: "#0f766e",
    data: [
      { value: 48 }, { value: 46 }, { value: 44 }, { value: 47 },
      { value: 42 }, { value: 40 }, { value: 38 }, { value: 35 },
    ],
  },
  {
    title: "美元指数",
    value: "104.32",
    change: "-0.12%",
    icon: Globe2,
    color: "#7c3aed",
    data: [
      { value: 40 }, { value: 42 }, { value: 39 }, { value: 45 },
      { value: 47 }, { value: 43 }, { value: 41 }, { value: 39 },
    ],
  },
  {
    title: "M2同比",
    value: "7.8%",
    change: "+0.4pct",
    icon: CandlestickChart,
    color: "#f59e0b",
    data: [
      { value: 31 }, { value: 34 }, { value: 39 }, { value: 43 },
      { value: 46 }, { value: 50 }, { value: 55 }, { value: 61 },
    ],
  },
];

export function MarketPulse() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <Card key={card.title} className="overflow-hidden">
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Icon className="h-3.5 w-3.5" style={{ color: card.color }} />
                    {card.title}
                  </div>
                  <div className="mt-2 text-xl font-semibold tabular-nums">
                    {card.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                    {card.change}
                  </div>
                </div>
                <div className="h-12 w-20 shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={card.data}>
                      <Tooltip
                        contentStyle={{
                          background: "var(--background)",
                          border: "1px solid var(--border)",
                          borderRadius: "8px",
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke={card.color}
                        fill={card.color}
                        fillOpacity={0.12}
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
