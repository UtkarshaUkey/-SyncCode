import { motion } from "framer-motion";
import { PlusCircle, KeyRound, Brain } from "lucide-react";

const button =
  "group flex items-center justify-center gap-3 rounded-2xl px-8 py-4 font-semibold text-base transition-all duration-300";

export default function ActionButtons({
  onCreate,
  onJoin,
  onPractice,
}) {
  return (
    <div className="flex flex-col justify-center gap-5 sm:flex-row mb-20">

      {/* Create Room */}
      <motion.button
        whileHover={{ scale: 1.04, y: -3 }}
        whileTap={{ scale: 0.97 }}
        onClick={onCreate}
        className={`${button}
          bg-gradient-to-r
          from-blue-600
          via-blue-500
          to-indigo-500
          text-white
            text-xl
          shadow-[0_0_30px_rgba(37,99,235,0.35)]
          hover:shadow-[0_0_45px_rgba(37,99,235,0.5)]
        `}
      >
        <PlusCircle
          size={25}
          className="transition-transform duration-300 group-hover:rotate-90"
        />
        Create Room
      </motion.button>

      {/* Join Room */}
      <motion.button
        whileHover={{ scale: 1.04, y: -3 }}
        whileTap={{ scale: 0.97 }}
        onClick={onJoin}
        className={`${button}
          bg-[#0A0F1F]
          border
          border-blue-500/20
          backdrop-blur-xl
          text-slate-200
          text-xl
          hover:bg-blue-500/10
          hover:border-blue-500/40
          hover:text-white
          hover:shadow-[0_0_25px_rgba(37,99,235,0.2)]
        `}
      >
        <KeyRound
          size={25}
          className="text-blue-400 transition-transform duration-300 group-hover:scale-110"
        />
        Join Room
      </motion.button>

      {/* Practice Mode */}
      <motion.button
        whileHover={{ scale: 1.04, y: -3 }}
        whileTap={{ scale: 0.97 }}
        onClick={onPractice}
        className={`${button}
          bg-[#0A0F1F]
          border
          border-indigo-500/20
          backdrop-blur-xl
          text-slate-200
          hover:bg-indigo-500/10
          hover:border-indigo-500/40
          hover:text-white
          text-xl
          hover:shadow-[0_0_25px_rgba(99,102,241,0.25)]
        `}
      >
        <Brain
          size={25}
          className="text-indigo-400 transition-transform duration-300 group-hover:scale-110"
        />
        Practice Mode
      </motion.button>

    </div>
  );
}