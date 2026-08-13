"use client";

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { SandboxPoint } from "@/lib/types";

export function DataChartGenerator({
  data,
  lines,
}: {
  data: SandboxPoint[];
  lines?: string[];
}) {
  const keys =
    lines ??
    (data.length > 0
      ? Object.keys(data[0]).filter((key) => key !== "name")
      : []);

  const colors = ["#e94560", "#0f766e", "#7c3aed", "#f59e0b", "#2563eb"];

  return (
    <div className="h-72 w-full rounded-card border bg-card p-3">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
          <XAxis dataKey="name" className="text-xs" />
          <YAxis className="text-xs" width={44} />
          <Tooltip
            contentStyle={{
              background: "var(--background)",
              border: "1px solid var(--border)",
              borderRadius: "8px",
            }}
          />
          <Legend />
          {keys.map((key, index) => (
            <Line
              key={key}
              type="monotone"
              dataKey={key}
              stroke={colors[index % colors.length]}
              strokeWidth={2}
              dot={false}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
