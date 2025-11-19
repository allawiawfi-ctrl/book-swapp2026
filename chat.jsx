import { useState } from "react";
import "../styles/fonts.css";
import { motion } from "framer-motion";
import { Send } from "lucide-react";

export default function ChatPage() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Welcome to the chat 💬" },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { sender: "user", text: input }]);
    setInput("");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#C9B6D3] p-4">
      {/* Chat Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white/90 backdrop-blur-md shadow-lg rounded-2xl overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div
          className="text-center py-3 text-lg font-semibold"
          style={{
            backgroundColor: "#C9B6D3",
            color: "#e9ce75ff",
            borderBottom: "2px solid #e9ce75ff",
          }}
        >
          Chat Room
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${
                msg.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className="px-4 py-2 rounded-2xl max-w-[75%]"
                style={{
                  backgroundColor:
                    msg.sender === "user" ? "#e9ce75ff" : "#E8DFF5",
                  color: msg.sender === "user" ? "white" : "#333",
                }}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Input area */}
        <div className="border-t border-gray-200 p-3 flex items-center bg-white">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            type="text"
            placeholder="Type a message..."
            className="flex-1 p-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#C9B6D3]"
          />
          <button
            onClick={handleSend}
            className="ml-2 rounded-xl p-2 transition"
            style={{
              backgroundColor: "#e9ce75ff",
              color: "white",
            }}
          >
            <Send size={20} />
          </button>
        </div>
      </motion.div>
    </div>
  );
}

