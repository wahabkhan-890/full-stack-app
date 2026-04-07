import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError("Both fields are required!");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.message);
      } else {
        localStorage.setItem("token", data.token);
        navigate("/dashboard");
      }
    } catch (err) {
      setError("Server error!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#000000] text-white p-6">
      
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-[#1a1a1a] p-8 rounded-2xl shadow-2xl"
      >
        <h2 className="text-2xl font-bold mb-6 text-center tracking-wide">
          Login
        </h2>

        {error && (
          <p className="text-red-400 mb-4 text-center text-sm">
            {error}
          </p>
        )}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full mb-4 p-3 bg-black border border-gray-800 rounded-lg text-white focus:outline-none focus:border-[#00ffcc]"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full mb-6 p-3 bg-black border border-gray-800 rounded-lg text-white focus:outline-none focus:border-[#00ffcc]"
        />

        <button
          type="submit"
          className="w-full py-3 text-sm font-bold bg-[#00ffcc] text-black rounded-full hover:bg-[#00d4aa] transition-colors uppercase tracking-widest"
        >
          Login
        </button>

        <p className="mt-5 text-center text-sm text-gray-400">
          Don't have account?{" "}
          <span
            className="text-[#00ffcc] cursor-pointer hover:underline"
            onClick={() => navigate("/")}
          >
            Register
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;
