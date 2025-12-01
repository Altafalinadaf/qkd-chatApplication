import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiLock } from "react-icons/fi";
import { io } from "socket.io-client";

interface LoginPageProps {
  onAuth: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onAuth }) => {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const socket = io("http://localhost:5000");

      socket.emit("login", { userId, password }, (res: any) => {
        if (res.success) {
          localStorage.setItem("qkd-user-id", userId);
          onAuth();
        } else {
          setError(res.error || "Invalid credentials ❌");
        }
      });

      await new Promise(r => setTimeout(r, 600));
    } catch {
      setError("Login failed, try again ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-icon">
            <FiLock />
          </div>
          <h1>QKD Secure Chat</h1>
          <p>Login to your quantum-secured messaging.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            User ID
            <input
              placeholder="Enter User ID"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>

          {error && <div className="auth-error">{error}</div>}

          <button type="submit" className="primary-btn" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="auth-footer">
          <span>Don't have an account?</span>{" "}
          <Link to="/register">Register</Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
