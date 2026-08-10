import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Code, Brain, Trophy } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#050914] text-white overflow-hidden">
      <nav className="sticky top-0 z-50 bg-[#050914]/90 backdrop-blur border-b border-blue-500/10 shadow-lg shadow-black/40">
        <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-white">
            <span className="text-blue-500">&lt;/&gt;</span> SyncCode
          </h1>
          <div className="flex items-center gap-8">
            <a href="#features" className="text-slate-400 hover:text-blue-400 transition-colors">Features</a>
            <button
              onClick={() => navigate("/login")}
              className="px-7 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-semibold shadow-lg shadow-blue-600/30">
              Login
            </button>
          </div>
        </div>
      </nav>

      <section className="max-w-7xl mx-auto px-8 py-14 grid lg:grid-cols-2 gap-12 items-center relative">
        <div>
          <div className="absolute left-6 top-36 grid grid-cols-4 gap-2 opacity-20">
            {[...Array(24)].map((_,i)=><div key={i} className="w-2 h-2 rounded-full bg-blue-400"/>)}
          </div>

          <motion.h1
            initial={{opacity:0,x:-40}}
            animate={{opacity:1,x:0}}
            className="text-6xl font-extrabold leading-tight">
            <div className="text-white">Battle.</div>
            <div className="text-white">Learn.</div>
            <div className="bg-gradient-to-r from-blue-500 to-indigo-400 bg-clip-text text-transparent">Win.</div>
          </motion.h1>

          <p className="mt-6 text-lg text-slate-400 max-w-xl leading-8">
            Challenge developers in real-time coding battles, improve your
            problem-solving skills, climb the leaderboard, and become the
            ultimate SyncCode champion.
          </p>

          <div className="mt-8 flex gap-4">
            <button
              onClick={()=>navigate("/login")}
              className="bg-gradient-to-r from-blue-600 to-blue-500 text-white px-6 py-3 rounded-xl shadow-lg shadow-blue-600/40 hover:from-blue-500 hover:to-blue-400 flex items-center gap-2 transition-all">
              Start Battle <ArrowRight size={18}/>
            </button>

            <button
              onClick={()=>navigate("/login")}
              className="border-2 border-blue-500/40 text-blue-400 px-6 py-3 rounded-xl hover:bg-blue-500/10 hover:border-blue-400 transition-colors">
              Practice Mode
            </button>
          </div>
        </div>

        <motion.div
          initial={{opacity:0,x:40}}
          animate={{opacity:1,x:0}}>
          <div className="rounded-3xl bg-[#0a0f1f]/90 border border-blue-500/20 shadow-2xl shadow-blue-900/30 overflow-hidden">
            <div className="h-12 border-b border-blue-500/10 flex items-center px-5 gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400/80"/>
              <div className="w-3 h-3 rounded-full bg-yellow-400/80"/>
              <div className="w-3 h-3 rounded-full bg-green-400/80"/>
            </div>

<pre className="p-6 text-[14px] leading-5 font-mono overflow-x-auto text-slate-300">
<span className="text-blue-400">const</span> developer = {"{"}

{"\n  "}goal: <span className="text-emerald-400">"Become Better Every Day"</span>,

{"\n\n  "}skills: [<span className="text-blue-400">"DSA"</span>, <span className="text-blue-400">"Java"</span>, <span className="text-blue-400">"React"</span>, <span className="text-blue-400">"Problem Solving"</span>],

{"\n\n  "}discipline: <span className="text-blue-400">true</span>,
{"\n  "}consistency: <span className="text-blue-400">true</span>,
{"\n  "}growth: <span className="text-blue-400">true</span>,

{"\n\n  "}success() {"{"}
{"\n    "}return (
{"\n      "}this.discipline &&
{"\n      "}this.consistency &&
{"\n      "}this.growth
{"\n    "});
{"\n  "}{"}"}
{"\n"}{"}"};
</pre>
          </div>
        </motion.div>
      </section>

      <section id="features" className="max-w-7xl mx-auto px-8 pb-24">
        <h2 className="text-4xl font-bold text-center mb-12 text-white">Features</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {icon:<Code size={42}/>,title:"Code Battles",text:"Real-time competitive programming with live judging."},
            {icon:<Brain size={42}/>,title:"Practice Mode",text:"Sharpen your DSA and programming skills."},
            {icon:<Trophy size={42}/>,title:"Leaderboard",text:"Compete globally and track your ranking."}
          ].map((card,index)=>(
            <motion.div
              whileHover={{y:-8}}
              key={index}
              className="bg-[#0a0f1f]/80 rounded-2xl p-6 shadow-lg shadow-black/30 border border-blue-500/10 hover:border-blue-500/30 hover:shadow-blue-900/40 transition-all">
              <div className="text-blue-400 mb-4">{React.cloneElement(card.icon,{size:34})}</div>
              <h3 className="text-xl font-bold mb-2 text-white">{card.title}</h3>
              <p className="text-slate-400">{card.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="border-t border-blue-500/10 py-8 text-center text-slate-500">
        © {new Date().getFullYear()} SyncCode — Battle. Learn. Win.
      </footer>
    </div>
  );
}