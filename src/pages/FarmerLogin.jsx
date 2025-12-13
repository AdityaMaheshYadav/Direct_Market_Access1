import React, { useState } from "react";

export default function FarmerLogin({ goHome, onLoginSuccess, language, t }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const doLogin = async () => {
    setMsg("");
    setLoading(true);

    try {
      // ✅ FIXED API ENDPOINT (matches your backend + api.js)
      const res = await fetch("http://localhost:8080/api/farmer/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      // backend returns { success: true/false, farmerId }
      if (!data.success) {
        setMsg(t.invalidCredentials || "Invalid email or password");
        setLoading(false);
        return;
      }

      // success → send farmerId to App.jsx
      onLoginSuccess(data.farmerId);

    } catch (err) {
      console.error("Login error:", err);
      setMsg(t.errorTryAgain || "Error! Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page-container">

      <button className="back-btn" onClick={goHome}>
        ← {t.back}
      </button>

      <div className="auth-card">
        <div className="auth-icon">👨‍🌾</div>

        <h2 className="auth-title">{t.farmerLoginTitle || "Farmer Login"}</h2>

        <input
          className="auth-input"
          placeholder={t.email || "Email"}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="auth-input"
          type="password"
          placeholder={t.password || "Password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {msg && <p className="auth-error">{msg}</p>}

        <button className="auth-btn" onClick={doLogin} disabled={loading}>
          {loading ? (t.loggingIn || "Logging in...") : (t.login || "Login")}
        </button>
      </div>
    </div>
  );
}
