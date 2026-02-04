import React from "react";
import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip
} from "recharts";
import "./WeeklyInsights.css";

export default function WeeklyInsights({ data }) {
  if (!data || data.length === 0)
    return <div className="muted">Not enough data for weekly insights.</div>;

  return (
    <div className="weekly-card glass">
      <h2 className="insight-title">📊 Weekly Insights</h2>

      <div className="chart-box">
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={data}>
            <XAxis dataKey="day" stroke="#cfe9ff" />
            <YAxis stroke="#cfe9ff" />
            <Tooltip />
            <Line type="monotone" dataKey="mood" stroke="#60a5fa" strokeWidth="3" />
            <Line type="monotone" dataKey="carbon" stroke="#4ade80" strokeWidth="3" />
            <Line type="monotone" dataKey="combined" stroke="#a855f7" strokeWidth="3" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
