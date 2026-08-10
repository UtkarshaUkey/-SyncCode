import React, { useState, useRef, useEffect } from "react";
import {
  Code2,
  Search,
  Bell,
  ChevronDown,
  LogOut,
  Settings,
  Trophy,
  Menu,
  X,
  Sparkles,
  Flame,
  User,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { CircleUser } from "lucide-react";

const NAV_LINKS = [
  { label: "Roadmaps" },
  { label: "Discuss" },
  { label: "Leaderboard" },
];

/**
 * NavLink — text with a gradient underline that grows in from the center on hover.
 */
function NavLink({ label, hasChildren, badge }) {
  return (
    <a
      href="#"
      className="group relative flex items-center gap-1 py-2 text-[13.5px] font-medium text-slate-300 transition-colors hover:text-white"
    >
      <span>{label}</span>
      {hasChildren && (
        <ChevronDown
          size={14}
          className="mt-px text-slate-500 transition-colors group-hover:text-slate-300"
        />
      )}
      {badge && (
        <span className="relative ml-1 flex items-center">
          <span className="rounded-full border border-violet-400/30 bg-gradient-to-r from-violet-500/20 to-blue-500/20 px-1.5 py-[1px] text-[10px] font-semibold tracking-wide text-violet-300">
            {badge}
          </span>
          <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-violet-400">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
          </span>
        </span>
      )}
      {/* signature: underline draws from the center, not the left */}
      <span className="pointer-events-none absolute -bottom-0.5 left-1/2 h-[1.5px] w-0 -translate-x-1/2 bg-gradient-to-r from-blue-400 to-violet-400 transition-all duration-300 group-hover:w-full" />
    </a>
  );
}

export default function Navbar({ user = null, onLogout }) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    function handleClick(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleLogout = () => {
  setProfileOpen(false);
  onLogout?.();
};

  return (
    <nav className="sticky top-0 z-50 border-b border-white/5 bg-[#080b13]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[68px] max-w-[1400px] items-center justify-between px-6">
        {/* Logo */}
        <a href="#" className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-500
shadow-[0_0_30px_rgba(37,99,235,0.35)]">
            <Code2 size={17} strokeWidth={2.5} className="text-white" />
          </span>
          <span className="bg-gradient-to-r from-white via-slate-200 to-blue-300 bg-clip-text text-[24px] font-bold tracking-tight text-transparent">
            Sync<span className="bg-gradient-to-r from-blue-500 to-indigo-400 bg-clip-text text-transparent">Code</span>
          </span>
        </a>

        {/* Center links — desktop only */}
        {/* <div className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.label} {...link} />
          ))}
        </div> */}

        {/* Right cluster */}
        <div className="flex items-center gap-3">
          {/* Search — desktop only */}
          <div
            className={`relative hidden items-center md:flex ${
              searchFocused ? "w-64" : "w-52"
            } transition-all duration-200`}
          >
            
          </div>

          {/* Notifications */}
          <button className="relative hidden h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/5 hover:text-white sm:flex">
            <Bell size={18} />
            <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-blue-500 text-[9px] font-bold text-white ring-2 ring-[#080b13]">
              0
            </span>
          </button>

          {/* Auth state */}
          {user ? (
            <div className="relative" ref={profileRef}>
              <button
                    onClick={() => setProfileOpen((v) => !v)}
                    className="focus:outline-none"
                  >
                    <img
                      src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                        user?.name || "Guest"
                      )}&background=2563eb&color=fff&bold=true&size=128`}
                      alt={user?.name}
                      className="h-10 w-10 rounded-full ring-2 ring-blue-500/30 shadow-lg cursor-pointer transition-transform duration-300 hover:scale-105"
                    />
                  </button>

              <AnimatePresence>
  {profileOpen && (
    <motion.div
      initial={{ opacity: 0, y: -10, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.96 }}
      transition={{ duration: 0.2 }}
      className="absolute right-0 mt-3 w-72 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/95 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.45)]"
    >
      {/* Glow */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500" />

      {/* Profile */}
      <div className="flex items-center gap-3 px-5 py-5">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 via-blue-500 to-violet-600 text-lg font-bold text-white shadow-lg">
          {user?.name?.charAt(0).toUpperCase() || "G"}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-[15px] font-semibold text-white">
            {user?.name || "Guest User"}
          </h3>

          <p className="truncate text-xs text-slate-400">
            {user?.email || "guest@synccode.dev"}
          </p>
        </div>
      </div>

    
      {/* Menu */}
      <div className="px-2 pb-2">

        <button
          className="group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-300 transition-all duration-200 hover:bg-white/5 hover:text-white"
        >
          <Trophy
            size={18}
            className="text-yellow-400 transition-transform group-hover:scale-110"
          />

          <span>Leaderboard</span>
        </button>

        <button
          className="group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-300 transition-all duration-200 hover:bg-white/5 hover:text-white"
        >
          <Settings
            size={18}
            className="text-cyan-400 transition-transform group-hover:rotate-90"
          />

          <span>Settings</span>
        </button>

        <button
          className="group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-300 transition-all duration-200 hover:bg-white/5 hover:text-white"
        >
          <User
            size={18}
            className="text-violet-400 transition-transform group-hover:scale-110"
          />

          <span>My Profile</span>
        </button>

      </div>

      {/* Logout */}
      <div className="border-t border-white/10 p-2">
        <button
          onClick={handleLogout}
          className="group flex w-full items-center justify-center gap-2 rounded-xl bg-red-500/10 py-3 text-sm font-medium text-red-400 transition-all duration-200 hover:bg-red-500 hover:text-white"
        >
          <LogOut
            size={17}
            className="transition-transform group-hover:-translate-x-1"
          />

          Logout
        </button>
      </div>
    </motion.div>
  )}
</AnimatePresence>
            </div>
          ) : (
            //add image to user
            <div className="hidden sm:flex items-center gap-2">
  <button className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-violet-500 px-4 py-2 text-[13px] font-semibold text-white shadow-[0_0_20px_rgba(59,130,246,0.35)] transition-transform hover:scale-[1.03] active:scale-[0.98]">
    <CircleUser size={18} />
    <span>Profile</span>
  </button>
</div>
          )}

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 hover:bg-white/5 lg:hidden"
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden border-t border-white/5 lg:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href="#"
                  className="flex items-center gap-2 rounded-lg px-2 py-2.5 text-[14px] font-medium text-slate-300 hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                  {link.badge && (
                    <span className="rounded-full border border-violet-400/30 bg-violet-500/10 px-1.5 py-[1px] text-[10px] font-semibold text-violet-300">
                      {link.badge}
                    </span>
                  )}
                </a>
              ))}
              {!user && (
                <div className="mt-2 flex gap-2 border-t border-white/5 pt-4">
                  <button className="flex-1 rounded-lg border border-white/10 py-2 text-[13px] font-medium text-slate-200">
                    Log in
                  </button>
                  <button className="flex-1 rounded-lg bg-gradient-to-r from-blue-500 to-violet-500 py-2 text-[13px] font-semibold text-white">
                    Sign up
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}