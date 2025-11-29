import React, { useState } from "react";
import axios from "axios";

export const LoginUI: React.FC<{ onLoginSuccess: (token:string) => void }> = ({ onLoginSuccess }) => {
  const [form, setForm] = useState({ username: "", password: "" });

  const login = async () => {
    try {
      const res = await axios.post("/api/auth/login", form);
      localStorage.setItem("token", res.data.token);
      onLoginSuccess(res.data.token);
    } catch (err:any) {
      alert(err.response?.data?.error);
    }
  };

  return (
    <div className="grid place-items-center h-screen bg-gray-950 text-white">
      <div className="bg-gray-900 p-5 rounded-2xl w-72 shadow-md">
        <h2 className="text-xl font-semibold text-center mb-3">Login</h2>
        <input
          placeholder="Username"
          className="w-full p-2 bg-gray-800 rounded mb-2 border border-gray-700"
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />
        <input
          placeholder="Password"
          type="password"
          className="w-full p-2 bg-gray-800 rounded mb-2 border border-gray-700"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <button onClick={login} className="w-full bg-blue-700 hover:bg-blue-600 p-2 rounded">Login</button>
        <p className="text-center mt-2 text-xs underline cursor-pointer text-gray-400" onClick={()=>window.location.href="/register"}>
          Create account
        </p>
      </div>
    </div>
  );
};
