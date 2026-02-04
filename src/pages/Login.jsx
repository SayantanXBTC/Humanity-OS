// src/pages/Login.jsx
import React, { useState } from "react";
import "./auth.css";

export default function Login({ onLogin, onNavigate }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function submit(e) {
    e.preventDefault();
    if (!email || !password) return;
    onLogin({ email });
  }

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-title">🌍 Humanity OS</div>

        <form onSubmit={submit}>
          <input
            className="auth-input"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="auth-input"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="auth-btn">Login</button>
        </form>

        <div className="auth-switch">
          Don't have an account?{" "}
          <span onClick={() => onNavigate("signup")}>Sign up</span>
        </div>

      </div>
    </div>
  );
}
