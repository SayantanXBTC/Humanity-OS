// src/components/Toast.jsx
import React, { useEffect, useState } from "react";
import "./Toast.css";

export default function Toast() {
  const [toasts, setToasts] = useState([]);
  useEffect(() => {
    const onToast = (e) => {
      const detail = e.detail || e;
      const id = Date.now() + Math.random();
      setToasts(t => [...t, { id, msg: detail.msg, type: detail.type || "info" }]);
      setTimeout(() => {
        setToasts(curr => curr.slice(1)); // simple FIFO remove
      }, detail.duration || 3000);
    };

    window.addEventListener("humanity_toast", onToast);
    return () => window.removeEventListener("humanity_toast", onToast);
  }, []);

  return (
    <div className="toast-container" aria-live="polite">
      {toasts.map(t => (
        <div key={t.id} className={`toast toast-${t.type}`}>{t.msg}</div>
      ))}
    </div>
  );
}

// helper function to trigger
// eslint-disable-next-line react-refresh/only-export-components
export function showToast(msg, type = "info", duration = 3000) {
  window.dispatchEvent(new CustomEvent("humanity_toast", { detail: { msg, type, duration } }));
}
