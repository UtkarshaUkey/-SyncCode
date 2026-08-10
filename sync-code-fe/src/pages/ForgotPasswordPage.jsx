import React, { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { Eye, EyeOff } from "lucide-react";
import AuthApi from "../services/AuthService";
import { useNavigate } from "react-router-dom";

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [showOtpInput, setShowOtpInput] = useState(false);
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const handleRequestOtp = async (e) => {
        e.preventDefault();
        if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
            toast.error("Please enter a valid email address.");
            return;
        }

        setLoading(true);
        try {
            await AuthApi.requestForgotPasswordOtp(email);
            console.log("✅ Forgot password OTP requested");
            toast.success("📧 OTP sent to your email! Please check your inbox.");
            setShowOtpInput(true);
        } catch (error) {
            console.error("❌ OTP request failed:", error);
            toast.error(error.message || "Failed to send OTP. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async (e) => {
        e.preventDefault();
        if (!otp.trim()) {
            toast.error("Please enter the OTP.");
            return;
        }
        if (newPassword.length < 6) {
            toast.error("Password must be at least 6 characters.");
            return;
        }

        setLoading(true);
        try {
            const resetPasswordDTO = {
                email: email,
                otp: otp,
                newPassword: newPassword,
            };

            await AuthApi.resetPassword(resetPasswordDTO);
            console.log("✅ Password reset successful");
            toast.success("🎉 Password reset successfully! Please log in.");
            navigate("/login");
        } catch (error) {
            console.error("❌ Password reset failed:", error);
            toast.error(
                error.message || "Invalid OTP or reset failed. Please try again.",
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-blue-600/10 blur-[140px]" />
            <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-indigo-500/10 blur-[140px]" />

            <div
                className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#050914] text-white"
            >
                {/* Background Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-indigo-500/10 to-transparent blur-3xl" />

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="relative z-10
                                bg-[#0a0f1f]/90
                                backdrop-blur-xl
                                border border-blue-500/20
                                rounded-3xl
                                p-8
                                w-[90%]
                                max-w-md
                                shadow-2xl
                                shadow-blue-900/30"
                >
                    <h1 className="text-3xl font-display font-extrabold text-center mb-6">
                        <span className="bg-gradient-to-r from-blue-500 to-indigo-400 bg-clip-text text-transparent">
                            SyncCode
                        </span>
                    </h1>
                    <h2 className="text-xl text-center font-semibold mb-6 text-slate-400">
                        {showOtpInput ? "Reset Your Password" : "Forgot Password"}
                    </h2>

                    {!showOtpInput ? (
                        <form onSubmit={handleRequestOtp} className="space-y-5">
                            <div className="text-center mb-4">
                                <p className="text-sm text-slate-400">
                                    Enter your email address and we'll send you an OTP to reset
                                    your password.
                                </p>
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-sm mb-1 text-slate-400">Email</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    className="w-full px-4
                                        py-3
                                        rounded-xl
                                        bg-[#0f1420]
                                        border
                                        border-blue-500/10
                                        text-white
                                        placeholder:text-slate-500
                                        focus:border-blue-500
                                        focus:ring-2
                                        focus:ring-blue-500/30
                                        outline-none"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading || !email.trim()}
                                className={`w-full py-2 font-display font-semibold rounded-radius-lg transition-all shadow-shadow-soft hover:shadow-shadow-strong ${!loading && email.trim()
                                    ? "bg-gradient-to-r from-blue-600 to-blue-500 hover:brightness-110 transition-all duration-300 text-white hover:scale-[1.02] shadow-lg shadow-blue-600/40"
                                    : "bg-[#1F2937] text-slate-500 cursor-not-allowed"
                                    }`}
                            >
                                {loading ? "Sending OTP..." : "Request OTP"}
                            </button>
                        </form>
                    ) : (
                        <form onSubmit={handleResetPassword} className="space-y-5">
                            <div className="text-center mb-4">
                                <p className="text-sm text-slate-400">
                                    We've sent a verification code to
                                </p>
                                <p className="text-blue-400 hover:text-blue-300 font-semibold">
                                    {email}
                                </p>
                            </div>

                            {/* OTP Input */}
                            <div>
                                <label className="block text-sm mb-1 text-slate-400">
                                    Enter OTP
                                </label>
                                <input
                                    type="text"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                    placeholder="Enter 6-digit code"
                                    maxLength={6}
                                    className="w-full px-4 py-2 rounded-radius-lg bg-[#0f1420]/70 border border-blue-500/10 text-white placeholder-slate-500 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 text-center text-2xl tracking-widest"
                                />
                            </div>

                            {/* New Password */}
                            <div className="relative">
                                <label className="block text-sm mb-1 text-slate-400">
                                    New Password
                                </label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        placeholder="Enter new password"
                                        className="w-full px-4 py-2 rounded-radius-lg bg-[#0f1420]/70 border border-blue-500/10 text-white placeholder-slate-500 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 pr-10"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-2.5 text-slate-400 hover:text-blue-400 transition-colors bg-transparent border-none p-0 outline-none focus:ring-0 focus:outline-none"
                                        style={{ background: "none" }}
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                                <p className="text-xs text-slate-400 mt-1">Minimum 6 characters</p>
                            </div>

                            <button
                                type="submit"
                                disabled={loading || !otp.trim() || newPassword.length < 6}
                                className={`w-full py-2 font-display font-semibold rounded-radius-lg transition-all shadow-shadow-soft hover:shadow-shadow-strong ${!loading && otp.trim() && newPassword.length >= 6
                                    ? "bg-gradient-to-r from-blue-600 to-blue-500 hover:brightness-110 transition-all duration-300 text-white hover:scale-[1.02] shadow-lg shadow-blue-600/40"
                                    : "bg-[#1F2937] text-slate-500 cursor-not-allowed"
                                    }`}
                            >
                                {loading ? "Resetting..." : "Reset Password"}
                            </button>

                            <button
                                type="button"
                                onClick={() => {
                                    setShowOtpInput(false);
                                    setOtp("");
                                    setNewPassword("");
                                }}
                                className="w-full py-2 text-sm text-slate-400 hover:text-blue-400 transition-colors"
                            >
                                ← Back to email input
                            </button>
                        </form>
                    )}

                    <p className="text-center text-sm text-slate-400 mt-5">
                        Remember your password?{" "}
                        <a
                            href="/login"
                            className="text-blue-400 hover:text-blue-300 hover:underline"
                        >
                            Login
                        </a>
                    </p>
                </motion.div>
            </div>
        </div>
    );
}