import React, { useState } from "react";
import { motion } from "framer-motion";
import AuthApi from "../services/AuthService";
import { toast } from "react-toastify";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
const LoginPage = () => {
  const [form, setForm] = useState({ username: "", password: "" });
  const navigate = useNavigate();
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Login Form Data:", form);
    try {
      const loginDTO = { username: form.username, password: form.password };
      const response = await AuthApi.login(loginDTO);
      console.log(response.data);

      // Extract JWT token from nested response structure
      const jwtToken = response.data?.jwtToken || response.jwtToken;

      if (!jwtToken) {
        console.error("No JWT token in response:", response);
        toast.error("Login failed: No token received");
        return;
      }

      Cookies.set('jwtToken', jwtToken);
      const storedJwtToken = Cookies.get('jwtToken');

      console.log("JWT Token:", jwtToken);
      console.log("Stored JWT Token:", storedJwtToken);

      console.log("Login Success:", response);
      toast.success("🎉 Login successful!");
      navigate("/dashboard", { replace: true });
    } catch (error) {

      toast.error(error.message || "Login failed. Please try again.");
      console.error("Login Failed:", error);
    }
  };

return (
  <div className="min-h-screen bg-[#050914] text-white flex items-center justify-center relative overflow-hidden">

    {/* Background Glow */}
    <div className="absolute inset-0 -z-10 overflow-hidden">

      <div
        className="absolute -top-40 -left-40 w-[600px] h-[600px]
        bg-blue-600/20 rounded-full blur-[180px]"
      />

      <div
        className="absolute top-20 right-0 w-[700px] h-[700px]
        bg-indigo-500/20 rounded-full blur-[220px]"
      />

    </div>

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-[90%] max-w-md bg-[#0a0f1f]/90 border border-blue-500/20 rounded-3xl p-10 shadow-2xl shadow-blue-900/30 backdrop-blur-xl"
    >

      {/* Logo */}

      <h1 className="text-center text-4xl font-bold mb-2">

        <span className="bg-gradient-to-r from-blue-500 to-indigo-400 bg-clip-text text-transparent">

          SyncCode

        </span>

      </h1>

      <p className="text-center text-slate-400 mb-8">

        Login to your account

      </p>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Username */}

        <div>

          <label className="block text-slate-300 mb-2">

            Username

          </label>

          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            placeholder="Enter your username"
            required
            className="w-full bg-[#0f1420] border border-blue-500/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
          />

        </div>

        {/* Password */}

        <div>

          <label className="block text-slate-300 mb-2">

            Password

          </label>

          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Enter your password"
            required
            className="w-full bg-[#0f1420] border border-blue-500/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
          />

          <div className="text-right mt-2">

            <a
              href="/forgot-password"
              className="text-sm text-blue-400 hover:text-blue-300"
            >
              Forgot Password?
            </a>

          </div>

        </div>

        {/* Login Button */}

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold shadow-lg shadow-blue-600/40 hover:from-blue-500 hover:to-blue-400 hover:scale-105 duration-300 shadow-xl"
        >

          Login

        </button>

      </form>

      <p className="text-center text-slate-400 mt-8">

        Don't have an account?{" "}

        <a
          href="/signup"
          className="text-blue-400 hover:text-blue-300 font-medium"
        >
          Sign Up
        </a>

      </p>

    </motion.div>

  </div>
);
}
export default LoginPage;