"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", value: 100 },
  { month: "Feb", value: 110 },
  { month: "Mar", value: 118 },
  { month: "Apr", value: 126 },
  { month: "May", value: 138 },
  { month: "Jun", value: 152 },
];

export default function PortfolioChart() {
  return (
    <div className="h-80 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-6">
      <h3 className="mb-4 text-lg font-semibold">Portfolio Growth</h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="month" stroke="#ddd" />
          <YAxis stroke="#ddd" />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#22d3ee"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
