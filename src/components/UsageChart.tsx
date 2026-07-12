import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import type { UsagePoint } from "../data/mockUsage";
import "./UsageChart.css";

export function UsageChart({ data }: { data: UsagePoint[] }) {
  return (
    <div className="usage-chart-card">
      <div className="usage-chart-header">
        <div>
          <div className="usage-chart-title">Spend, last 7 days</div>
          <div className="usage-chart-subtitle">Across all models and providers</div>
        </div>
      </div>
      <div className="usage-chart-body">
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="costFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3B6FE0" stopOpacity={0.28} />
                <stop offset="100%" stopColor="#3B6FE0" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#E2E5EA" vertical={false} />
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tick={{ fill: "#8891A0", fontSize: 12, fontFamily: "JetBrains Mono" }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fill: "#8891A0", fontSize: 12, fontFamily: "JetBrains Mono" }}
              tickFormatter={(v) => `$${v}`}
              width={48}
            />
            <Tooltip
              contentStyle={{
                borderRadius: 10,
                border: "1px solid #E2E5EA",
                fontSize: 13,
                fontFamily: "Inter",
              }}
              formatter={(value: number) => [`$${value}`, "Cost"]}
            />
            <Area
              type="monotone"
              dataKey="costUsd"
              stroke="#3B6FE0"
              strokeWidth={2}
              fill="url(#costFill)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
