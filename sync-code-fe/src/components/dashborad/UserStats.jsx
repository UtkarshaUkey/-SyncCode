// src/components/dashboard/UserStats.jsx

import React from "react";
import { Trophy, Sword, ShieldAlert, Swords } from "lucide-react";
import { motion } from "framer-motion";

export default function UserStats({ user }) {
  // Debugging log to verify the dynamic data from backend
  console.log("Dashboard User Data:", user);

  const stats = [
    {
      label: "Global Rank",
      // value: `#${user?.userRank || "N/A"}`,
      value:  "0",
      icon: <Trophy size={20} />,
      accent: "from-yellow-400/20 to-yellow-500/5",
      ring: "group-hover:border-yellow-400/40",
      glow: "group-hover:shadow-yellow-400/10",
      iconColor: "text-yellow-400",
    },
    {
      label: "Total Battles",
      value: user?.totalBattle || 0,
      icon: <Swords size={20} />,
      accent: "from-blue-400/20 to-blue-500/5",
      ring: "group-hover:border-blue-400/40",
      glow: "group-hover:shadow-blue-400/10",
      iconColor: "text-blue-400",
    },
    {
      label: "Wins",
      value: user?.totalWin || 0,
      icon: <Sword size={20} />,
      accent: "from-emerald-400/20 to-emerald-500/5",
      ring: "group-hover:border-emerald-400/40",
      glow: "group-hover:shadow-emerald-400/10",
      iconColor: "text-emerald-400",
    },
    {
      label: "Losses",
      value: user?.totalLoss || 0,
      icon: <ShieldAlert size={20} />,
      accent: "from-red-400/20 to-red-500/5",
      ring: "group-hover:border-red-400/40",
      glow: "group-hover:shadow-red-400/10",
      iconColor: "text-red-400",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-12">
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.08 }}
          whileHover={{ y: -4 }}
          className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-6 flex flex-col items-center justify-center text-center transition-all duration-300 hover:shadow-xl ${stat.ring} ${stat.glow}`}
        >
          {/* soft gradient wash in the corner */}
          <div
            className={`absolute -top-10 -right-10 h-28 w-28 rounded-full bg-gradient-to-br ${stat.accent} blur-2xl transition-opacity duration-300 opacity-60 group-hover:opacity-100`}
          />

          <div
            className={`relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] mb-3 ${stat.iconColor}`}
          >
            {stat.icon}
          </div>

          <h3 className="relative text-2xl font-bold font-display text-white tracking-tight">
            {stat.value}
          </h3>
          <p className="relative text-slate-400 text-sm font-medium mt-1">
            {stat.label}
          </p>
        </motion.div>
      ))}
    </div>
  );
}