import React, { useState } from "react";
import api from "../api";

export const RegisterUI: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const registerUser = async () => {
    try {
      await api.post("/auth/register", { name, email, password });
      alert("Registration Successful ✅🚀");
      window.location.href = "/";
    } catch (err:any) {
      alert("Registration failed ❌ " + (err.response?.data?.message || ""));
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-black">
      <div className="bg-gray-900 p-6 rounded-2xl shadow-xl w-96 border border-gray-700">
        <h2 className="text-2xl font-bold text-center text-emerald-500 mb-4">Create Account</h2>

        <input className="w-full p-2 mb-3 rounded-lg bg-black border border-gray-700 text-white"
          placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} />

        <input className="w-full p-2 mb-3 rounded-lg bg-black border border-gray-700 text-white"
          placeholder="Email Address" value={email} onChange={e => setEmail(e.target.value)} />

        <input className="w-full p-2 mb-4 rounded-lg bg-black border border-gray-700 text-white"
          placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />

        <button className="w-full bg-emerald-500 hover:bg-emerald-600 p-2 rounded-lg font-semibold"
          onClick={registerUser}>Register</button>

        <p className="text-center text-sm text-gray-400 mt-3">Already have an account? <a href="/" className="text-blue-400">Login</a></p>
      </div>
    </div>
  );
};

export default RegisterUI;
