import React from "react";
import "./PulseRing.css";

export default function PulseRing({ score = 50 }) {

  const glow = `0 0 ${20 + score / 3}px rgba(${200 - score}, ${score + 40}, 255, 0.75)`;

  return (
    <div className="pulse-container">
      <div
        className="pulse-ring"
        style={{
          boxShadow: glow,
          borderColor: `rgba(${200 - score}, ${score + 40}, 255, 0.8)`
        }}
      >
        <div className="pulse-score">{score}</div>
      </div>
    </div>
  );
}
