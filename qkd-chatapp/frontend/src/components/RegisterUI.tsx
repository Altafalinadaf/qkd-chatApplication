import React, { useState, useEffect } from "react";
import axios from "axios";

export const RegisterUI: React.FC = () => {
  const [form, setForm] = useState({ username: "", password: "", avatar:"" });
  const [count, setCount] = useState<number>(0);

  const register = async () => {
    try {
      await axios.post("/api/auth/register", form);
      alert("Registered successfully ✅");
      window.location.href="/";
    } catch (err:any) {
      alert(err.response?.data?.error);
    }
  };

  const loadCount = async ()=>{
    try {
      const res = await axios.get("/api/auth/count");
      setCount(res.data.count);
    } catch {}
  };

  useEffect(()=>{ loadCount(); },[]);

  return (
    <div className="grid place-items-center h-screen bg-gray-950 text-white">
      <div className="bg-gray-900 p-5 rounded-2xl w-72 shadow-md">
        <h2 className="text-xl font-semibold text-center mb-1">Register</h2>
        <p className="text-center text-xs mb-3 text-gray-300">Members registered: {count} 👤</p>

        <input
          placeholder="Profile Avatar URL"
          className="w-full p-2 bg-gray-800 rounded mb-2 border border-gray-700"
          onChange={(e) => setForm({ ...form, avatar: e.target.value })}
        />

        { form.avatar && (
          <img src={form.avatar} className="w-14 h-14 mx-auto rounded-full border mb-2"/>
        )}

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

        <button onClick={register} className="w-full bg-green-700 hover:bg-green-600 p-2 rounded">Register</button>

        <p className="text-center mt-2 text-xs underline cursor-pointer text-gray-400" onClick={()=>window.location.href="/"}>
          Back to login
        </p>
      </div>
    </div>
  );
};
