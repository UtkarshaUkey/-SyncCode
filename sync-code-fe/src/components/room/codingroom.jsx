import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft, ChevronDown, Play, Send, Check, X, Clock3, HardDrive,
  Bookmark, ThumbsUp, Share2, GripVertical
} from "lucide-react";
//Currently this code in not use
/* ------------------------------------------------------------------------
   SyncCode — Coding Room (simple)
   bg #050816  panel #0B1225  editor #0F172A  border rgba(255,255,255,.08)
   blue #3B82F6  cyan #22D3EE  purple #8B5CF6  green #10B981  amber #FBBF24  red #EF4444
--------------------------------------------------------------------------*/

const LANGUAGES = ["JavaScript", "Python", "C++", "Java"];
const TABS = ["Description", "Examples"];
const TC_TABS = ["Test Cases", "Custom Input", "Console"];

const STARTER_CODE = `function twoSum(nums, target) {
  const seen = new Map();

  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) {
      return [seen.get(need), i];
    }
    seen.set(nums[i], i);
  }

  return [];
}`;

function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

const JS_KEYWORDS = /\b(function|return|const|let|var|if|else|for|while|new)\b/g;

function highlight(code) {
  let out = escapeHtml(code);
  out = out.replace(/(\/\/.*$)/gm, '<span class="tok-comment">$1</span>');
  out = out.replace(/(`[^`]*`|'[^']*'|"[^"]*")/g, '<span class="tok-string">$1</span>');
  out = out.replace(/\b(\d+)\b/g, '<span class="tok-number">$1</span>');
  out = out.replace(JS_KEYWORDS, '<span class="tok-keyword">$1</span>');
  return out;
}

/* -------------------------------- navbar --------------------------------- */

function Navbar({ language, setLanguage, onRun, onSubmit }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sr-navbar">
      <div className="sr-navbar-left">
        <div className="sr-logo">
          <span className="sr-logo-mark">SC</span>
          <span className="sr-logo-text">Sync<span className="sr-logo-accent">Code</span></span>
        </div>
        <button className="sr-ghost-btn"><ArrowLeft size={13} /> Problems</button>
      </div>

      <div className="sr-navbar-right">
        <div className="sr-menu-wrap">
          <button className="sr-select" onClick={() => setOpen((o) => !o)}>
            <span>{language}</span>
            <ChevronDown size={12} />
          </button>
          {open && (
            <div className="sr-dropdown">
              {LANGUAGES.map((l) => (
                <button key={l} className="sr-dropdown-item" onClick={() => { setLanguage(l); setOpen(false); }}>
                  {l}
                </button>
              ))}
            </div>
          )}
        </div>
        <button className="sr-btn sr-btn--run" onClick={onRun}><Play size={13} /> Run</button>
        <button className="sr-btn sr-btn--submit" onClick={onSubmit}><Send size={13} /> Submit</button>
      </div>
    </header>
  );
}

/* ------------------------------ problem panel ------------------------------ */

function ProblemPanel({ width }) {
  const [tab, setTab] = useState("Description");
  const [saved, setSaved] = useState(false);
  const [liked, setLiked] = useState(false);

  return (
    <div className="sr-problem-panel" style={{ width: `${width}%` }}>
      <div className="sr-problem-header">
        <h1><span className="sr-problem-num">1.</span> Two Sum</h1>
        <div className="sr-meta-row">
          <span className="sr-badge sr-badge--easy">Easy</span>
          <span className="sr-tag">Hash Map</span>
          <span className="sr-tag">Array</span>
        </div>
        <div className="sr-action-row">
          <button className={`sr-pill-btn${saved ? " sr-pill-btn--active" : ""}`} onClick={() => setSaved((s) => !s)}>
            <Bookmark size={12} /> Save
          </button>
          <button className={`sr-pill-btn${liked ? " sr-pill-btn--active" : ""}`} onClick={() => setLiked((l) => !l)}>
            <ThumbsUp size={12} /> 3.2k
          </button>
          <button className="sr-pill-btn"><Share2 size={12} /> Share</button>
        </div>
      </div>

      <div className="sr-tabs">
        {TABS.map((t) => (
          <button key={t} className={`sr-tab${tab === t ? " sr-tab--active" : ""}`} onClick={() => setTab(t)}>{t}</button>
        ))}
      </div>

      <div className="sr-problem-scroll">
        {tab === "Description" ? (
          <div className="sr-content">
            <p>
              Given an array of integers <code>nums</code> and an integer <code>target</code>, return the
              indices of the two numbers that add up to <code>target</code>.
            </p>
            <p>Assume exactly one solution exists, and you may not use the same element twice.</p>
            <div className="sr-card">
              <div className="sr-card-title">Constraints</div>
              <ul>
                <li><code>2 ≤ nums.length ≤ 10⁴</code></li>
                <li>Only one valid answer exists.</li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="sr-content">
            <div className="sr-example-label">Example 1</div>
            <pre className="sr-code-block">Input:  nums = [2,7,11,15], target = 9
Output: [0,1]</pre>
            <div className="sr-example-label">Example 2</div>
            <pre className="sr-code-block">Input:  nums = [3,2,4], target = 6
Output: [1,2]</pre>
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------------------- divider --------------------------------- */

function Divider({ onDrag }) {
  const dragging = useRef(false);
  useEffect(() => {
    const move = (e) => { if (dragging.current) onDrag(e.clientX); };
    const up = () => { dragging.current = false; document.body.style.cursor = ""; };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
    return () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseup", up); };
  }, [onDrag]);
  return (
    <div className="sr-divider" onMouseDown={() => { dragging.current = true; document.body.style.cursor = "col-resize"; }}>
      <span className="sr-divider-grip"><GripVertical size={12} /></span>
    </div>
  );
}

/* --------------------------------- editor ---------------------------------- */

function CodeEditor() {
  const [code, setCode] = useState(STARTER_CODE);
  const preRef = useRef(null);
  const taRef = useRef(null);
  const lineCount = code.split("\n").length;
  const highlighted = useMemo(() => highlight(code) + "\n", [code]);

  const syncScroll = () => {
    if (preRef.current && taRef.current) {
      preRef.current.scrollTop = taRef.current.scrollTop;
      preRef.current.scrollLeft = taRef.current.scrollLeft;
    }
  };

  return (
    <div className="sr-editor">
      <div className="sr-editor-gutter">
        {Array.from({ length: lineCount }).map((_, i) => <div key={i}>{i + 1}</div>)}
      </div>
      <div className="sr-editor-code-wrap">
        <pre ref={preRef} className="sr-editor-highlight" aria-hidden="true" dangerouslySetInnerHTML={{ __html: highlighted }} />
        <textarea
          ref={taRef}
          className="sr-editor-textarea"
          value={code}
          spellCheck={false}
          onScroll={syncScroll}
          onChange={(e) => setCode(e.target.value)}
        />
      </div>
    </div>
  );
}

/* ------------------------------ testcase panel ------------------------------ */

function TestcasePanel({ result }) {
  const [tab, setTab] = useState("Test Cases");
  return (
    <div className="sr-testcase-panel">
      <div className="sr-tc-tabs">
        {TC_TABS.map((t) => (
          <button key={t} className={`sr-tc-tab${tab === t ? " sr-tc-tab--active" : ""}`} onClick={() => setTab(t)}>{t}</button>
        ))}
      </div>
      <div className="sr-tc-body">
        {tab === "Test Cases" && (
          <pre className="sr-code-block sr-code-block--sm">nums = [2,7,11,15]
target = 9</pre>
        )}
        {tab === "Custom Input" && (
          <textarea className="sr-tc-textarea" placeholder="Type a custom input…" />
        )}
        {tab === "Console" && (
          <pre className="sr-code-block sr-code-block--sm sr-console">{result ? result.output : "Run your code to see output here."}</pre>
        )}
      </div>
    </div>
  );
}

function ResultBar({ result }) {
  if (!result) return <div className="sr-result-bar sr-result-bar--idle">Run your code to see results here.</div>;
  return (
    <div className={`sr-result-bar sr-result-bar--${result.status}`}>
      <span className="sr-result-status">
        {result.status === "accepted" ? <><Check size={13} strokeWidth={3} /> Accepted</> : <><X size={13} strokeWidth={3} /> Wrong Answer</>}
      </span>
      <span><Clock3 size={11} /> {result.time}</span>
      <span><HardDrive size={11} /> {result.memory}</span>
    </div>
  );
}

/* ----------------------------------- app ---------------------------------------- */

export default function App() {
  const [leftWidth, setLeftWidth] = useState(40);
  const containerRef = useRef(null);
  const [language, setLanguage] = useState("JavaScript");
  const [result, setResult] = useState(null);

  const handleDrag = (clientX) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setLeftWidth(Math.min(60, Math.max(26, pct)));
  };

  return (
    <div className="sr-app">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

        .sr-app {
          --bg: #050816; --panel: #0B1225; --editor: #0F172A; --border: rgba(255,255,255,0.08);
          --blue: #3B82F6; --cyan: #22D3EE; --purple: #8B5CF6; --green: #10B981; --amber: #FBBF24; --red: #EF4444;
          --text: #FFFFFF; --text-secondary: #9CA3AF;
          position: fixed; inset: 0; display: flex; flex-direction: column;
          background: radial-gradient(60% 50% at 20% 0%, rgba(59,130,246,0.08), transparent 60%), var(--bg);
          color: var(--text); font-family: 'Inter', sans-serif; overflow: hidden;
        }
        .sr-app * { box-sizing: border-box; }

        .sr-navbar { flex-shrink: 0; height: 52px; background: rgba(8,12,28,0.9); border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; padding: 0 16px; }
        .sr-navbar-left, .sr-navbar-right { display: flex; align-items: center; gap: 10px; }
        .sr-logo { display: flex; align-items: center; gap: 8px; }
        .sr-logo-mark { width: 26px; height: 26px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 800; background: linear-gradient(135deg, var(--blue), var(--cyan)); }
        .sr-logo-text { font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 700; font-size: 13.5px; }
        .sr-logo-accent { color: var(--cyan); }
        .sr-ghost-btn { display: flex; align-items: center; gap: 5px; background: transparent; border: 1px solid var(--border); color: var(--text-secondary); font-size: 11.5px; font-weight: 500; padding: 6px 10px; border-radius: 8px; cursor: pointer; }
        .sr-ghost-btn:hover { color: var(--text); border-color: rgba(255,255,255,0.2); }
        .sr-menu-wrap { position: relative; }
        .sr-select { display: flex; align-items: center; gap: 6px; background: rgba(255,255,255,0.04); border: 1px solid var(--border); color: var(--text); font-size: 11.5px; font-weight: 500; padding: 7px 10px; border-radius: 8px; cursor: pointer; }
        .sr-dropdown { position: absolute; top: calc(100% + 6px); right: 0; min-width: 130px; background: var(--panel); border: 1px solid var(--border); border-radius: 10px; padding: 5px; z-index: 40; box-shadow: 0 20px 40px rgba(0,0,0,0.5); }
        .sr-dropdown-item { display: block; width: 100%; text-align: left; background: transparent; border: none; color: var(--text); font-size: 12px; padding: 7px 9px; border-radius: 6px; cursor: pointer; }
        .sr-dropdown-item:hover { background: rgba(255,255,255,0.06); }
        .sr-btn { display: flex; align-items: center; gap: 6px; border: none; color: #fff; font-size: 12px; font-weight: 600; padding: 7px 14px; border-radius: 8px; cursor: pointer; transition: transform 0.12s ease; }
        .sr-btn:hover { transform: translateY(-1px); }
        .sr-btn--run { background: linear-gradient(135deg, var(--purple), var(--cyan)); }
        .sr-btn--submit { background: linear-gradient(135deg, var(--blue), var(--cyan)); }

        .sr-main { flex: 1; display: flex; min-height: 0; }

        .sr-problem-panel { background: var(--panel); border-right: 1px solid var(--border); display: flex; flex-direction: column; min-width: 0; }
        .sr-problem-header { padding: 16px 18px 10px; border-bottom: 1px solid var(--border); flex-shrink: 0; }
        .sr-problem-header h1 { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 17px; font-weight: 700; margin: 0 0 9px; }
        .sr-problem-num { color: var(--text-secondary); }
        .sr-meta-row { display: flex; gap: 7px; margin-bottom: 10px; }
        .sr-badge { font-size: 10.5px; font-weight: 700; padding: 3px 9px; border-radius: 100px; }
        .sr-badge--easy { color: var(--green); background: rgba(16,185,129,0.12); border: 1px solid rgba(16,185,129,0.35); }
        .sr-tag { font-size: 10.5px; background: rgba(255,255,255,0.05); border: 1px solid var(--border); padding: 3px 9px; border-radius: 100px; color: var(--text-secondary); }
        .sr-action-row { display: flex; gap: 7px; }
        .sr-pill-btn { display: flex; align-items: center; gap: 5px; font-size: 11px; color: var(--text-secondary); background: rgba(255,255,255,0.04); border: 1px solid var(--border); padding: 5px 10px; border-radius: 7px; cursor: pointer; }
        .sr-pill-btn:hover { color: var(--text); }
        .sr-pill-btn--active { color: var(--cyan); border-color: rgba(34,211,238,0.4); background: rgba(34,211,238,0.08); }

        .sr-tabs { display: flex; gap: 2px; padding: 8px 10px 0; border-bottom: 1px solid var(--border); flex-shrink: 0; }
        .sr-tab { font-size: 11.5px; font-weight: 500; color: var(--text-secondary); background: transparent; border: none; border-bottom: 2px solid transparent; padding: 8px 11px; cursor: pointer; }
        .sr-tab:hover { color: var(--text); }
        .sr-tab--active { color: var(--cyan); border-bottom-color: var(--cyan); }
        .sr-problem-scroll { flex: 1; overflow-y: auto; padding: 16px 18px 24px; }
        .sr-content { font-size: 13px; line-height: 1.7; color: #E5E7EB; }
        .sr-content p { margin: 0 0 12px; }
        .sr-content code { font-family: 'JetBrains Mono', monospace; font-size: 12px; background: rgba(255,255,255,0.06); padding: 1px 6px; border-radius: 4px; color: var(--cyan); }
        .sr-card { background: rgba(255,255,255,0.03); border: 1px solid var(--border); border-radius: 10px; padding: 12px 14px; }
        .sr-card-title { font-weight: 600; margin-bottom: 8px; }
        .sr-card ul { margin: 0; padding-left: 18px; }
        .sr-card li { margin-bottom: 4px; }
        .sr-example-label { font-size: 11.5px; font-weight: 600; color: var(--text-secondary); margin: 0 0 6px; }
        .sr-code-block { font-family: 'JetBrains Mono', monospace; font-size: 12px; background: var(--editor); border: 1px solid var(--border); border-radius: 9px; padding: 12px 14px; white-space: pre-wrap; color: #E5E7EB; margin: 0 0 14px; }
        .sr-code-block--sm { font-size: 11.5px; padding: 10px 12px; margin: 0; }

        .sr-divider { position: relative; width: 8px; flex-shrink: 0; cursor: col-resize; }
        .sr-divider::after { content: ''; position: absolute; left: 50%; top: 0; bottom: 0; width: 1px; background: var(--border); transform: translateX(-50%); }
        .sr-divider:hover::after { background: var(--cyan); }
        .sr-divider-grip { position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%); color: var(--text-secondary); background: var(--panel); border: 1px solid var(--border); border-radius: 5px; padding: 2px; }

        .sr-editor-col { flex: 1; display: flex; flex-direction: column; min-width: 0; background: var(--editor); }
        .sr-editor { flex: 1; display: flex; min-height: 0; }
        .sr-editor-gutter { flex-shrink: 0; padding: 12px 10px 12px 14px; text-align: right; font-family: 'JetBrains Mono', monospace; font-size: 12.5px; line-height: 1.65; color: rgba(255,255,255,0.25); user-select: none; background: rgba(255,255,255,0.015); }
        .sr-editor-code-wrap { position: relative; flex: 1; min-width: 0; overflow: hidden; }
        .sr-editor-highlight, .sr-editor-textarea { position: absolute; inset: 0; margin: 0; padding: 12px 14px; font-family: 'JetBrains Mono', monospace; font-size: 14px; line-height: 1.65; white-space: pre; overflow: auto; border: none; outline: none; background: transparent; }
        .sr-editor-highlight { color: #E5E7EB; pointer-events: none; }
        .sr-editor-textarea { color: transparent; caret-color: #fff; resize: none; width: 100%; height: 100%; }
        .tok-keyword { color: var(--purple); } .tok-string { color: var(--green); } .tok-comment { color: #576079; font-style: italic; } .tok-number { color: var(--amber); }

        .sr-testcase-panel { height: 170px; flex-shrink: 0; border-top: 1px solid var(--border); display: flex; flex-direction: column; }
        .sr-tc-tabs { display: flex; gap: 2px; padding: 6px 10px 0; flex-shrink: 0; }
        .sr-tc-tab { font-size: 11px; font-weight: 500; color: var(--text-secondary); background: transparent; border: none; border-bottom: 2px solid transparent; padding: 7px 10px; cursor: pointer; }
        .sr-tc-tab--active { color: var(--purple); border-bottom-color: var(--purple); }
        .sr-tc-body { flex: 1; overflow-y: auto; padding: 10px 14px 14px; }
        .sr-tc-textarea { width: 100%; height: 100%; background: rgba(255,255,255,0.03); border: 1px solid var(--border); border-radius: 8px; color: var(--text); font-family: 'JetBrains Mono', monospace; font-size: 12px; padding: 10px; resize: none; outline: none; }
        .sr-console { color: var(--green); }

        .sr-result-bar { height: 38px; flex-shrink: 0; display: flex; align-items: center; gap: 16px; padding: 0 16px; border-top: 1px solid var(--border); font-size: 11.5px; background: rgba(255,255,255,0.02); }
        .sr-result-bar--idle { color: var(--text-secondary); }
        .sr-result-status { display: flex; align-items: center; gap: 5px; font-weight: 600; }
        .sr-result-bar--accepted .sr-result-status { color: var(--green); }
        .sr-result-bar--wrong .sr-result-status { color: var(--red); }
        .sr-result-bar span { display: flex; align-items: center; gap: 4px; color: var(--text-secondary); }
        .sr-result-bar--accepted span:first-child, .sr-result-bar--wrong span:first-child { color: inherit; }

        @media (max-width: 900px) {
          .sr-main { flex-direction: column; }
          .sr-problem-panel { width: 100% !important; height: 45%; border-right: none; border-bottom: 1px solid var(--border); }
          .sr-divider { display: none; }
          .sr-editor-col { height: 55%; }
        }
      `}</style>

      <Navbar
        language={language}
        setLanguage={setLanguage}
        onRun={() => setResult({ status: "accepted", time: "2 ms", memory: "42.1 MB", output: "[0, 1]" })}
        onSubmit={() => setResult({ status: "accepted", time: "2 ms", memory: "42.1 MB", output: "[0, 1]" })}
      />

      <div className="sr-main" ref={containerRef}>
        <ProblemPanel width={leftWidth} />
        <Divider onDrag={handleDrag} />
        <div className="sr-editor-col" style={{ width: `${100 - leftWidth}%` }}>
          <CodeEditor />
          <TestcasePanel result={result} />
          <ResultBar result={result} />
        </div>
      </div>
    </div>
  );
}