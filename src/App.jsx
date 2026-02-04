// src/App.jsx
import React, { useState, useEffect } from "react";
import Navigation from "./components/Navigation.jsx";
import Home from "./pages/Home.jsx";
import Carbon from "./pages/Carbon.jsx";
import Mood from "./pages/Mood.jsx";
import Dashboard from "./components/Dashboard.jsx";
import Settings from "./pages/Settings.jsx";

import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";

import AIAssistant from "./components/AIAssistant.jsx";

export default function App() {
  const [route, setRoute] = useState("login");
  const [user, setUser] = useState(null);

  // -----------------------------------------------------
  // AUTO LOGIN IF USER EXISTS
  // -----------------------------------------------------
  useEffect(() => {
    const saved = localStorage.getItem("HUMANITY_USER");
    if (!saved) return;

    try {
      const parsed = JSON.parse(saved);

      // Delay state set to avoid cascading render error
      setTimeout(() => {
        setUser(parsed);
        setRoute("home");
      }, 0);
    } catch (e) {
      console.error("User parse failed:", e);
    }
  }, []);

  // -----------------------------------------------------
  // LOGIN
  // -----------------------------------------------------
  function handleLogin(u) {
    localStorage.setItem("HUMANITY_USER", JSON.stringify(u));
    setUser(u);
    setRoute("home");
  }

  // -----------------------------------------------------
  // LOGOUT
  // -----------------------------------------------------
  function handleLogout() {
    localStorage.removeItem("HUMANITY_USER");
    setUser(null);
    setRoute("login");
  }

  // -----------------------------------------------------
  // IF NOT LOGGED IN 
  // -----------------------------------------------------
  if (!user) {
    return (
      <div className="auth-container">
        {route === "signup" ? (
          <Signup onSignup={handleLogin} onNavigate={setRoute} />
        ) : (
          <Login onLogin={handleLogin} onNavigate={setRoute} />
        )}
      </div>
    );
  }

  // -----------------------------------------------------
  // LOGGED-IN UI
  // -----------------------------------------------------
  return (
    <div className="app-container">
      <Navigation
        onNavigate={setRoute}
        onLogout={handleLogout}
        user={user}
      />

      <main style={{ width: "100%", padding: 0, margin: 0 }}>
        {route === "home" && <Home onNavigate={setRoute} />}
        {route === "carbon" && <Carbon />}
        {route === "mood" && <Mood />}
        {route === "dashboard" && <Dashboard />}
        {route === "settings" && <Settings user={user} setUser={setUser} />}
      </main>

      {/* Floating AI Assistant */}
      <AIAssistant user={user} />
    </div>
  );
}
