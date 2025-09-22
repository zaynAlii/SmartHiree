"use client"

import React, { useState, useEffect } from "react";
import { createWebSocket } from "../utils/websocket";

interface ChatWindowProps {
  senderUsername: string;
  receiverUsername: string;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ senderUsername, receiverUsername }) => {
  const [ws, setWs] = useState<WebSocket | null>(null);
  const [messages, setMessages] = useState<{ sender: string; text: string }[]>([]);
  const [newMessage, setNewMessage] = useState("");

  useEffect(() => {
    // Create a WebSocket for the sender
    const socket = createWebSocket();
    setWs(socket);

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setMessages((prev) => [...prev, { sender: data.from, text: data.message }]);
    };

    return () => {
      socket.close();
    };
  }, [senderUsername]);

  const sendMessage = () => {
    if (ws && newMessage.trim() !== "") {
      const messagePayload = {
        to: receiverUsername,
        message: newMessage,
      };
      ws.send(JSON.stringify(messagePayload));
      setMessages((prev) => [...prev, { sender: senderUsername, text: newMessage }]);
      setNewMessage("");
    }
  };

  return (
    <div>
      <h2>Chat with {receiverUsername}</h2>
      <div>
        {messages.map((msg, index) => (
          <p key={index}>
            <strong>{msg.sender}:</strong> {msg.text}
          </p>
        ))}
      </div>
      <input
        type="text"
        placeholder="Type a message"
        value={newMessage}
        onChange={(e) => setNewMessage(e.target.value)}
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
};

export default ChatWindow;
