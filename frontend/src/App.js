import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import ThemeToggle from "./components/ThemeToggle";
import "./App.css";

function App() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "dark-mode" : ""}>
      <Router>
        <div className="app-container">
          <Sidebar />

          <div className="main-area">
            <div className="header">
              <h2>Lumibyte Chat App</h2>
              <ThemeToggle dark={dark} setDark={setDark} />
            </div>

            <Routes>
              <Route
                path="/"
                element={
                  <div className="empty-screen">
                    Select a chat from the left or create a new one.
                  </div>
                }
              />
              <Route path="/chat/:sessionId" element={<ChatWindow />} />
            </Routes>
          </div>
        </div>
      </Router>
    </div>
  );
}

export default App;
