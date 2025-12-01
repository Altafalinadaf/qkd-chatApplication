import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import axios from "axios";

import LoginUI from "./components/LoginUI";
import RegisterUI from "./components/RegisterUI";
import ChatManager from "./components/ChatManager";
import SettingsUI from "./components/SettingsUI";
import ProfileUI from "./components/ProfileUI";
import QuantumStatusUI from "./components/QuantumStatusUI";
import CryptoView from "./components/CryptoView";

function App() {
  const [auth, setAuth] = useState(Boolean(localStorage.getItem("token")));
  const [backendLive, setBackendLive] = useState(false);

  useEffect(() => {
    axios.get("http://localhost:4000/api/chat/chat-test")
      .then(() => setBackendLive(true))
      .catch(() => setBackendLive(false));
  }, []);

  const navigateHome = () => {
    const isAuth = Boolean(localStorage.getItem("token"));
    setAuth(isAuth);
    if (isAuth) window.location.href = "/chat";
  };

  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<LoginUI onAuth={navigateHome} />} />
        <Route path="/register" element={<RegisterUI />} />
        <Route path="/chat" element={auth && backendLive ? <ChatManager/> : <Navigate to="/" />} />

        <Route path="/profile" element={auth ? <ProfileUI/> : <Navigate to="/" />} />
        <Route path="/settings" element={auth ? <SettingsUI/> : <Navigate to="/" />} />
        <Route path="/qkd" element={auth ? <QuantumStatusUI/> : <Navigate to="/" />} />
        <Route path="/crypto" element={auth ? <CryptoView/> : <Navigate to="/" />} />

        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
