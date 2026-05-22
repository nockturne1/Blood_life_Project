import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthProvider";
import toast from "react-hot-toast";

export default function Register() {
  const { createUser, googleLogin } = useContext(AuthContext);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // 🔐 REGISTER
  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await createUser(email, password, name);
      toast.success("Account created successfully ✅");
      navigate("/");
    } catch (error) {
      toast.error(error.message);
    }
  };

  // 🔵 GOOGLE REGISTER
  const handleGoogleRegister = async () => {
    try {
      await googleLogin();
      toast.success("Google signup successful ✅");
      navigate("/");
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow">

        <h2 className="text-2xl font-semibold text-center mb-2">
          Create an account
        </h2>

        <p className="text-center text-sm mb-6">
          Already have account?{" "}
          <Link to="/login" className="text-red-600 font-medium">
            Login
          </Link>
        </p>

        {/* 🔴 Google */}
        <button
          onClick={handleGoogleRegister}
          className="w-full border py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-100 cursor-pointer"
        >
          <span className="font-bold">G</span>
          Continue with Google
        </button>

        {/* Divider */}
        <div className="flex items-center my-5">
          <div className="flex-1 h-px bg-gray-300"></div>
          <span className="px-3 text-sm">OR</span>
          <div className="flex-1 h-px bg-gray-300"></div>
        </div>

        {/* Form */}
        <form onSubmit={handleRegister} className="space-y-4">

          <div>
            <label className="text-sm">Username</label>
            <input
              type="text"
              placeholder="Your name"
              className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-red-500"
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="text-sm">Email address</label>
            <input
              type="email"
              placeholder="example@gmail.com"
              className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-red-500"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="text-sm">Password</label>
            <input
              type="password"
              placeholder="********"
              className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-red-500"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 cursor-pointer"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
}