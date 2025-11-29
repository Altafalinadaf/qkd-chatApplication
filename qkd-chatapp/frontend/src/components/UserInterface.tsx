import React, { useState } from "react";
import axios from "axios";

type Props = {
  onLoggedIn: (token: string, userId: number) => void;
};

export const UserInterface: React.FC<Props> = ({ onLoggedIn }) => {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  async function submit() {
    const url =
      mode === "login" ? "/api/auth/login" : "/api/auth/register";
    const res = await axios.post(url, { username, password });
    const token = res.data.token ?? res.data?.token ?? res.data?.token;
    const userId = res.data.user?.id ?? 0;
    onLoggedIn(token || res.data.token, userId);
  }

  return (
    <div>
      <h2>{mode === "login" ? "Login" : "Register"}</h2>
      <input
        placeholder="Username"
        value={username}
        onChange={e => setUsername(e.target.value)}
      />
      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <button onClick={submit}>{mode}</button>
      <button
        onClick={() =>
          setMode(mode === "login" ? "register" : "login")
        }
      >
        Switch to {mode === "login" ? "register" : "login"}
      </button>
    </div>
  );
};
