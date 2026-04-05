import { useState } from "react";
import { useLocation } from "wouter";

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "portfolio2024";

export function AdminLogin() {
  const [, navigate] = useLocation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      sessionStorage.setItem("isAdminAuthed", "true");
      navigate("/admin");
    } else {
      setError("Invalid username or password.");
    }
  };

  return (
    <div className="admin-login-wrap">
      <div className="admin-login-card">
        <div style={{ marginBottom: 28 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 16,
              background: "linear-gradient(135deg, var(--primary), var(--secondary))",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 900,
              fontSize: "1.3rem",
              color: "white",
              marginBottom: 20,
              boxShadow: "0 12px 24px rgba(139, 92, 246, 0.35)",
            }}
          >
            A
          </div>
          <h1>Admin Login</h1>
          <p>Sign in to manage your portfolio content</p>
        </div>

        {error && <div className="admin-error">{error}</div>}

        <form onSubmit={handleSubmit} style={{ display: "grid", gap: 14 }}>
          <div className="admin-field">
            <label>Username</label>
            <input
              className="admin-input"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              autoComplete="username"
              required
            />
          </div>
          <div className="admin-field">
            <label>Password</label>
            <input
              className="admin-input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              required
            />
          </div>
          <button
            type="submit"
            className="admin-save-btn"
            style={{ width: "100%", justifyContent: "center", padding: "14px 20px", marginTop: 8 }}
          >
            Sign In
          </button>
        </form>

        <p style={{ marginTop: 20, color: "var(--muted)", fontSize: "0.85rem", textAlign: "center" }}>
          Default: admin / portfolio2024
        </p>
      </div>
    </div>
  );
}
