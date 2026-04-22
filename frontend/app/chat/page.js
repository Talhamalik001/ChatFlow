"use client";
import { useState, useEffect } from "react";
import EmojiPicker from "emoji-picker-react";

export default function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [user, setUser] = useState("fan1");
  const [file, setFile] = useState(null);
  const [showEmoji, setShowEmoji] = useState(false);

  const loadMessages = () => {
    fetch("http://localhost:3001/api/messages")
      .then((res) => res.json())
      .then((data) => setMessages(data))
      .catch(() => console.log("fetch error"));
  };

  useEffect(() => {
    loadMessages();
    const interval = setInterval(loadMessages, 2000);
    return () => clearInterval(interval);
  }, []);

  // 😊 emoji
  const onEmojiClick = (emojiData) => {
    setText((prev) => prev + emojiData.emoji);
  };

  // 🔥 FINAL SEND
  const sendMessage = async () => {
    if (!text && !file) return;

    let fileData = null;
    let fileType = null;

    if (file) {
      fileType = file.type;

      fileData = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onloadend = () => resolve(reader.result);
      });
    }

    const res = await fetch("http://localhost:3001/api/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        sender_id: user,
        receiver_id: user === "fan1" ? "creator1" : "fan1",
        message: text,
        file: fileData,
        fileType,
      }),
    });

    const data = await res.json();
    setMessages((prev) => [...prev, data[0]]);

    setText("");
    setFile(null);
  };

  return (
    <div className="container">

      {/* Sidebar */}
      <div className="sidebar">
        <h2>Chat App</h2>
        <div className="menu-item active">💬 Messages</div>
      </div>

      {/* Chat */}
      <div className="chat-area">

        {/* Switch */}
        <div className="user-switch">
          <button onClick={() => setUser("fan1")}>👤 Fan</button>
          <button onClick={() => setUser("creator1")}>⭐ Creator</button>
        </div>

        {/* Messages */}
        <div className="messages">
          {messages.map((msg, i) => {
            const isMe = msg.sender_id === user;

            return (
              <div
                key={i}
                className={isMe ? "message-row right" : "message-row left"}
              >
                <div className="message-box">

                  {/* TEXT */}
                  {msg.message && <p>{msg.message}</p>}

                  {/* IMAGE */}
                  {msg.file && msg.fileType?.startsWith("image") && (
                    <img
                      src={msg.file}
                      alt="img"
                      style={{ width: "200px", borderRadius: "10px" }}
                    />
                  )}

                  {/* VIDEO */}
                  {msg.file && msg.fileType?.startsWith("video") && (
                    <video controls width="250">
                      <source src={msg.file} type={msg.fileType || "video/mp4"} />
                    </video>
                  )}

                  {/* FILE */}
                  {msg.file &&
                    !msg.fileType?.startsWith("image") &&
                    !msg.fileType?.startsWith("video") && (
                      <a href={msg.file} download>
                        📄 Download File
                      </a>
                  )}

                </div>
              </div>
            );
          })}
        </div>

        {/* Input */}
        <div className="input-area">
          <button onClick={() => setShowEmoji(!showEmoji)}>😊</button>

          <label className="file-btn">
            📎
            <input
              type="file"
              hidden
              onChange={(e) => setFile(e.target.files[0])}
            />
          </label>

          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type message..."
            onKeyDown={(e) => {
              if (e.key === "Enter") sendMessage();
            }}
          />

          <button onClick={sendMessage}>Send</button>
        </div>

        {/* Emoji Picker */}
        {showEmoji && (
          <div style={{ position: "absolute", bottom: "70px" }}>
            <EmojiPicker onEmojiClick={onEmojiClick} />
          </div>
        )}

      </div>
    </div>
  );
}


