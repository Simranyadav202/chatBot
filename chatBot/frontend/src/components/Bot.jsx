import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, LogOut, User, Send, MessageSquarePlus } from "lucide-react";

export default function Bot() {
  const [theme, setTheme] = useState("light");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [showWelcome, setShowWelcome] = useState(true);
  const [loading, setLoading] = useState(false);
  const [sessions, setSessions] = useState([]);
  const [currentSession, setCurrentSession] = useState(null);

  // Load user info and chat sessions
  useEffect(() => {
    const storedName = localStorage.getItem("userName");
    const storedEmail = localStorage.getItem("userEmail");

    if (!storedName || !storedEmail) {
      window.location.href = "/";
      return;
    }

    setUserName(storedName);
    setUserEmail(storedEmail);

    const storedSessions = JSON.parse(localStorage.getItem(`sessions_${storedEmail}`)) || [];
    setSessions(storedSessions);

    if (storedSessions.length > 0) {
      const lastSession = storedSessions[storedSessions.length - 1];
      setMessages(lastSession.messages);
      setCurrentSession(lastSession.id);
    }

    setTimeout(() => setShowWelcome(false), 2000);
  }, []);

  // Save sessions to localStorage when messages or sessions change
  useEffect(() => {
    if (userEmail && currentSession !== null) {
      const updatedSessions = sessions.map((s) =>
        s.id === currentSession ? { ...s, messages } : s
      );
      setSessions(updatedSessions);
      localStorage.setItem(`sessions_${userEmail}`, JSON.stringify(updatedSessions));
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const newMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, newMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:4002/bot/v1/message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessages((prev) => [
          ...prev,
          { sender: "bot", text: data.botMessage },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          { sender: "bot", text: "⚠️ Something went wrong. Try again!" },
        ]);
      }
    } catch (error) {
      console.error("Error:", error);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "❌ Unable to reach the server." },
      ]);
    }

    setLoading(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");
    window.location.href = "/";
  };

  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));

  // Start a new chat session
  const startNewChat = () => {
    const newSession = {
      id: Date.now(),
      title: `Chat #${sessions.length + 1}`,
      messages: [],
    };
    const updatedSessions = [...sessions, newSession];
    setSessions(updatedSessions);
    setMessages([]);
    setCurrentSession(newSession.id);
    localStorage.setItem(`sessions_${userEmail}`, JSON.stringify(updatedSessions));
  };

  // Load an old chat
  const loadSession = (id) => {
    const session = sessions.find((s) => s.id === id);
    if (session) {
      setMessages(session.messages);
      setCurrentSession(session.id);
    }
  };

  return (
    <div
      className={`min-h-screen flex transition-all duration-500 ${
        theme === "dark" ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
      }`}
    >
      {/* Sidebar */}
      <motion.div
        initial={{ x: -200, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`w-64 flex-shrink-0 border-r ${
          theme === "dark" ? "border-gray-800 bg-gray-950" : "border-gray-200 bg-gray-50"
        } flex flex-col`}
      >
        <div className="p-4 border-b flex justify-between items-center">
          <h2 className="font-semibold text-lg">Chats</h2>
          <button
            onClick={startNewChat}
            className="p-1 rounded-full hover:bg-blue-500 hover:text-white transition"
            title="New Chat"
          >
            <MessageSquarePlus size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {sessions.length === 0 ? (
            <p className="text-gray-500 text-center mt-6">No chats yet</p>
          ) : (
            sessions.map((session) => (
              <div
                key={session.id}
                onClick={() => loadSession(session.id)}
                className={`p-3 cursor-pointer transition-all ${
                  currentSession === session.id
                    ? theme === "dark"
                      ? "bg-gray-800 text-blue-400"
                      : "bg-blue-100 text-blue-600"
                    : theme === "dark"
                    ? "hover:bg-gray-800"
                    : "hover:bg-gray-200"
                }`}
              >
                {session.title}
              </div>
            ))
          )}
        </div>
      </motion.div>

      {/* Main Chat Area */}
      <div className="flex flex-col flex-1 items-center justify-between">
        {/* Header */}
        <div className="w-full flex justify-between items-center px-6 py-4 shadow-md bg-opacity-70 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <User size={24} />
            <h2 className="font-semibold text-lg capitalize">{userName}</h2>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:scale-110 transition"
            >
              {theme === "dark" ? <Sun size={22} /> : <Moon size={22} />}
            </button>
            <button
              onClick={handleLogout}
              className="p-2 rounded-full hover:text-red-500 transition"
            >
              <LogOut size={22} />
            </button>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 w-full max-w-3xl px-4 py-6 overflow-y-auto space-y-4">
          <AnimatePresence>
            {showWelcome && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }}
                className="text-center text-xl font-medium text-blue-500 mt-10"
              >
                👋 Hi <span className="capitalize">{userName}</span>, I’m{" "}
                <span className="font-bold text-purple-500">PragnaAI</span>!
              </motion.div>
            )}
          </AnimatePresence>

          {messages.map((msg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex ${
                msg.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`px-4 py-2 rounded-2xl max-w-[75%] shadow-md ${
                  msg.sender === "user"
                    ? theme === "dark"
                      ? "bg-blue-600 text-white"
                      : "bg-blue-500 text-white"
                    : theme === "dark"
                    ? "bg-gray-700 text-gray-100"
                    : "bg-white text-gray-800"
                }`}
              >
                {msg.text}
              </div>
            </motion.div>
          ))}

          {loading && (
            <div className="text-gray-400 text-sm italic">PragnaAI is typing...</div>
          )}
        </div>

        {/* Input */}
        <div className="w-full max-w-3xl flex items-center gap-2 px-4 py-4 border-t">
          <input
            type="text"
            className={`flex-1 px-4 py-2 rounded-full outline-none transition ${
              theme === "dark"
                ? "bg-gray-800 text-white"
                : "bg-gray-200 text-gray-900"
            }`}
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button
            onClick={handleSend}
            className="p-3 rounded-full bg-blue-500 hover:bg-blue-600 text-white transition"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
