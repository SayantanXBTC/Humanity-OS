// src/components/Dashboard.jsx
import React, { useEffect, useState, useRef } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";
import { getAllDocs, onSync } from "../lib/pouch.js";
import { averageCarbon } from "../lib/carbon.js";
import { analyzeMood } from "../lib/ml.js";
import { globalIndex as calcGlobalIndex } from "../lib/globalIndex.js";
import PulseRing from "./PulseRing.jsx";
import WeeklyInsights from "./WeeklyInsights.jsx";
import "./Dashboard.css";

export default function Dashboard() {
  const [entries, setEntries] = useState([]);
  const [dataPoints, setDataPoints] = useState([]);
  const [globalScore, setGlobalScore] = useState(50);
  const [weeklyData, setWeeklyData] = useState([]);
  const mounted = useRef(false);

  async function rebuild(allInput) {
    const all = allInput || (await getAllDocs());
    setEntries(all);

    // ⭐ ORDER ENTRIES CORRECTLY
    const carbonEntries = all
      .filter((d) => d.type === "carbon")
      .sort((a, b) => a.timestamp - b.timestamp); // oldest → newest

    const last30 = carbonEntries.slice(-30);

    const carbonSeries = last30.map((c) => ({
      name: new Date(c.timestamp).toLocaleDateString(),
      value: Number(c.value || 0),
    }));

    setDataPoints(carbonSeries);

    // ⭐ FIXED: Recent mood should be LAST entry
    const moodEntries = all.filter((d) => d.type === "mood");
    let latestMood = null;
    if (moodEntries.length > 0) {
      latestMood = moodEntries.reduce((a, b) =>
        a.timestamp > b.timestamp ? a : b
      );
    }

    let moodScore = 50;
    if (latestMood) {
      moodScore = analyzeMood(latestMood.text || "").score;
    }

    // ⭐ Carbon score
    const avgC = averageCarbon(all);
    const carbonSc = avgC
      ? Math.round(100 - Math.min(avgC * 2, 100))
      : 50;

    const finalGlobal = calcGlobalIndex(moodScore, carbonSc);
    setGlobalScore(finalGlobal);

    // ⭐ WEEKLY DATA (last 7 days)
    const now = Date.now();
    const dayMs = 86400000;

    const week = Array.from({ length: 7 }, (_, i) => {
      const date = new Date(now - (6 - i) * dayMs);
      const start = new Date(date.setHours(0, 0, 0, 0)).getTime();
      const end = start + dayMs;
      const label = new Date(start).toLocaleDateString(undefined, {
        weekday: "short",
      });

      const dayEntries = all.filter(
        (e) => e.timestamp >= start && e.timestamp < end
      );

      const moodE = dayEntries.filter((x) => x.type === "mood");
      const carbonE = dayEntries.filter((x) => x.type === "carbon");

      const moodAvg =
        moodE.length === 0
          ? 50
          : Math.round(
              moodE.reduce((s, e) => s + (e.score || 50), 0) / moodE.length
            );

      const carbonAvg =
        carbonE.length === 0
          ? 0
          : Math.round(
              carbonE.reduce((s, e) => s + Number(e.value || 0), 0) /
                carbonE.length
            );

      const combined = Math.round(
        moodAvg * 0.6 + (100 - Math.min(carbonAvg * 2, 100)) * 0.4
      );

      return {
        day: label,
        mood: moodAvg,
        carbon: carbonAvg,
        combined,
      };
    });

    setWeeklyData(week);
  }

  // =============================
  // INITIAL + LIVE UPDATES
  // =============================
  useEffect(() => {
    (async () => {
      await rebuild();
      mounted.current = true;
    })();

    const unsub = onSync((msg) => {
      if (!msg) return;
      if (msg.action === "saved" || msg.action === "cleared") rebuild();
    });

    // Live auto refresh every 10s
    const poll = setInterval(() => {
      if (mounted.current) rebuild();
    }, 10000);

    return () => {
      if (typeof unsub === "function") unsub();
      clearInterval(poll);
    };
  }, []);

  return (
    <div className="dashboard card">
      <h2 className="dashboard-title">📊 Dashboard</h2>

      <PulseRing score={globalScore} />

      <div className="dashboard-grid">

        {/* ================= CARBON CHART ================= */}
        <div className="chart glass-card">
          <h4 className="section-title">Carbon Usage Over Time</h4>

          {dataPoints.length === 0 ? (
            <div className="empty">No carbon entries yet</div>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={dataPoints}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="name" tick={{ fill: "#dbeafe" }} />
                <YAxis tick={{ fill: "#dbeafe" }} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#60a5fa"
                  strokeWidth={3}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* ================= GLOBAL WELLBEING ================= */}
        <div className="stats glass-card">
          <h4 className="section-title">🌍 Global Wellbeing</h4>

          <div className="big-score">{globalScore}</div>

          <p className="muted">Combined mood & carbon index — auto updates</p>

          <div className="mini-list">
            <div>
              <strong>Recent mood:</strong>{" "}
              {entries.filter((e) => e.type === "mood").slice(-1)[0]?.mood ||
                "—"}
            </div>

            <div>
              <strong>Avg carbon:</strong>{" "}
              {Math.round(averageCarbon(entries) || 0)} kg
            </div>

            <button className="primary-btn" onClick={() => rebuild()}>
              Refresh
            </button>
          </div>
        </div>
      </div>

      <WeeklyInsights data={weeklyData} />
    </div>
  );
}
