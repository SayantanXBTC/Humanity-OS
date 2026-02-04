// src/components/AvatarChat.jsx
import React, { useState } from "react";
import "./AvatarChat.css";
import { showToast } from "./Toast.jsx";

export default function AvatarChat() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [history, setHistory] = useState([]);

  function send() {
    if (!q.trim()) return;
    const user = { who: "you", text: q, t: Date.now() };
    setHistory(h => [user, ...h]);
    setQ("");

    // fake assistant: echo + suggestions
    setTimeout(() => {
      const reply = { who: "bot", text: `Try this: take three deep breaths. (You said: "${q.slice(0,80)}")`, t: Date.now() };
      setHistory(h => [reply, ...h]);
      showToast("Assistant: suggestion sent", "info", 2500);
    }, 700);
  }

  return (
    <>
      <div className={`avatar-chat ${open ? "open" : ""}`}>
        <div className="chat-header">
          <div className="chat-title">NeuraCare Assistant</div>
          <button onClick={() => setOpen(false)} className="chat-close">✕</button>
        </div>

        <div className="chat-body">
          {history.length === 0 && <div className="chat-hint">Ask for a breathing exercise or mood tip.</div>}
          {history.map((m, i) => (
            <div key={m.t + i} className={`chat-msg ${m.who === "you" ? "me" : "bot"}`}>
              {m.text}
            </div>
          ))}
        </div>

        <div className="chat-footer">
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="How are you feeling?" />
          <button onClick={send}>Send</button>
        </div>
      </div>

      <button className="avatar-btn" onClick={() => setOpen(o => !o)} aria-label="Open assistant">
        💬
      </button>
    </>
  );
}
