"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const COLORS = ["#0f6b62", "#e0a03a", "#5b7fbf"];
const usd = (v: number) => (v >= 1_000_000 ? `$${(v / 1_000_000).toFixed(1)}M` : `$${Math.round(v / 1000)}k`);

type Row = Record<string, string | number>;

export function RevenueByChannel({ data, channels }: { data: Row[]; channels: readonly string[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid stroke="#e6ebe8" vertical={false} />
        <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#5b6b64" }} tickLine={false} axisLine={false} />
        <YAxis tickFormatter={usd} tick={{ fontSize: 12, fill: "#5b6b64" }} tickLine={false} axisLine={false} width={48} />
        <Tooltip formatter={(v) => `$${Number(v).toLocaleString("en-US")}`} cursor={{ fill: "#f0f3f1" }} />
        <Legend iconType="circle" wrapperStyle={{ fontSize: 13 }} />
        {channels.map((ch, i) => (
          <Bar
            key={ch}
            dataKey={ch}
            stackId="rev"
            fill={COLORS[i]}
            radius={i === channels.length - 1 ? [4, 4, 0, 0] : 0}
            isAnimationActive={false}
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}

export function MarginByChannel({ data, channels }: { data: Row[]; channels: readonly string[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid stroke="#e6ebe8" vertical={false} />
        <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#5b6b64" }} tickLine={false} axisLine={false} />
        <YAxis
          tickFormatter={(v) => `${v}%`}
          tick={{ fontSize: 12, fill: "#5b6b64" }}
          tickLine={false}
          axisLine={false}
          width={44}
          domain={[20, 55]}
        />
        <Tooltip formatter={(v) => `${Number(v).toFixed(1)}%`} />
        <Legend iconType="circle" wrapperStyle={{ fontSize: 13 }} />
        {channels.map((ch, i) => (
          <Line key={ch} type="monotone" dataKey={ch} stroke={COLORS[i]} strokeWidth={2.5} dot={false} isAnimationActive={false} />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}
