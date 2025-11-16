import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    if (!email || !name || !password)
      return alert("Please fill in all fields");

    // Save user data locally
    const newUser = { name, email, password };
    localStorage.setItem("userData", JSON.stringify(newUser));
    localStorage.setItem("chatHistory", JSON.stringify([]));

    alert("✅ Account created successfully! You can now log in.");
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-500 to-blue-400 text-white">
      <form
        onSubmit={handleSignup}
        className="bg-white text-gray-800 p-8 rounded-2xl shadow-xl w-[90%] max-w-md"
      >
        <h2 className="text-2xl font-bold text-center mb-6">Create an Account</h2>

        <input
          type="text"
          className="w-full border rounded-lg p-3 mb-4 outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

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
          placeholder="Enter a password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="w-full bg-blue-500 text-white font-semibold py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Sign Up
        </button>

        <p
          onClick={() => navigate("/")}
          className="text-sm text-center mt-3 text-blue-600 cursor-pointer hover:underline"
        >
          Already have an account? Login
        </p>
      </form>
    </div>
  );
}

export default Signup;
