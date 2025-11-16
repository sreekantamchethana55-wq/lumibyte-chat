import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Sidebar() {
  const [sessions, setSessions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/sessions")
      .then((res) => res.json())
      .then((data) => setSessions(data));
  }, []);

  const newChat = () => {
    fetch("http://localhost:5000/api/new-chat")
      .then((res) => res.json())
      .then((data) => navigate(`/chat/${data.sessionId}`));
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="new-chat-btn" onClick={newChat}>+ New Chat</div>
      </div>

      {sessions.map((s) => (
        <div
          key={s.id}
          className="session-item"
          onClick={() => navigate(`/chat/${s.id}`)}
        >
          {s.title}
        </div>
      ))}
    </div>
  );
}
