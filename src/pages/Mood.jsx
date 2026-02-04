// src/pages/Mood.jsx
import React, { useEffect, useState } from "react";
import { analyzeMood } from "../lib/ml.js";
import { saveDoc, getAllDocs, onSync, clearAll } from "../lib/pouch.js";
import { showToast } from "../components/Toast.jsx";
import "./Mood.css";

export default function Mood() {
  const [text, setText] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [entries, setEntries] = useState([]);

  // Load entries safely
  useEffect(() => {
    async function loadData() {
      const all = await getAllDocs();
      setEntries(all.filter((d) => d.type === "mood"));
    }

    loadData();

    const unsubscribe = onSync((ev) => {
      if (ev?.action === "saved") loadData();
      if (ev?.action === "cleared") loadData();
    });

    return () => unsubscribe && unsubscribe();
  }, []);

  function onAnalyzeLocal() {
    const a = analyzeMood(text);
    setAnalysis(a);
  }

  async function onSave() {
    if (!text.trim()) {
      showToast("Write something about your mood", "error");
      return;
    }

    const a = analyzeMood(text);

    await saveDoc({
      type: "mood",
      text,
      mood: a.mood,
      score: a.score,
      emotion: a.emotion,
    });

    showToast(`Saved (${a.mood}, ${a.score})`, "success");

    setText("");
    setAnalysis(null);

    const all = await getAllDocs();
    setEntries(all.filter((d) => d.type === "mood"));
  }

  // 🧹 Clear logs
  async function onClearLogs() {
    await clearAll();
    showToast("Mood logs cleared", "success");
    setEntries([]);
  }

  return (
    <section className="mood-wrapper">
      <h1 className="h1">💙 Mood Check-in</h1>
      <p className="muted">
        Private to your device. Get reflective insights instantly.
      </p>

      {/* FORM */}
      <div className="form-card card" style={{ marginTop: 28, padding: 28 }}>
        <textarea
          className="text-area large-textarea"
          placeholder="How are you really feeling today?"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div className="btn-row">
          <button className="secondary-btn" onClick={onAnalyzeLocal}>
            Analyze
          </button>
          <button className="primary-btn" onClick={onSave}>
            Analyze & Save
          </button>
        </div>

        {analysis && (
          <div className="analysis-box">
            <div className="analysis-title">
              Mood: {analysis.mood} — Score: {analysis.score}
            </div>

            <div className="muted" style={{ marginTop: 6 }}>
              Suggestion:{" "}
              {analysis.mood === "Negative"
                ? "Try a 3-minute breathing exercise or take a short walk."
                : "Keep doing what helps you maintain this state!"}
            </div>
          </div>
        )}
      </div>

      <div style={{ height: 22 }} />

      {/* LIST */}
      <div className="list card" style={{ padding: 18 }}>
        <div className="list-header">
          <h3>Recent Check-ins</h3>

          {entries.length > 0 && (
            <button className="danger-btn" onClick={onClearLogs}>
              Clear Logs
            </button>
          )}
        </div>

        {entries.length === 0 ? (
          <div className="muted">No mood entries yet.</div>
        ) : (
          <ul>
            {entries.slice(0, 10).map((e) => (
              <li
                key={e._id}
                className="entry-item"
              >
                <strong>{e.mood}</strong> —{" "}
                <span className="muted">{e.score}</span>

                <div className="muted text-preview">
                  {e.text?.slice(0, 90)}
                  {e.text?.length > 90 ? "..." : ""}
                </div>

                <div className="muted timestamp">
                  {new Date(e.timestamp).toLocaleString()}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
