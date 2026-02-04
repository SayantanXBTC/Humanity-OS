import React, { useState } from "react";
import { clearAll } from "../lib/pouch.js";
import "./Settings.css";

export default function Settings({ user, setUser, onLogout }) {
  const [name, setName] = useState(user?.name || "");
  const [avatar, setAvatar] = useState(user?.avatar || "");
  const [isLoading, setIsLoading] = useState(false);

  async function saveProfile() {
    setIsLoading(true);
    const updated = { ...user, name, avatar };
    localStorage.setItem("HUMANITY_USER", JSON.stringify(updated));
    setUser(updated);
    
    // Show success feedback
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  }

  async function clearData() {
    if (confirm("Are you sure you want to clear all your mood and carbon data? This action cannot be undone.")) {
      setIsLoading(true);
      await clearAll();
      setTimeout(() => {
        setIsLoading(false);
        alert("All data has been cleared successfully.");
      }, 500);
    }
  }

  return (
    <section className="settings-wrapper">
      <div className="settings-container">
        <h1 className="settings-title">Settings</h1>
        <p className="settings-subtitle">Manage your account and preferences</p>

        <div className="settings-sections">
          {/* Profile Section */}
          <div className="settings-section">
            <h2 className="section-title">Profile Information</h2>
            <div className="form-group">
              <label className="form-label">Display Name</label>
              <input 
                className="form-input" 
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your display name"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Avatar URL</label>
              <input 
                className="form-input" 
                type="url"
                value={avatar}
                onChange={(e) => setAvatar(e.target.value)}
                placeholder="https://example.com/avatar.jpg"
              />
              {avatar && (
                <div className="avatar-preview">
                  <img src={avatar} alt="Avatar preview" className="preview-image" />
                  <span className="preview-label">Preview</span>
                </div>
              )}
            </div>

            <button 
              className={`save-btn ${isLoading ? 'loading' : ''}`} 
              onClick={saveProfile}
              disabled={isLoading}
            >
              {isLoading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>

          {/* Data Management Section */}
          <div className="settings-section">
            <h2 className="section-title">Data Management</h2>
            <p className="section-description">
              Manage your stored data and privacy settings
            </p>
            
            <button 
              className={`clear-btn ${isLoading ? 'loading' : ''}`} 
              onClick={clearData}
              disabled={isLoading}
            >
              Clear All Data
            </button>
          </div>

          {/* Account Section */}
          <div className="settings-section">
            <h2 className="section-title">Account</h2>
            <p className="section-description">
              Account management and security options
            </p>
            
            <button className="logout-btn" onClick={onLogout}>
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
