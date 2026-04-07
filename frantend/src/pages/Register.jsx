import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    image: null,
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    if (e.target.name === "image") {
      setForm({ ...form, image: e.target.files[0] });
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password || !form.image) {
      setError("All fields including image are required!");
      return;
    }

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("email", form.email);
    formData.append("password", form.password);
    formData.append("image", form.image);

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.message);
      } else {
        alert("Registered successfully!");
        navigate("/login");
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
          Register
        </h2>

        {error && (
          <p className="text-red-400 mb-4 text-center text-sm">
            {error}
          </p>
        )}

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          className="w-full mb-4 p-3 bg-black border border-gray-800 rounded-lg text-white focus:outline-none focus:border-[#00ffcc]"
        />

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
          className="w-full mb-4 p-3 bg-black border border-gray-800 rounded-lg text-white focus:outline-none focus:border-[#00ffcc]"
        />

        <input
          type="file"
          name="image"
          accept="image/*"
          onChange={handleChange}
          className="w-full mb-6 p-2 bg-black border border-gray-800 rounded-lg text-gray-400"
        />

        <button
          type="submit"
          className="w-full py-3 text-sm font-bold bg-[#00ffcc] text-black rounded-full hover:bg-[#00d4aa] transition-colors uppercase tracking-widest"
        >
          Register
        </button>

        <p className="mt-5 text-center text-sm text-gray-400">
          Already have an account?{" "}
          <span
            className="text-[#00ffcc] cursor-pointer hover:underline"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
};

export default Register;
