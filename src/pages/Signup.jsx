// src/pages/Signup.jsx
import React, { useState } from "react";
import "./auth.css";

export default function Signup({ onSignup, onNavigate }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function submit(e) {
    e.preventDefault();
    if (!email || !password) return;
    onSignup({ email });
  }

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-title">✨ Create Your Account</div>

        <form onSubmit={submit}>
          <input
            className="auth-input"
            type="email"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="auth-input"
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="auth-btn">Sign up</button>
        </form>

        <div className="auth-switch">
          Already have an account?{" "}
          <span onClick={() => onNavigate("login")}>Login</span>
        </div>

      </div>
    </div>
  );
}
