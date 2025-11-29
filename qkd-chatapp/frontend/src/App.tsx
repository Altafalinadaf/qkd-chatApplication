import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";

// ---------- ✔ Login UI ----------
const LoginUI: React.FC<{ onAuth: () => void }> = ({ onAuth }) => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });

  const login = async () => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!data.token) throw new Error(data.error);
      localStorage.setItem("token", data.token);
      onAuth();
    } catch (err: any) {
      alert("Login Error ❌ " + err.message);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-gray-900 to-black text-white">
      <div className="bg-gray-800 p-6 rounded-2xl shadow-lg w-80">
        <h2 className="text-2xl font-bold text-center mb-4">Login</h2>
        <input
          placeholder="Username"
          className="w-full p-2 bg-gray-700 rounded mb-2 outline-none"
          value={form.username}
          onChange={e => setForm({ ...form, username: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 bg-gray-700 rounded mb-2 outline-none"
          value={form.password}
          onChange={e => setForm({ ...form, password: e.target.value })}
        />
        <button onClick={login} className="w-full bg-blue-600 hover:bg-blue-500 p-2 rounded mt-2 transition">
          Login
        </button>
        <p className="text-center mt-3 text-sm underline cursor-pointer text-gray-400 hover:text-white"
           onClick={() => navigate("/register")}>
          Switch to Register
        </p>
      </div>
    </div>
  );
};

// ---------- ✔ Register UI with member count ----------
const RegisterUI: React.FC = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "", avatar: "" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    fetch("/api/auth/count")
      .then(res => res.json())
      .then(data => setCount(data.count || 0))
      .catch(() => {});
  }, []);

  const register = async () => {
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.token) {
        alert("Registered Successfully ✅ Now login");
        navigate("/");
      } else {
        throw new Error(data.error);
      }
    } catch (err: any) {
      alert("Register Error ❌ " + err.message);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-gray-900 to-black text-white">
      <div className="bg-gray-800 p-6 rounded-2xl shadow-lg w-80">
        <h2 className="text-2xl font-bold text-center">Create Account</h2>
        <p className="text-center text-xs text-gray-400 mb-4">Members registered: {count} 👤</p>

        <input
          placeholder="Avatar URL (optional)"
          className="w-full p-2 bg-gray-700 rounded mb-2 outline-none text-xs"
          value={form.avatar}
          onChange={e => setForm({ ...form, avatar: e.target.value })}
        />
        {form.avatar && (
          <img src={form.avatar} className="w-16 h-16 mx-auto rounded-full border-2 border-purple-500 my-2" />
        )}

        <input
          placeholder="Username"
          className="w-full p-2 bg-gray-700 rounded mb-2 outline-none"
          value={form.username}
          onChange={e => setForm({ ...form, username: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 bg-gray-700 rounded mb-2 outline-none"
          value={form.password}
          onChange={e => setForm({ ...form, password: e.target.value })}
        />

        <button onClick={register} className="w-full bg-green-600 hover:bg-green-500 p-2 rounded mt-2 transition">
          Register
        </button>

        <p className="text-center text-xs mt-3 underline cursor-pointer text-gray-400 hover:text-white"
           onClick={() => navigate("/")}>
          ← Back to login
        </p>
      </div>
    </div>
  );
};

// ---------- ✔ Placeholder Chat UI (you will upgrade later) ----------
const ChatUI: React.FC = () => {
  return (
    <div className="grid place-items-center h-screen bg-black text-white">
      <h1 className="text-3xl font-bold">Chat UI will be added here ✅⚛️</h1>
      <p className="text-xs text-gray-400 mt-2">You are logged in & ready for secure chat</p>
    </div>
  );
};

// ---------- ✔ Main App ----------
function App() {
  const [auth, setAuth] = useState(Boolean(localStorage.getItem("token")));

  const onAuth = () => setAuth(true);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginUI onAuth={onAuth} />} />
        <Route path="/register" element={<RegisterUI />} />
        <Route
          path="/chat"
          element={auth ? <ChatUI /> : <Navigate to="/" />}
        />
        {/* Fallback route */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
