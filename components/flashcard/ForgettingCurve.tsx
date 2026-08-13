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

export function ForgettingCurve({
  data,
}: {
  data: Array<{ days: number; retention: number; ebbinghaus: number }>;
}) {
  return (
    <div className="h-72 w-full rounded-card border bg-card p-3">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
          <XAxis dataKey="days" className="text-xs" />
          <YAxis domain={[0, 1]} className="text-xs" width={36} />
          <Tooltip
            contentStyle={{
              background: "var(--background)",
              border: "1px solid var(--border)",
              borderRadius: "8px",
            }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="retention"
            name="我的记忆保持"
            stroke="#e94560"
            strokeWidth={2}
          />
          <Line
            type="monotone"
            dataKey="ebbinghaus"
            name="艾宾浩斯标准"
            stroke="#0f766e"
            strokeDasharray="5 5"
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
