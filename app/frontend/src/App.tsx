import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./components/LoginPage";
import RegisterPage from "./components/RegisterPage";
import ChatPage from "./components/ChatPage";
import "./styles.css";

function App() {
  // Always start as logged out – user must login each time
  const [authed, setAuthed] = useState(false);

  const handleLogin = () => {
    setAuthed(true);
    // If you use tokens, you can set them here:
    // localStorage.setItem("token", "dummy-token");
  };

  const handleLogout = () => {
    setAuthed(false);
    localStorage.removeItem("token");
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            authed ? (
              <Navigate to="/chat" />
            ) : (
              <LoginPage onAuth={handleLogin} />
            )
          }
        />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/chat"
          element={
            authed ? (
              <ChatPage onLogout={handleLogout} />
            ) : (
              <Navigate to="/" />
            )
          }
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
