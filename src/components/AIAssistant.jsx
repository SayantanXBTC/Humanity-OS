// src/components/AIAssistant.jsx
import React, { useState } from "react";
import "./AIAssistant.css";
import { therapistReply } from "../lib/ai.js";
import { analyzeMood } from "../lib/ml.js";

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [botTyping, setBotTyping] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi, I'm NeuraCare. What’s on your mind right now?" }
  ]);
  const [input, setInput] = useState("");

  async function sendUserMessage() {
    if (!input.trim()) return;

    const userText = input.trim();
    setInput("");

    // Append user message
    const userMsg = { from: "user", text: userText };
    setMessages(m => [...m, userMsg]);

    // local mood analysis (for smart followup)
    const analysis = analyzeMood(userText);

    setBotTyping(true);

    // produce AI therapist message
    const aiResponse = await therapistReply(messages, userText);

    let finalResponse = aiResponse;

    // add emotional awareness
    if (analysis.emotion === "sadness") {
      finalResponse += "\n\nI hear some heaviness in your words. You're not alone here.";
    }
    if (analysis.emotion === "anger") {
      finalResponse += "\n\nIt makes sense you'd feel this way — anger often comes from unmet needs.";
    }
    if (analysis.emotion === "stress" || analysis.emotion === "anxiety") {
      finalResponse += "\n\nBefore we continue, try a slow inhale for 3 seconds… hold… and exhale for 4.";
    }

    setBotTyping(false);

    // append AI response
    setMessages(m => [...m, { from: "bot", text: finalResponse }]);
  }

  return (
    <>
      <div className="assistant-bubble" onClick={() => setOpen(!open)}>
        🤖
      </div>

      {open && (
        <div className="assistant-panel glass">
          <h3 className="assistant-title">NeuraCare Assistant</h3>

          <div className="assistant-messages">
            {messages.map((m, i) => (
              <div key={i} className={"msg " + m.from}>
                {m.text}
              </div>
            ))}

            {botTyping && <div className="typing">NeuraCare is thinking…</div>}
          </div>

          <div className="assistant-input">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Share what's on your mind…"
            />
            <button onClick={sendUserMessage}>Send</button>
          </div>
        </div>
      )}
    </>
  );
}
