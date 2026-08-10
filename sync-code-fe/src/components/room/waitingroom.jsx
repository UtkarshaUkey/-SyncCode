import { useEffect, useRef, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ------------------------------------------------------------------ */
/*  Design tokens — same system as Landing / Dashboard / Coding Room   */
/*  bg #050816 · primary #3B82F6 · secondary #22D3EE · glow #60A5FA    */
/*  purple #8B5CF6 · card rgba(15,23,42,0.55) · border rgba(96,165,250,0.20) */
/* ------------------------------------------------------------------ */

const ROOM = {
  name: 'Weekly Battle',
  id: 'RM-48213',
  inviteCode: 'SC-9F3KX2',
  language: 'Java',
  difficulty: 'Medium',
  duration: '30 min',
  host: 'Utkarsha',
  maxPlayers: 8,
};

const SELF_ID = 'you';

function useGlobalDarkBackground() {
  useEffect(() => {
    const prevHtmlBg = document.documentElement.style.background;
    const prevBodyBg = document.body.style.background;
    const prevBodyMargin = document.body.style.margin;
    const prevColorScheme = document.documentElement.style.colorScheme;

    document.documentElement.style.background = '#050816';
    document.body.style.background = '#050816';
    document.body.style.margin = '0';
    document.documentElement.style.colorScheme = 'dark';

    return () => {
      document.documentElement.style.background = prevHtmlBg;
      document.body.style.background = prevBodyBg;
      document.body.style.margin = prevBodyMargin;
      document.documentElement.style.colorScheme = prevColorScheme;
    };
  }, []);
}

const INITIAL_PLAYERS = [
  { id: 'host', username: 'Utkarsha', rating: 2214, country: '🇮🇳', ready: true, isHost: true, online: true },
  { id: 'p2', username: 'ByteQueen', rating: 2041, country: '🇺🇸', ready: true, isHost: false, online: true },
  { id: SELF_ID, username: 'You', rating: 1986, country: '🇮🇳', ready: false, isHost: false, online: true },
  { id: 'p4', username: 'NullPointer', rating: 1874, country: '🇩🇪', ready: true, isHost: false, online: true },
  { id: 'p5', username: 'RecurseRex', rating: 1755, country: '🇧🇷', ready: false, isHost: false, online: true },
];

/* ------------------------------------------------------------------ */
/*  Ambient canvas — blue particles + faint drifting circuit lines     */
/* ------------------------------------------------------------------ */
function AmbientCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    let raf, w, h;
    let particles = [];
    let lines = [];

    function resize() {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const count = window.innerWidth < 640 ? 36 : 70;
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.6 + 0.4,
      vy: -Math.random() * 0.16 - 0.04,
      vx: (Math.random() - 0.5) * 0.08,
      hue: Math.random() > 0.5 ? '59,130,246' : '34,211,238',
      phase: Math.random() * Math.PI * 2,
    }));

    lines = Array.from({ length: 5 }, () => ({
      y: Math.random() * h,
      speed: Math.random() * 0.3 + 0.15,
      offset: Math.random() * w,
      hue: '96,165,250',
    }));

    function draw() {
      ctx.clearRect(0, 0, w, h);

      lines.forEach((l) => {
        l.offset += l.speed;
        ctx.strokeStyle = `rgba(${l.hue},0.08)`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.setLineDash([6, 10]);
        ctx.lineDashOffset = -l.offset;
        ctx.moveTo(0, l.y);
        ctx.lineTo(w, l.y);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += 0.02;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        const alpha = 0.25 + Math.sin(p.phase) * 0.2;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, ${Math.max(alpha, 0.06)})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = `rgba(${p.hue}, 0.6)`;
        ctx.fill();
      });

      raf = requestAnimationFrame(draw);
    }
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true" />;
}

