"use client";

import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart as RechartsRadar,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

export function RadarChart({
  data,
}: {
  data: Array<{ name: string; value: number }>;
}) {
  return (
    <div className="h-72 w-full rounded-card border bg-card p-3">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsRadar data={data} outerRadius="70%">
          <PolarGrid className="stroke-border" />
          <PolarAngleAxis dataKey="name" className="text-xs" />
          <Radar
            name="掌握度"
            dataKey="value"
            stroke="#e94560"
            fill="#e94560"
            fillOpacity={0.25}
          />
          <Tooltip
            contentStyle={{
              background: "var(--background)",
              border: "1px solid var(--border)",
              borderRadius: "8px",
            }}
          />
        </RechartsRadar>
      </ResponsiveContainer>
    </div>
  );
}
