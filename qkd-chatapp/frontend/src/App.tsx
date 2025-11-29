import React, { useState } from "react";
import axios from "axios";
import ChatManager from "./components/ChatManager";  // ✅ Correct import

// your chat component

function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      const res = await axios.post("/api/auth/login", { username, password });

      if (!res.data.token) {
        alert("Login failed ❌");
        return;
      }

      localStorage.setItem("token", res.data.token);
      setToken(res.data.token);
      alert("Login Successful ✅");

    } catch (err: any) {
      alert("Login Error ❌ " + err.response?.data?.error);
    }
  };

  if (!token) {
    return (
      <div className="grid place-items-center h-screen bg-gray-900 text-white">
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg w-80">
          <h2 className="text-xl text-center mb-4">Login</h2>

          <input
            className="w-full mb-2 p-2 rounded bg-gray-700"
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
          />

          <input
            type="password"
            className="w-full mb-2 p-2 rounded bg-gray-700"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />

          <button onClick={login} className="w-full bg-blue-600 p-2 rounded mt-2">
            Login
          </button>

          <p
            onClick={() => alert("Register screen will be added later")}
            className="text-center text-sm mt-3 cursor-pointer text-gray-400"
          >
            Switch to Register
          </p>
        </div>
      </div>
    );
  }

  return <ChatManager />;
}

export default App;
