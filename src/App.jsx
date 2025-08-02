import { useState } from "react";
import axios from "axios";
import "./index.css";
import "./../public/alogo.png";
import { getGeminiResponse } from "./gemini";
import "./../public/bg.jpg";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { sender: "You", text: input }];
    setMessages(newMessages);
    setInput("");

    const geminiReply = await getGeminiResponse(input);
    setMessages((prev) => [...prev, { sender: "ASK.me", text: geminiReply }]);
  };

  return (
    <div
      className="w-screen h-screen flex items-center justify-center absolute inset-0 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/bg.jpg')" }}
    >
      <div className="w-[30%] max-w-2xl bg-white/10 backdrop-blur-xl border border-white/30 shadow-[0_8px_32px_0_rgba(255,255,255,0.2)] rounded-2xl p-6">
        <h1 className="text-4xl avengers-font text-white flex justify-center items-center gap-3 mb-6">
          <img src="/alogo.png" alt="bot" className="w-20 h-20 filter invert" />
          sk.me
        </h1>

        <div className="h-[400px] overflow-y-auto rounded-lg p-4 mb-6 space-y-4 bg-white/5 backdrop-blur-sm border border-white/20">
          {messages.map((msg, idx) => (
            <div key={idx}>
              <p className=" text-bold text-white font-bold italic">
                {msg.sender}:
              </p>
              <p className="ml-4 text-white whitespace-pre-wrap leading-relaxed ">
                {msg.text}
              </p>
            </div>
          ))}
        </div>

        <div className="flex">
          <input
            type="text"
            placeholder="Ask me anything..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            className="flex-1 p-3 bg-white/10 text-white placeholder-white backdrop-blur-sm border border-white/30 rounded-l-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            onClick={sendMessage}
            className="bg-indigo-600 text-white px-6 rounded-r-md hover:bg-indigo-700 transition"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