/* ------------------------------------------------------------------ */
/*  RoomIllustration — flat vector sci-fi control room matching the     */
/*  uploaded reference image: fan ceiling, side wall panels, a central  */
/*  "</>" glyph, and a perspective floor grid around a ringed podium.   */
/*  Every glowing element now breathes/pulses on a loop so the room     */
/*  feels powered-on instead of static. This is now the ONLY platform   */
/*  visual — player pods float directly over it with nothing covering  */
/*  or dimming the animation.                                           */
/* ------------------------------------------------------------------ */
function RoomIllustration() {
  const W = 900;
  const H = 1350;
  const apexX = W / 2;

  const ceilingTopY = 0;
  const ceilingBottomY = 210;
  const frameTopY = 210;
  const frameBottomY = 300;
  const frameTopHalfW = 210;
  const frameBottomHalfW = 90;

  const floorTopY = 660;

  const ribCount = 26;
  const ribs = Array.from({ length: ribCount }, (_, i) => {
    const f0 = i / ribCount;
    const f1 = (i + 1) / ribCount;
    const topX0 = f0 * W;
    const topX1 = f1 * W;
    const botX0 = apexX - frameTopHalfW + f0 * frameTopHalfW * 2;
    const botX1 = apexX - frameTopHalfW + f1 * frameTopHalfW * 2;
    const mid = (f0 + f1) / 2;
    const dist = Math.abs(mid - 0.5) * 2;
    const lit = i % 2 === 0;
    return {
      key: `rib-${i}`,
      i,
      points: `${topX0},${ceilingTopY} ${topX1},${ceilingTopY} ${botX1},${ceilingBottomY} ${botX0},${ceilingBottomY}`,
      baseOpacity: lit ? 0.55 - dist * 0.3 : 0.08,
      color: mid < 0.5 ? '#8B5CF6' : '#3B82F6',
    };
  });

  const rayCount = 12;
  const floorRays = Array.from({ length: rayCount + 1 }, (_, i) => {
    const f = i / rayCount;
    const bottomX = f * W;
    return { key: `ray-${i}`, x1: apexX, y1: floorTopY, x2: bottomX, y2: H };
  });
  const hLineCount = 8;
  const floorHLines = Array.from({ length: hLineCount }, (_, i) => {
    const t = (i + 1) / hLineCount;
    const eased = Math.pow(t, 1.8);
    const y = floorTopY + eased * (H - floorTopY);
    const widthFrac = 0.1 + eased * 1.0;
    const halfW = (W / 2) * widthFrac;
    return { key: `h-${i}`, x1: apexX - halfW, x2: apexX + halfW, y };
  });

  const floorTiles = [
    { x: 150, y: 940, s: 30 },
    { x: 740, y: 950, s: 26 },
    { x: 220, y: 1130, s: 24 },
  ];

  const cornerEmblems = [
    { x: 92, y: H - 90, r: 26 },
    { x: W - 92, y: H - 90, r: 26 },
  ];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMax slice"
      className="absolute inset-0 w-full h-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ceilGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="50%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
        <linearGradient id="podiumGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
        <radialGradient id="podiumGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g>
        {ribs.map((r) => (
          <motion.polygon
            key={r.key}
            points={r.points}
            fill={r.color}
            animate={{ opacity: [r.baseOpacity, r.baseOpacity * 1.8, r.baseOpacity] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: (r.i / ribCount) * 2.4 }}
          />
        ))}
      </g>

      <path
        d={`M ${apexX - frameTopHalfW},${frameTopY} L ${apexX + frameTopHalfW},${frameTopY} L ${apexX + frameBottomHalfW},${frameBottomY} L ${apexX - frameBottomHalfW},${frameBottomY} Z`}
        fill="#0B1225"
        opacity={0.6}
      />
      <motion.path
        d={`M ${apexX - frameTopHalfW},${frameTopY} L ${apexX + frameTopHalfW},${frameTopY} L ${apexX + frameBottomHalfW},${frameBottomY} L ${apexX - frameBottomHalfW},${frameBottomY} Z`}
        fill="none"
        stroke="url(#ceilGrad)"
        strokeWidth={2}
        animate={{ strokeOpacity: [0.25, 0.55, 0.25] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.text
        x={apexX}
        y={(frameTopY + frameBottomY) / 2 + 10}
        textAnchor="middle"
        fontFamily="'JetBrains Mono', monospace"
        fontWeight="700"
        fontSize="34"
        fill="url(#ceilGrad)"
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        {'<>'}
      </motion.text>

      <g opacity={0.7}>
        <rect x={30} y={95} width={54} height={40} rx={5} fill="rgba(59,130,246,0.08)" stroke="rgba(96,165,250,0.4)" strokeWidth={1.2} />
        {[0, 1, 2].map((i) => (
          <motion.rect
            key={i}
            x={38 + i * 6}
            y={106 + (i % 2) * 4}
            width={4}
            height={14 - (i % 2) * 4}
            fill="rgba(96,165,250,0.6)"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.25, ease: 'easeInOut' }}
          />
        ))}
        <rect x={W - 110} y={100} width={70} height={32} rx={16} fill="rgba(59,130,246,0.08)" stroke="rgba(96,165,250,0.4)" strokeWidth={1.2} />
        <motion.rect x={W - 96} y={112} width={5} height={10} fill="rgba(96,165,250,0.6)" animate={{ opacity: [1, 0.2, 1] }} transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }} />
        <motion.rect x={W - 86} y={112} width={5} height={10} fill="rgba(96,165,250,0.6)" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }} />
      </g>

      {[
        { x: 20, panelW: 190 },
        { x: W - 210, panelW: 190 },
      ].map((side, si) => (
        <g key={`side-${si}`} opacity={0.55}>
          <rect x={side.x} y={330} width={side.panelW} height={150} rx={6} fill="rgba(59,130,246,0.04)" stroke="rgba(96,165,250,0.22)" strokeWidth={1} />
          <polygon
            points={
              si === 0
                ? `${side.x},${330} ${side.x + 70},${330} ${side.x},${400}`
                : `${side.x + side.panelW},${330} ${side.x + side.panelW - 70},${330} ${side.x + side.panelW},${400}`
            }
            fill="rgba(15,23,42,0.5)"
          />
          {Array.from({ length: 5 }).map((_, li) => (
            <motion.rect
              key={li}
              x={side.x + 14}
              y={350 + li * 22}
              width={side.panelW - 28 - (li % 2) * 30}
              height={6}
              rx={3}
              fill="rgba(96,165,250,0.28)"
              animate={{ opacity: [0.25, 0.6, 0.25] }}
              transition={{ duration: 2.2, repeat: Infinity, delay: li * 0.3 + si * 0.5, ease: 'easeInOut' }}
            />
          ))}
        </g>
      ))}

      <g>
        {floorRays.map((r) => (
          <line key={r.key} x1={r.x1} y1={r.y1} x2={r.x2} y2={r.y2} stroke="rgba(96,165,250,0.18)" strokeWidth={1} />
        ))}
        {floorHLines.map((l) => (
          <line key={l.key} x1={l.x1} y1={l.y} x2={l.x2} y2={l.y} stroke="rgba(96,165,250,0.18)" strokeWidth={1} />
        ))}
      </g>

      <motion.polygon
        points="70,1080 190,1050 220,1110 100,1140"
        fill="rgba(59,130,246,0.12)"
        stroke="rgba(96,165,250,0.3)"
        strokeWidth={1}
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />

      {floorTiles.map((t, i) => (
        <motion.g
          key={`tile-${i}`}
          animate={{ opacity: [0.35, 0.75, 0.35] }}
          transition={{ duration: 2.8, repeat: Infinity, delay: i * 0.4, ease: 'easeInOut' }}
        >
          <rect x={t.x - t.s / 2} y={t.y - t.s / 2} width={t.s} height={t.s} rx={4} fill="rgba(34,211,238,0.06)" stroke="rgba(34,211,238,0.35)" strokeWidth={1} />
          <text x={t.x} y={t.y + t.s * 0.14} textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize={t.s * 0.4} fill="rgba(34,211,238,0.6)">{'<>'}</text>
        </motion.g>
      ))}

      <polygon points={`0,${H} 0,${H - 220} 160,${H} `} fill="rgba(59,130,246,0.05)" stroke="rgba(96,165,250,0.2)" strokeWidth={1} />
      <polygon points={`${W},${H} ${W},${H - 220} ${W - 160},${H} `} fill="rgba(139,92,246,0.05)" stroke="rgba(96,165,250,0.2)" strokeWidth={1} />
      {cornerEmblems.map((c, i) => (
        <motion.g
          key={`emblem-${i}`}
          animate={{ opacity: [0.4, 0.85, 0.4] }}
          transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.6, ease: 'easeInOut' }}
        >
          <circle cx={c.x} cy={c.y} r={c.r} fill="rgba(34,211,238,0.05)" stroke="rgba(34,211,238,0.4)" strokeWidth={1.5} />
          <text x={c.x} y={c.y + c.r * 0.32} textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontWeight="700" fontSize={c.r * 0.85} fill="rgba(34,211,238,0.65)">{'<>'}</text>
        </motion.g>
      ))}

      <g transform={`translate(${apexX}, ${floorTopY + 90})`}>
        <motion.circle r="200" fill="url(#podiumGlow)" animate={{ scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }} />
        <motion.ellipse rx="185" ry="56" fill="none" stroke="rgba(96,165,250,0.35)" strokeWidth={2} animate={{ opacity: [0.25, 0.55, 0.25] }} transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }} />
        <motion.ellipse rx="140" ry="42" fill="none" stroke="rgba(34,211,238,0.32)" strokeWidth={1.5} animate={{ opacity: [0.5, 0.2, 0.5] }} transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }} />
        <motion.ellipse rx="95" ry="29" fill="none" stroke="rgba(139,92,246,0.32)" strokeWidth={1.5} animate={{ opacity: [0.25, 0.55, 0.25] }} transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }} />
        <path d="M -58,-5 A 58,18 0 1 1 58,-5 L 58,5 A 58,18 0 1 1 -58,5 Z" fill="url(#podiumGrad)" opacity={0.9} />
        <ellipse cx="0" cy="-5" rx="58" ry="18" fill="url(#podiumGrad)" />
        <motion.ellipse cx="0" cy="-5" rx="58" ry="18" fill="none" stroke="#60A5FA" strokeWidth={1.5} animate={{ opacity: [0.3, 0.8, 0.3] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }} />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Main page                                                          */
