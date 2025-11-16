import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ChatInput from "./ChatInput";
import TableResponse from "./TableResponse";

export default function ChatWindow() {
  const { sessionId } = useParams();
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:5000/api/session/${sessionId}`)
      .then((res) => res.json())
      .then((data) => setMessages(data));
  }, [sessionId]);

  const sendMessage = (text) => {
    fetch(`http://localhost:5000/api/chat/${sessionId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: text }),
    })
      .then((res) => res.json())
      .then((botResponse) => {
        setMessages((prev) => [
          ...prev,
          { sender: "user", text },
          botResponse,
        ]);
      });
  };

  return (
    <div className="chat-container">
      {messages.map((m, i) => (
        <div
          key={i}
          className={m.sender === "user" ? "message-user" : "message-bot"}
        >
          <div className="message-box">{m.text}</div>
          {m.table && <TableResponse data={m.table} />}
        </div>
      ))}

      <ChatInput onSend={sendMessage} />
    </div>
  );
}
