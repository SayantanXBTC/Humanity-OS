// src/components/Particles.jsx
import React, { useEffect } from "react";
import "./Particles.css";

export default function Particles({ count = 40 }) {
  useEffect(() => {
    const container = document.getElementById("particle-container");
    if (!container) return;

    // clear previous
    container.innerHTML = "";
    const max = Math.min(count, 60);
    for (let i = 0; i < max; i++) {
      const dot = document.createElement("span");
      dot.className = "particle";
      const size = 6 + Math.random() * 10;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = Math.random() * 100 + "vw";
      dot.style.top = Math.random() * 100 + "vh";
      dot.style.opacity = 0.15 + Math.random() * 0.6;
      dot.style.animationDuration = 6 + Math.random() * 8 + "s";
      dot.style.animationDelay = Math.random() * 5 + "s";
      container.appendChild(dot);
    }
  }, [count]);

  return <div id="particle-container" aria-hidden="true"></div>;
}
