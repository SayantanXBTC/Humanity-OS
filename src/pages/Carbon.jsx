// src/pages/Carbon.jsx
import React, { useState, useEffect } from "react";
import { saveDoc, getAllDocs, onSync, clearAll } from "../lib/pouch.js";
import { carbonScore } from "../lib/carbon.js";
import { showToast } from "../components/Toast.jsx";
import "./carbon.css";

export default function Carbon() {
  const [value, setValue] = useState("");
  const [entries, setEntries] = useState([]);

  // ----------------------------------------------
  // Load data safely
  // ----------------------------------------------
  useEffect(() => {
    async function loadData() {
      const all = await getAllDocs();
      setEntries(all.filter((d) => d.type === "carbon"));
    }

    loadData();

    // Real-time sync
    const unsubscribe = onSync((msg) => {
      if (msg?.action === "saved") loadData();
      if (msg?.action === "cleared") loadData();
    });

    return () => unsubscribe && unsubscribe();
  }, []);

  // ----------------------------------------------
  // SAVE ENTRY
  // ----------------------------------------------
  async function onSave() {
    if (!value || isNaN(Number(value))) {
      showToast("Enter a numeric carbon value", "error");
      return;
    }

    const numeric = Number(value);
    const score = carbonScore(numeric);

    await saveDoc({
      type: "carbon",
      value: numeric,
      score,
    });

    showToast(`Carbon saved! Score: ${score}`, "success");

    setValue("");

    // Refresh list
    const all = await getAllDocs();
    setEntries(all.filter((d) => d.type === "carbon"));
  }

  // ----------------------------------------------
  // CLEAR LOGS
  // ----------------------------------------------
  async function onClearLogs() {
    await clearAll();
    showToast("Carbon logs cleared", "success");
    setEntries([]);
  }

  return (
    <section className="carbon-wrapper">

      <h1 className="h1">🌿 Carbon Tracker</h1>
      <p className="muted">Log your daily carbon usage (kg CO₂e)</p>

      {/* FORM */}
      <div className="form-card card" style={{ marginTop: 28, padding: 28 }}>

        <input
          className="input-field large-input"
          placeholder="Enter carbon value (e.g. 12.5)"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          type="number"
        />

        <div style={{ display: "flex", gap: 12, marginTop: 18, justifyContent: "center" }}>
          <button className="primary-btn" onClick={onSave}>
            Save Entry
          </button>
          {entries.length > 0 && (
            <button className="danger-btn" onClick={onClearLogs}>
              Clear Logs
            </button>
          )}
        </div>
      </div>

      <div style={{ height: 24 }} />

      {/* LIST */}
      <div className="list card" style={{ padding: 18 }}>
        <h3 style={{ marginBottom: 12 }}>Recent Carbon Logs</h3>

        {entries.length === 0 ? (
          <div className="muted">No carbon entries yet.</div>
        ) : (
          <ul>
            {entries.slice(0, 10).map((e) => (
              <li
                key={e._id}
                style={{
                  padding: "10px 0",
                  borderBottom: "1px solid rgba(255,255,255,0.05)",
                }}
              >
                <strong>{e.value} kg CO₂e</strong> —{" "}
                <span className="muted">{e.score}</span>

                <div className="muted" style={{ fontSize: 12 }}>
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
