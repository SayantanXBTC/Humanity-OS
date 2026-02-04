// src/components/Navigation.jsx
import React from "react";
import "./Navigation.css";

export default function Navigation({ onNavigate, onLogout, user }) {
  return (
    <nav className="nav">

      {/* LEFT */}
      <div className="nav-left">
        <div className="logo" onClick={() => onNavigate("home")}>
          Humanity OS
        </div>
      </div>

      {/* CENTER */}
      <div className="nav-center">
        <button className="nav-btn" onClick={() => onNavigate("carbon")}>Carbon</button>
        <button className="nav-btn" onClick={() => onNavigate("mood")}>Mood</button>
        <button className="nav-btn" onClick={() => onNavigate("dashboard")}>Dashboard</button>
        <button className="nav-btn" onClick={() => onNavigate("settings")}>⚙️</button>
      </div>

      {/* RIGHT */}
      <div className="nav-right">
        {user?.avatar && (
          <img src={user.avatar} alt="avatar" className="nav-avatar" />
        )}

        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </div>

    </nav>
  );
}
