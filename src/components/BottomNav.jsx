import React from "react";
import "./BottomNav.css";

export default function BottomNav({ onNavigate }) {
  return (
    <div className="bottom-nav">
      <button onClick={() => onNavigate("home")} className="bn-btn">🏠</button>
      <button onClick={() => onNavigate("carbon")} className="bn-btn">🌿</button>
      <button onClick={() => onNavigate("mood")} className="bn-btn">💙</button>
    </div>
  );
}
