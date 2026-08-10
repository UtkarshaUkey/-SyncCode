import React, { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { Eye, EyeOff } from "lucide-react";
import AuthApi from "../services/AuthService";
import { useNavigate } from "react-router-dom";

export default function SignupPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [otp, setOtp] = useState("");
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required.";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
      newErrors.email = "Enter a valid email.";
    if (form.password.length < 6)
      newErrors.password = "Password must be at least 6 characters.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    validateForm();
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleRequestOtp = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      await AuthApi.requestSignupOtp(form.email);
      console.log("✅ OTP requested successfully");
      toast.success("📧 OTP sent to your email! Please check your inbox.");
      setShowOtpInput(true);
    } catch (error) {
      console.error("❌ OTP request failed:", error);
      toast.error(error.message || "Failed to send OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!otp.trim()) {
      toast.error("Please enter the OTP.");
      return;
    }

    setLoading(true);
    try {
      const signupVerifyRequest = {
        email: form.email,
        otp: otp,
        signupRequest: {
          email: form.email,
          password: form.password,
          name: form.name,
          role: "PLAYER",
        },
      };

      const response = await AuthApi.verifySignupOtp(signupVerifyRequest);
      console.log("✅ Signup successful:", response);
      toast.success("🎉 Account created successfully! Please log in.");
      navigate("/login");
    } catch (error) {
      console.error("❌ Signup verification failed:", error);
      toast.error(error.message || "Invalid OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const isFormValid =
    Object.keys(form).every((f) => form[f].trim() !== "") &&
    Object.keys(errors).every((key) => !errors[key]);

    
  return (
  <div className="min-h-screen bg-[#050914] flex items-center justify-center relative overflow-hidden">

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
      className="relative z-10 w-[90%] max-w-md bg-[#0a0f1f]/90 border border-blue-500/20 rounded-3xl p-6 shadow-2xl shadow-blue-900/30 backdrop-blur-xl"
    >

      <h1 className="text-3xl font-bold text-center mb-2">
        <span className="bg-gradient-to-r from-blue-500 to-indigo-400 bg-clip-text text-transparent">
          SyncCode
        </span>
      </h1>

      <h2 className="text-lg text-center font-semibold text-white mb-6">
        {showOtpInput ? "Verify Your Email" : "Create your Account"}
      </h2>

      {!showOtpInput ? (

        <form onSubmit={handleRequestOtp} className="space-y-5">

          {/* Name */}
          <div>

            <label className="block text-sm text-slate-300 mb-2">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="John Doe"
              className={`w-full bg-[#0f1420] border rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none transition-all ${
                errors.name
                  ? "border-red-500"
                  : "border-blue-500/10"
              }`}
            />

            {errors.name && (
              <p className="text-red-400 text-sm mt-1">
                {errors.name}
              </p>
            )}

          </div>

          {/* Email */}
          <div>

            <label className="block text-sm text-slate-300 mb-2">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className={`w-full bg-[#0f1420] border rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none transition-all ${
                errors.email
                  ? "border-red-500"
                  : "border-blue-500/10"
              }`}
            />

            {errors.email && (
              <p className="text-red-400 text-sm mt-1">
                {errors.email}
              </p>
            )}

          </div>

          {/* Password */}
          <div>

            <label className="block text-sm text-slate-300 mb-2">
              Password
            </label>

            <div className="relative">

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="********"
                className={`w-full bg-[#0f1420] border rounded-xl px-4 py-3 pr-12 text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none transition-all ${
                  errors.password
                    ? "border-red-500"
                    : "border-blue-500/10"
                }`}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-slate-400 hover:text-blue-400 transition"
              >
                {showPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </button>

            </div>

            {errors.password && (
              <p className="text-red-400 text-sm mt-1">
                {errors.password}
              </p>
            )}

          </div>

          <button
            type="submit"
            disabled={!isFormValid || loading}
            className={`w-full py-3 rounded-xl font-semibold transition-all shadow-xl ${
              isFormValid && !loading
                ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-600/40 hover:from-blue-500 hover:to-blue-400 hover:scale-105"
                : "bg-[#1F2937] text-[#6B7280] cursor-not-allowed"
            }`}
          >
            {loading ? "Sending OTP..." : "Request OTP"}
          </button>

        </form>

      ) : (

        <form onSubmit={handleVerifyOtp} className="space-y-6">

          <div className="text-center">

            <p className="text-slate-400">
              We've sent a verification code to
            </p>

            <p className="text-blue-400 font-semibold mt-2">
              {form.email}
            </p>

          </div>

          <div>

            <label className="block text-sm text-slate-300 mb-2">
              Enter OTP
            </label>

            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter 6-digit OTP"
              maxLength={6}
              className="w-full bg-[#0f1420] border border-blue-500/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none text-center text-2xl tracking-widest"
            />

          </div>

          <button
            type="submit"
            disabled={loading || !otp.trim()}
            className={`w-full py-3 rounded-xl font-semibold transition-all shadow-xl ${
              !loading && otp.trim()
                ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-600/40 hover:from-blue-500 hover:to-blue-400 hover:scale-105"
                : "bg-[#1F2937] text-[#6B7280] cursor-not-allowed"
            }`}
          >
            {loading ? "Verifying..." : "Verify & Create Account"}
          </button>

          <button
            type="button"
            onClick={() => {
              setShowOtpInput(false);
              setOtp("");
            }}
            className="w-full text-slate-400 hover:text-blue-400 transition"
          >
            ← Back to Signup
          </button>

        </form>

      )}

      <p className="text-center text-slate-400 mt-6">

        Already have an account?{" "}

        <a
          href="/login"
          className="text-blue-400 hover:text-blue-300 font-medium transition"
        >
          Login
        </a>

      </p>

    </motion.div>

  </div>
);
}