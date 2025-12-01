import React, { useState } from "react";
import api from "../api";

export const LoginUI: React.FC<{ onAuth: ()=>void }> = ({ onAuth }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = async () => {
    try{
      const res = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      onAuth();
      window.location.href="/chat";
    }catch(err:any){
      alert("Login failed ❌ " + (err.response?.data?.message || ""));
    }
  };

  return (
    <div className="h-screen bg-black flex items-center justify-center text-white">
      <div className="bg-gray-900 p-6 rounded-2xl w-96 border border-gray-700">
        <div className="text-center text-4xl mb-2">⚛️</div>
        <h2 className="text-3xl font-extrabold text-center text-emerald-500 mb-5">Welcome Back</h2>

        <input className="w-full p-2 mb-3 bg-black border border-gray-700 rounded-lg text-white"
          placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />

        <input className="w-full p-2 mb-4 bg-black border border-gray-700 rounded-lg text-white"
          placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />

        <button className="w-full bg-emerald-500 hover:bg-emerald-600 p-2 rounded-lg font-semibold"
          onClick={loginUser}>Login</button>

        <p className="text-center text-sm text-gray-400 mt-4">New here? <a href="/register" className="text-blue-400">Register</a></p>
      </div>
    </div>
  );
};

export default LoginUI;
