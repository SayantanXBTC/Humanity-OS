// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import PulseRing from "../components/PulseRing.jsx";
import { getAllDocs } from "../lib/pouch.js";
import { averageCarbon } from "../lib/carbon.js";
import { analyzeMood } from "../lib/ml.js";
import "./Home.css";

export default function Home({ onNavigate }) {
  const [score, setScore] = useState(50);
  const [avgCarbon, setAvgCarbon] = useState(0);
  const [latestMood, setLatestMood] = useState(null);

  useEffect(() => {
    let mounted = true;
    async function loadSummary() {
      const all = await getAllDocs();
      if (!mounted) return;
      setAvgCarbon(Math.round(averageCarbon(all) || 0));
      const latest = all.find((d) => d.type === "mood");
      setLatestMood(latest ? latest.mood : "—");
      const moodScore = latest ? (latest.score || analyzeMood(latest.text || "").score) : 50;
      const carbonScore = avgCarbon ? Math.round(Math.max(0, Math.min(100, 100 - Math.min(avgCarbon * 2, 100)))) : 50;
      setScore(Math.round((moodScore * 0.6) + (carbonScore * 0.4)));
    }
    loadSummary();
    return () => { mounted = false; };
  }, [avgCarbon]);

  return (
    <div className="home-wrapper">
      <div className="home-container">
        <h1 className="hero-title">Humanity OS</h1>
        <p className="hero-subtitle">EcoPulse + PulseNet — sustainability & emotional wellness intelligence.</p>

        <div style={{ height: 18 }} />

        <PulseRing score={score} />

        <div className="action-buttons">
          <button className="btn btn-green" onClick={() => onNavigate("carbon")}>🌿 Carbon Tracker</button>
          <button className="btn btn-blue" onClick={() => onNavigate("mood")}>💙 Mood Check-in</button>
          <button className="btn btn-muted" onClick={() => onNavigate("dashboard")}>📊 Dashboard</button>
        </div>

        <div className="card-grid">
          <div className="card">
            <h3>🌍 Live Average Carbon</h3>
            <p className="muted">{avgCarbon} kg CO₂e (device)</p>
          </div>

          <div className="card">
            <h3>💬 Latest Mood</h3>
            <p className="muted">{latestMood || "—"}</p>
          </div>

          <div className="card">
            <h3>⚡ Quick Actions</h3>
            <p className="muted">Add a quick mood check or carbon log using the bottom nav.</p>
          </div>

          <div className="card">
            <h3>🔒 Privacy</h3>
            <p className="muted">Your entries live locally; enable sync to share between devices.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
