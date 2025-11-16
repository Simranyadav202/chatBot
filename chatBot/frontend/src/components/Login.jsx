import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("userData"));

    if (!storedUser) return alert("No account found! Please sign up first.");

    if (email === storedUser.email && password === storedUser.password) {
      localStorage.setItem("userEmail", email);
      localStorage.setItem("userName", storedUser.name);
      alert(`Welcome back, ${storedUser.name}!`);
      navigate("/bot");
    } else {
      alert("❌ Invalid email or password!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-400 to-purple-500 text-white">
      <form
        onSubmit={handleLogin}
        className="bg-white text-gray-800 p-8 rounded-2xl shadow-xl w-[90%] max-w-md"
      >
        <h2 className="text-2xl font-bold text-center mb-6">Login to PragnaAI</h2>

        <input
          type="email"
          className="w-full border rounded-lg p-3 mb-4 outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full border rounded-lg p-3 mb-4 outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="w-full bg-blue-500 text-white font-semibold py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Login
        </button>

        <p
          onClick={() => navigate("/signup")}
          className="text-sm text-center mt-3 text-blue-600 cursor-pointer hover:underline"
        >
          Don’t have an account? Sign up
        </p>
      </form>
    </div>
  );
}