/* ------------------------------------------------------------------ */
export default function WaitingRoom() {
  useGlobalDarkBackground();

  const [players, setPlayers] = useState(INITIAL_PLAYERS);
  const [copied, setCopied] = useState(false);
  const [countdown, setCountdown] = useState(null);

  const readyCount = useMemo(() => players.filter((p) => p.ready).length, [players]);
  const self = players.find((p) => p.id === SELF_ID);
  const allReady = readyCount === players.length && players.length >= 2;

  useEffect(() => {
    if (allReady && countdown === null) setCountdown(10);
  }, [allReady, countdown]);

  useEffect(() => {
    if (countdown === null || countdown <= 0) return;
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  function toggleReady() {
    setPlayers((prev) => prev.map((p) => (p.id === SELF_ID ? { ...p, ready: !p.ready } : p)));
  }

  function copyCode() {
    navigator.clipboard?.writeText(ROOM.inviteCode).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  const radius = 190;

  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-[#050816] text-slate-100 font-['Inter',sans-serif]">
      {/* ================= BACKGROUND — futuristic control room (reference image), fully visible, nothing dimming it ================= */}
      <div className="fixed inset-0 -z-10 overflow-hidden bg-[#050816]">
        <RoomIllustration />

        <motion.div
          className="absolute top-0 left-0 w-[40%] h-[40%] bg-gradient-to-r from-transparent via-blue-400/10 to-transparent skew-x-12"
          animate={{ x: ['-10%', '260%'] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
        />
        {Array.from({ length: 40 }).map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 2 + 0.5,
              height: Math.random() * 2 + 0.5,
              top: `${Math.random() * 55}%`,
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5 + 0.15,
              animation: `pulseStar ${3 + Math.random() * 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 4}s`,
            }}
          />
        ))}
        <AmbientCanvas />
      </div>

      <style>{`
        html, body, #root { background: #050816 !important; }
        @keyframes pulseStar { 0%,100% { opacity: 0.15; } 50% { opacity: 0.7; } }
      `}</style>

      {/* ================= NAVBAR ================= */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="sticky top-0 z-40 bg-[rgba(15,23,42,0.55)] backdrop-blur-xl border-b border-[rgba(96,165,250,0.20)] shadow-[0_1px_0_rgba(96,165,250,0.15)]"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-7 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.45)] shrink-0">
              <span className="font-extrabold text-sm">&lt;/&gt;</span>
            </div>
            <div className="hidden sm:flex flex-col leading-tight min-w-0">
              <span className="font-bold text-[14px] bg-gradient-to-r from-white to-cyan-300 bg-clip-text text-transparent">SyncCode</span>
              <span className="text-[11.5px] text-slate-400 truncate">{ROOM.name}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[13px] text-slate-300 font-medium">
            <span className="hidden xs:inline">Waiting for Players</span>
            <span className="inline xs:hidden">Waiting</span>
            <span className="flex gap-1">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="w-1 h-1 rounded-full bg-cyan-400"
                  animate={{ opacity: [0.2, 1, 0.2] }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={copyCode}
              className="hidden sm:flex items-center gap-1.5 text-[12.5px] font-semibold px-3 py-2 rounded-lg bg-blue-500/15 border border-[rgba(96,165,250,0.20)] text-blue-300 hover:bg-blue-500 hover:text-white hover:shadow-[0_0_16px_rgba(59,130,246,0.45)] transition-all"
            >
              {copied ? '✓ Copied' : `Copy Code · ${ROOM.inviteCode}`}
            </button>
            <button className="text-[12.5px] font-semibold px-3 py-2 rounded-lg bg-transparent border border-[rgba(96,165,250,0.20)] text-slate-300 hover:border-red-400/50 hover:text-red-400 transition-all">
              Leave Room
            </button>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-[12px] font-bold text-[#04101f] shadow-[0_0_16px_rgba(34,211,238,0.45)] shrink-0">
              YO
            </div>
          </div>
        </div>
      </motion.nav>

      {/* ================= MAIN ================= */}
      <main className="max-w-[1440px] mx-auto px-4 sm:px-7 py-8 relative z-10">
        {/* ---- room info glass card ---- */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative overflow-hidden rounded-2xl border border-[rgba(96,165,250,0.20)] bg-[rgba(15,23,42,0.55)] backdrop-blur-2xl p-6 mb-10 shadow-[0_0_40px_rgba(59,130,246,0.08)]"
        >
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="flex flex-wrap items-start justify-between gap-4 relative">
            <div>
              <p className="text-[11px] uppercase tracking-widest text-slate-500 font-semibold mb-1">Room Name</p>
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">{ROOM.name}</h1>
              <p className="text-[12px] text-slate-500 font-mono mt-1">{ROOM.id}</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-3 text-left">
              <div>
                <p className="text-[10.5px] uppercase tracking-wider text-slate-500 font-semibold">Host</p>
                <p className="text-[13.5px] font-semibold flex items-center gap-1">👑 {ROOM.host}</p>
              </div>
              <div>
                <p className="text-[10.5px] uppercase tracking-wider text-slate-500 font-semibold">Players</p>
                <p className="text-[13.5px] font-semibold">{players.length} / {ROOM.maxPlayers}</p>
              </div>
              <div>
                <p className="text-[10.5px] uppercase tracking-wider text-slate-500 font-semibold">Difficulty</p>
                <p className="text-[13.5px] font-semibold text-cyan-300">{ROOM.difficulty}</p>
              </div>
              <div>
                <p className="text-[10.5px] uppercase tracking-wider text-slate-500 font-semibold">Language</p>
                <p className="text-[13.5px] font-semibold text-blue-300">{ROOM.language}</p>
              </div>
            </div>
          </div>
          <div className="mt-5 h-1.5 rounded-full bg-white/5 overflow-hidden relative">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${(players.length / ROOM.maxPlayers) * 100}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
          </div>
        </motion.div>

        {/* ---- arena: player pods float directly over the animated background, ---- */}
        {/* ---- no glass disc/ring wrapper on top of it anymore ---- */}
        <section className="relative flex items-center justify-center py-8 mb-10">
          <div className="relative w-[320px] h-[320px] sm:w-[440px] sm:h-[440px] flex items-center justify-center">
            {/* pods — hologram materialization on join, one per actual player */}
            {players.map((player, i) => {
              const angle = (360 / ROOM.maxPlayers) * i - 90;
              const r = window.innerWidth < 640 ? 150 : radius;
              const x = Math.cos((angle * Math.PI) / 180) * r;
              const y = Math.sin((angle * Math.PI) / 180) * r;
              const isSelf = player.id === SELF_ID;
              const ring = player.isHost
                ? 'border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.45)]'
                : isSelf
                ? 'border-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.45)]'
                : player.ready
                ? 'border-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.4)]'
                : 'border-[rgba(96,165,250,0.20)]';

              return (
                <motion.div
                  key={player.id}
                  className="absolute left-1/2 top-1/2"
                  style={{ transform: `translate(${x}px, ${y}px)` }}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                >
                  <div className="-translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5">
                    <motion.div
                      initial={{ scale: 0, opacity: 0, filter: 'blur(6px)' }}
                      animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
                      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                      className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[rgba(15,23,42,0.55)] backdrop-blur-md border-2 ${ring} flex items-center justify-center`}
                    >
                      <span className="font-bold text-[11px] sm:text-xs">{player.username.slice(0, 2).toUpperCase()}</span>
                      {player.isHost && <span className="absolute -top-1.5 -right-1.5 text-[10px]">👑</span>}
                    </motion.div>
                    <span className="text-[9.5px] sm:text-[10.5px] font-medium text-slate-400 max-w-[70px] truncate text-center">
                      {player.username}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* ---- players grid ---- */}
        <section className="mb-10">
          <h2 className="text-lg font-bold mb-4">Players</h2>
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5"
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.06 } } }}
          >
            <AnimatePresence>
              {players.map((p) => {
                const isSelf = p.id === SELF_ID;
                const glow = p.isHost
                  ? 'border-blue-500/50 shadow-[0_0_24px_rgba(59,130,246,0.25)]'
                  : isSelf
                  ? 'border-cyan-400/50 shadow-[0_0_24px_rgba(34,211,238,0.25)]'
                  : p.ready
                  ? 'border-emerald-500/40 shadow-[0_0_24px_rgba(16,185,129,0.2)]'
                  : 'border-[rgba(96,165,250,0.20)]';
                return (
                  <motion.div
                    key={p.id}
                    variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
                    whileHover={{ y: -4 }}
                    className={`rounded-xl p-4 border bg-[rgba(15,23,42,0.55)] backdrop-blur-xl transition-all ${glow}`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="relative shrink-0">
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center font-bold text-xs">
                            {p.username.slice(0, 2).toUpperCase()}
                          </div>
                          {p.online && (
                            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-[#050816]" />
                          )}
                          {p.isHost && <span className="absolute -top-2 -right-2 text-[11px]">👑</span>}
                        </div>
                        <div className="min-w-0">
                          <p className="text-[13px] font-semibold truncate flex items-center gap-1">
                            {p.username} <span className="text-[11px]">{p.country}</span>
                          </p>
                          <p className="text-[11px] text-slate-500">Rating {p.rating}</p>
                        </div>
                      </div>
                    </div>
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border inline-block ${
                        p.ready
                          ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30'
                          : 'text-slate-400 bg-white/5 border-[rgba(96,165,250,0.20)]'
                      }`}
                    >
                      {p.ready ? 'Ready' : 'Not Ready'}
                    </span>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* ---- ready / leave buttons + progress ---- */}
        <section className="max-w-md mx-auto text-center">
          <div className="flex gap-3 mb-5">
            <motion.button
              onClick={toggleReady}
              whileTap={{ scale: 0.96 }}
              className={`flex-1 py-3.5 rounded-xl font-extrabold text-sm tracking-wide transition-all relative overflow-hidden ${
                self?.ready
                  ? 'bg-emerald-500 text-[#04150f] shadow-[0_0_24px_rgba(16,185,129,0.45)]'
                  : 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-[0_0_24px_rgba(59,130,246,0.4)]'
              }`}
            >
              {self?.ready ? 'READY ✓' : 'READY'}
            </motion.button>
            <button className="flex-1 py-3.5 rounded-xl font-bold text-sm border border-[rgba(96,165,250,0.20)] text-slate-300 hover:border-red-400/50 hover:text-red-400 transition-all">
              LEAVE ROOM
            </button>
          </div>

          <div className="flex justify-between text-[12px] text-slate-400 mb-1.5">
            <span>Players Ready</span>
            <span className="font-semibold text-slate-200">{readyCount} / {players.length}</span>
          </div>
          <div className="h-2 rounded-full bg-white/5 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-full"
              animate={{ width: `${(readyCount / players.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </section>
      </main>

      {/* ================= COUNTDOWN OVERLAY ================= */}
      <AnimatePresence>
        {countdown !== null && countdown >= 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] flex items-center justify-center bg-[#050816]/80 backdrop-blur-md"
          >
            <div className="text-center">
              <p className="text-slate-400 text-xs tracking-[0.3em] uppercase mb-3">Match Starts In</p>
              <AnimatePresence mode="wait">
                {countdown > 0 ? (
                  <motion.div
                    key={countdown}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 1.5, opacity: 0 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className="font-extrabold text-[7rem] sm:text-[10rem] leading-none bg-gradient-to-b from-white to-cyan-300 bg-clip-text text-transparent"
                    style={{ textShadow: '0 0 60px rgba(34,211,238,0.55)' }}
                  >
                    {countdown}
                  </motion.div>
                ) : (
                  <motion.div
                    key="go"
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, type: 'spring' }}
                    className="font-extrabold text-4xl sm:text-6xl bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 bg-clip-text text-transparent tracking-wide"
                  >
                    BATTLE BEGINS
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}