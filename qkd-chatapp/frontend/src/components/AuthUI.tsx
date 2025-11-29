import React, { useState } from "react";
import { axios } from "axios";

export const AuthUI: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ username: "", password: "" });
  const [avatar, setAvatar] = useState("");

  const submit = async () => {
    const url = isLogin ? "/api/auth/login" : "/api/auth/register";
    const res = await axios.post(url, form);
    alert(isLogin ? "Login Successful ✅" : "Registered ✅");
    console.log("Token:", res.data.token);
  };

  return (
    <div className="grid place-items-center h-screen bg-gray-900 text-white">
      <div className="bg-gray-800 p-6 rounded-2xl shadow-lg w-80">
        <h2 className="text-xl text-center mb-4">
          {isLogin ? "Login" : "Register"}
        </h2>

        {!isLogin && (
          <input
            className="w-full mb-2 p-2 rounded bg-gray-700"
            placeholder="Avatar URL"
            value={avatar}
            onChange={e => setAvatar(e.target.value)}
          />
        )}

        <input
          className="w-full mb-2 p-2 rounded bg-gray-700"
          placeholder="Username"
          value={form.username}
          onChange={e => setForm({ ...form, username: e.target.value })}
        />

        <input
          type="password"
          className="w-full mb-2 p-2 rounded bg-gray-700"
          placeholder="Password"
          value={form.password}
          onChange={e => setForm({ ...form, password: e.target.value })}
        />

        <button
          onClick={submit}
          className="w-full bg-blue-600 p-2 rounded mt-2"
        >
          {isLogin ? "Login" : "Register"}
        </button>

        <p
          onClick={() => setIsLogin(!isLogin)}
          className="text-center text-sm mt-3 cursor-pointer text-gray-400"
        >
          Switch to {isLogin ? "Register" : "Login"}
        </p>
      </div>
    </div>
  );
};
