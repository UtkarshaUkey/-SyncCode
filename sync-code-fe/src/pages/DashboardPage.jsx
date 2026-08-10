
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import UserStats from "../components/dashborad/UserStats";
import ActionButtons from "../components/dashborad/ActionButton";
import CreateRoomModal from "../components/room/CreateRoomModal";
import JoinRoomModal from "../components/room/JoinRoomModal";
import RoomApi from "../services/RoomService";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import Footer from "../components/dashborad/Footer";
import UserProfileApi from "../services/UserProfileService";
import Cookies from "js-cookie";

export default function DashboardPage() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [userProfile, setUserProfile] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;
    const fetchUserProfile = async () => {
      try {
        const response = await UserProfileApi.getUserProfile();
        if (mounted) {
          setUserProfile(response.data);
        }
      } catch (error) {
        console.error("❌ Error fetching user profile:", error);
      }
    };

    fetchUserProfile();
    return () => { mounted = false; };
  }, []);

  const handleCreateRoom = async (roomData) => {
    try {
      const response = await RoomApi.createRoom(roomData);
      if (response.data.questionType === "MCQ Question") {
        navigate("/mcq-waiting-room/" + response.data.roomCode);
      } else {
        navigate("/coding-waiting-room/" + response.data.roomCode);
      }
      toast.success("🎉 Room created successfully!");
    } catch (error) {
      const message = error?.response?.data?.message || "Something went wrong while creating the room.";
      toast.error(`⚠️ ${message}`);
    }
  };

  const handleJoinRoom = async (roomId) => {
    try {
      const response = await RoomApi.joinRoom(roomId);
      if (response.questionType === "MCQ Question") {
        navigate("/mcq-waiting-room/" + roomId);
      } else {
        navigate("/coding-waiting-room/" + roomId);
      }
    } catch (error) {
      console.error("❌ Error joining room:", error);
      toast.error("Failed to join room.");
    }
  };

const handleLogout = () => {
  Cookies.remove("jwtToken");
  localStorage.removeItem("user");
  setUserProfile(null);
  navigate("/login", { replace: true });
  toast.success("✅ Logged out successfully.");
};

  //Gate the dashboard behind a logged-in profile
  if (!userProfile) {
    return (
      <div className="min-h-screen bg-[#050914] text-white flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[180px]" />
          <div className="absolute top-20 right-0 w-[700px] h-[700px] bg-indigo-500/20 rounded-full blur-[220px]" />
        </div>
        <p className="text-blue-400 font-semibold animate-pulse tracking-wide">
          Loading Arena...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050914] text-white relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[180px]" />
        <div className="absolute top-20 right-0 w-[700px] h-[700px] bg-indigo-500/20 rounded-full blur-[220px]" />
      </div>

      <Navbar user={userProfile} onLogout={handleLogout} />

      <main className="px-6 md:px-16 py-12 relative z-10">
       <motion.div
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  className="relative mb-10 mx-auto max-w-xl"
>
  {/* ambient glow behind the card */}
  <div className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 blur-3xl rounded-full" />

  <div className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl px-8 py-8 text-center shadow-lg shadow-black/30">
    <h2 className="text-3xl font-display font-bold text-white">
      Welcome back,{" "}
      <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
        {userProfile?.name}
      </span>{" "}
      <motion.span
        className="inline-block"
        animate={{ rotate: [0, 20, -10, 20, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 2 }}
      >
        👋
      </motion.span>
    </h2>

    <p className="text-slate-400 mt-2">
      Ready to battle, learn, and climb the leaderboard?
    </p>

    <button
      onClick={() => navigate("/leaderboard")}
      className="mt-5 inline-flex items-center gap-2 rounded-lg border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-300 hover:bg-blue-500/20 hover:text-blue-200 transition-all"
    >
      🏆 View Global Leaderboard
    </button>
  </div>
</motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-[#0a0f1f]/90 border border-blue-500/20 rounded-3xl p-8 md:p-10 shadow-2xl shadow-blue-900/30 backdrop-blur-xl mb-10"
        >
          <UserStats user={userProfile} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <ActionButtons
            onCreate={() => setShowCreateModal(true)}
            onJoin={() => setShowJoinModal(true)}
            onPractice={() => navigate("/practice")}
          />
        </motion.div>

        <CreateRoomModal
          isOpen={showCreateModal}
          onClose={() => setShowCreateModal(false)}
          onCreate={handleCreateRoom}
        />

        <JoinRoomModal
          isOpen={showJoinModal}
          onClose={() => setShowJoinModal(false)}
          onJoin={handleJoinRoom}
        />
      </main>
      <Footer/>
    </div>

  );
}