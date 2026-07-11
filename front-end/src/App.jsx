import { io } from "socket.io-client";
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const socket = io("http://localhost:3001");

function App() {
  const [messages, setMessages] = useState([]);
  const [currentUser, setCurrentUser] = useState(
  localStorage.getItem("username") || ""
);
  const [usernameInput, setUsernameInput] = useState("");
  
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchMessages();
    socket.on("newMessage", (newMessage) => {
        setMessages((prev) => [...prev, newMessage]);
    });

    return () => {
        socket.off("newMessage");
    };
  }, []);

  const fetchMessages = async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/messages");
      setMessages(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const sendMessage = async () => {
    if (!currentUser || !message) return;

    try {
      await axios.post("http://localhost:3001/api/messages", {
        username: currentUser,
        message,
      });

      setMessage("");
      fetchMessages();
    } catch (err) {
      console.error(err);
    }
  };

  const joinChat = () => {
   if (!usernameInput.trim()) return;

   setCurrentUser(usernameInput);
   localStorage.setItem("username", usernameInput);
 };
  
  const formatTime = (timestamp) => {
  const date = new Date(timestamp);
  const now = new Date();

  const isToday =
    date.toDateString() === now.toDateString();

  const yesterday = new Date();
  yesterday.setDate(now.getDate() - 1);

  const isYesterday =
    date.toDateString() === yesterday.toDateString();

  const time = date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  if (isToday) return `Today • ${time}`;

  if (isYesterday) return `Yesterday • ${time}`;

  return date.toLocaleDateString([], {
    month: "short",
    day: "numeric",
  }) + ` • ${time}`;
};

  return (
    <div className="container">
    <h1>💬 Chat App</h1>

    {!currentUser ? (
      <div className="login-container">
        <h2>Welcome 👋</h2>

        <input
          type="text"
          placeholder="Enter your username"
          value={usernameInput}
          onChange={(e) => setUsernameInput(e.target.value)}
        />

        <button onClick={joinChat}>Join Chat</button>
      </div>
    ) : (
      <>
        <h3>Welcome, {currentUser} 👋</h3>

        <textarea
          placeholder="Type a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button onClick={sendMessage}>Send</button>

        {messages.map((msg) => (
          <div key={msg._id} className="message">
            <strong>{msg.username}</strong>
            <p>{msg.message}</p>
            <small>{formatTime(msg.createdAt)}</small>
          </div>
        ))}
      </>
    )}
  </div>
  );
}

export default App;