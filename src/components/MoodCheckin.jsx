import React, { useState } from "react";
import { simpleLexiconSentiment } from "../lib/ml.js";
import { saveDoc } from "../lib/pouch.js";
import "./MoodCheckin.css";


export default function MoodCheckIn() {
  const [text, setText] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const sentiment = simpleLexiconSentiment(text);

    await saveDoc({
      type: "mood",
      text,
      sentiment,
      created_at: new Date().toISOString(),
    });

    alert(`Mood saved — sentiment: ${sentiment}`);
    setText("");
  }

  return (
    <form className="space-y-4 bg-white p-4 rounded shadow" onSubmit={handleSubmit}>
      <h3 className="text-lg font-semibold">Mood Check-in</h3>
      <textarea value={text} onChange={(e) => setText(e.target.value)}
                className="w-full p-3 border rounded" placeholder="How are you feeling?" />
      <button className="w-full px-4 py-2 bg-indigo-600 text-white rounded">Save Mood</button>
    </form>
  );
}
