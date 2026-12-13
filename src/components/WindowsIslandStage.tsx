"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BatteryCharging,
  Bell,
  Cloud,
  Folder,
  Gauge,
  Highlighter,
  Mic,
  Music,
  Pause,
  PenTool,
  Play,
  Search,
  ShieldAlert,
  SkipBack,
  SkipForward,
  Sparkles,
  Timer,
  Trash2,
  Undo2,
  Volume2,
  Wifi,
} from "lucide-react";

type IslandMode = "expanded" | "canvas" | "voice" | "cloud" | "safety" | "hud";
type ExpandedTab = "media" | "stats" | "shelf" | "ai";
type DrawTool = "pen" | "hi" | "arrow";

interface Stroke {
  type: DrawTool;
  color: string;
  pts?: { x: number; y: number }[];
  x1?: number;
  y1?: number;
  x2?: number;
  y2?: number;
}

const SWATCHES = ["#ff9f0a", "#ff453a", "#32ade6", "#30d158", "#ffffff"];

export const SCENARIOS: { id: IslandMode; label: string; shortcut: string }[] = [
  { id: "expanded", label: "Hover Island Hub", shortcut: "Hover top" },
  { id: "canvas", label: "Screen Canvas", shortcut: "Ctrl+Shift+D" },
  { id: "voice", label: "Gemini Live Voice", shortcut: "Alt × 2" },
  { id: "cloud", label: "Antigravity Cloud", shortcut: "Sandbox" },
  { id: "safety", label: "Allow / Deny Gate", shortcut: "Safety" },
  { id: "hud", label: "Volume HUD", shortcut: "Instant" },
];

export function WindowsIslandStage() {
  const [mode, setMode] = useState<IslandMode>("canvas");
  const [tab, setTab] = useState<ExpandedTab>("ai");
  const [chip, setChip] = useState<string>("✦ Screen Canvas active · draw or click Explain");

  // Media state inside expanded Island
  const [playing, setPlaying] = useState(true);
  const [vol, setVol] = useState(72);

  // Interactive Screen Canvas state
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const strokesRef = useRef<Stroke[]>([]);
  const activeRef = useRef<Stroke | null>(null);
  const isDownRef = useRef(false);
  const [drawTool, setDrawTool] = useState<DrawTool>("pen");
  const [color, setColor] = useState(SWATCHES[0]);
  const [drawActive, setDrawActive] = useState(true);
  const [geminiAnnotated, setGeminiAnnotated] = useState(true);

  // Safety Gate state
  const [safetyResult, setSafetyResult] = useState<string | null>(null);

  const flashChip = (msg: string) => {
    setChip(msg);
  };

  const switchMode = (next: IslandMode) => {
    setMode(next);
    setSafetyResult(null);
    if (next === "expanded") flashChip("Hover top edge anytime · 8 native Windows tabs");
    if (next === "canvas") flashChip("✦ Screen Canvas · draw over VS Code or click Explain");
    if (next === "voice") flashChip("Listening via Gemini Live · media ducked");
    if (next === "cloud") flashChip("✦ Antigravity sandbox running Python · 0 local risk");
    if (next === "safety") flashChip("Risky actions always require your explicit approval");
    if (next === "hud") flashChip("Smooth native volume & brightness HUD");
  };

  // Canvas drawing engine
  const redraw = useCallback(() => {
    const c = canvasRef.current;
    if (!c?.parentElement) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const r = c.parentElement.getBoundingClientRect();
    ctx.clearRect(0, 0, r.width, r.height);

    for (const s of strokesRef.current) {
      if ((s.type === "pen" || s.type === "hi") && s.pts?.length) {
        ctx.save();
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.type === "hi" ? 16 : 3.5;
        ctx.globalAlpha = s.type === "hi" ? 0.36 : 0.96;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        if (s.type === "pen") {
          ctx.shadowColor = "rgba(0,0,0,0.8)";
          ctx.shadowBlur = 7;
        }
        ctx.beginPath();
        s.pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
        ctx.stroke();
        ctx.restore();
      } else if (s.type === "arrow" && s.x1 != null && s.y1 != null && s.x2 != null && s.y2 != null) {
        ctx.save();
        ctx.strokeStyle = s.color;
        ctx.fillStyle = s.color;
        ctx.lineWidth = 3.2;
        ctx.lineCap = "round";
        ctx.shadowColor = "rgba(0,0,0,0.85)";
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.moveTo(s.x1, s.y1);
        ctx.lineTo(s.x2, s.y2);
        ctx.stroke();
        const ang = Math.atan2(s.y2 - s.y1, s.x2 - s.x1);
        const len = 13;
        ctx.beginPath();
        ctx.moveTo(s.x2, s.y2);
        ctx.lineTo(s.x2 - len * Math.cos(ang - 0.45), s.y2 - len * Math.sin(ang - 0.45));
        ctx.lineTo(s.x2 - len * Math.cos(ang + 0.45), s.y2 - len * Math.sin(ang + 0.45));
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }
  }, []);

  useEffect(() => {
    if (mode !== "canvas") return;
    const resize = () => {
      const c = canvasRef.current;
      if (!c?.parentElement) return;
      const r = c.parentElement.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      c.width = Math.round(r.width * dpr);
      c.height = Math.round(r.height * dpr);
      const ctx = c.getContext("2d");
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      redraw();
    };
    const id = setTimeout(resize, 40);
    window.addEventListener("resize", resize);
    return () => {
      clearTimeout(id);
      window.removeEventListener("resize", resize);
    };
  }, [mode, redraw]);

  const getPt = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const onDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawActive) return;
    isDownRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = getPt(e);
    const st: Stroke =
      drawTool === "arrow"
        ? { type: "arrow", color, x1: p.x, y1: p.y, x2: p.x, y2: p.y }
        : { type: drawTool, color, pts: [p] };
    activeRef.current = st;
    strokesRef.current.push(st);
    redraw();
  };

  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDownRef.current || !activeRef.current) return;
    const p = getPt(e);
    if (activeRef.current.type === "arrow") {
      activeRef.current.x2 = p.x;
      activeRef.current.y2 = p.y;
    } else {
      activeRef.current.pts?.push(p);
    }
    redraw();
  };

  const onUp = () => {
    if (!isDownRef.current) return;
    isDownRef.current = false;
    activeRef.current = null;
    flashChip("✓ Stroke sent to Gemini Live · click Explain to see vector callouts");
  };

  const triggerExplain = () => {
    setGeminiAnnotated(false);
    setTimeout(() => {
      setGeminiAnnotated(true);
      setDrawActive(false);
      flashChip("✓ Gemini drew 2 callouts in click-through mode");
    }, 60);
  };

  // Pill dimensions matching real Island WPF states
  const pillStyle =
    mode === "expanded"
      ? { width: "min(520px, 92%)", borderRadius: "0 0 24px 24px" }
      : mode === "safety"
        ? { width: "min(480px, 92%)", borderRadius: "0 0 22px 22px" }
        : mode === "voice"
          ? { width: "min(420px, 90%)", borderRadius: "0 0 22px 22px" }
          : mode === "hud"
            ? { width: "min(290px, 82%)", borderRadius: "0 0 18px 18px" }
            : { width: "min(340px, 86%)", borderRadius: "0 0 18px 18px" };

  return (
    <div id="live-demo" className="demo-section mx-auto max-w-[1000px] px-4">
      {/* Interactive Scenario Selector Above the Windows 11 Monitor */}
      <div className="mb-5 flex flex-wrap items-center justify-center gap-2">
        {SCENARIOS.map((s) => {
          const active = mode === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => switchMode(s.id)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium transition ${
                active
                  ? "border-[#ff9f0a]/65 bg-[#ff9f0a]/15 text-white shadow-[0_0_24px_rgba(255,159,10,0.18)]"
                  : "border-white/10 bg-[#12131a] text-[#989ba8] hover:border-white/20 hover:text-white"
              }`}
            >
              <span>{s.label}</span>
              <span
                className={`font-mono-code rounded px-1.5 py-0.5 text-[10px] ${
                  active ? "bg-[#ff9f0a]/25 text-[#ffbf52]" : "bg-white/6 text-[#626573]"
                }`}
              >
                {s.shortcut}
              </span>
            </button>
          );
        })}
      </div>

      {/* Authentic Windows 11 Monitor Frame */}
      <div className="monitor-frame relative mt-10 rounded-[22px] border-[3px] border-[#141414] bg-[#141414] p-[10px] shadow-[10px_10px_0_#d92b4b]">
        <span className="absolute -top-7 left-1/2 z-20 -translate-x-1/2 -rotate-1 rounded-full border-2 border-[#141414] bg-[#ffb800] px-3.5 py-0.5 text-[11px] font-black uppercase tracking-wider text-[#141414] shadow-[3px_3px_0_#141414]">
          ⚡ Interactive Live Demo
        </span>
        <div
          className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-[14px] bg-[#1d7afc] select-none sm:aspect-[16/9]"
          style={{
            backgroundImage: "linear-gradient(180deg, #1668e3 0%, #3b82f6 52%, #7dd3fc 100%)",
          }}
        >
          {/* Drifting animated fluffy SVG clouds */}
          <motion.svg
            animate={{ left: ["-18%", "108%"] }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            viewBox="0 0 120 56"
            className="pointer-events-none absolute top-[16%] z-0 h-14 w-32 text-white/85 drop-shadow-[0_4px_10px_rgba(0,0,0,0.08)]"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M26 48h68a14 14 0 0 0 3-27.7A20 20 0 0 0 58 14a18 18 0 0 0-33.5 7.5A13.5 13.5 0 0 0 26 48Z" />
          </motion.svg>
          <motion.svg
            animate={{ left: ["108%", "-18%"] }}
            transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
            viewBox="0 0 120 56"
            className="pointer-events-none absolute bottom-[20%] z-0 h-16 w-36 text-white/75 drop-shadow-[0_4px_10px_rgba(0,0,0,0.08)]"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M26 48h68a14 14 0 0 0 3-27.7A20 20 0 0 0 58 14a18 18 0 0 0-33.5 7.5A13.5 13.5 0 0 0 26 48Z" />
          </motion.svg>
          {/* ================= REAL ISLAND PILL (Pinned flush to top=0 of Windows 11) ================= */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-40 flex flex-col items-center">
            <motion.div
              layout
              transition={{ type: "spring", stiffness: 360, damping: 30 }}
              style={pillStyle}
              className="island-glass relative pointer-events-auto overflow-hidden border-t-0 px-4 py-2.5 text-white"
            >
              {/* Privacy dots (top-left, exact MainWindow.xaml PrivDots) */}
              <div className="pointer-events-none absolute left-2.5 top-1.5 flex items-center gap-1">
                {mode === "voice" && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ff9f0a] shadow-[0_0_8px_#ff9f0a]" />
                )}
                {mode === "canvas" && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ff453a] shadow-[0_0_8px_#ff453a]" />
                )}
              </div>

              <AnimatePresence mode="wait">
                {/* 1. REAL EXPANDED ISLAND HUB (Hover State) */}
                {mode === "expanded" && (
                  <motion.div
                    key="expanded"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                  >
                    {/* Top tab strip matching MainWindow.xaml */}
                    <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
                      <div className="flex items-center gap-1">
                        {(
                          [
                            { id: "media", icon: Music, label: "Media" },
                            { id: "stats", icon: Gauge, label: "Stats" },
                            { id: "shelf", icon: Folder, label: "Shelf" },
                            { id: "ai", icon: Sparkles, label: "Gemini" },
                          ] as const
                        ).map(({ id, icon: Icon, label }) => (
                          <button
                            key={id}
                            type="button"
                            onClick={() => setTab(id)}
                            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-medium transition ${
                              tab === id
                                ? "bg-white/18 text-white"
                                : "text-white/55 hover:bg-white/8 hover:text-white"
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5" />
                            <span>{label}</span>
                          </button>
                        ))}
                      </div>
                      <div className="hidden items-center gap-2 text-[11px] text-white/60 sm:flex">
                        <span>94%</span>
                        <span className="font-semibold text-white">9:52 PM</span>
                      </div>
                    </div>

                    {/* Tab body */}
                    {tab === "media" && (
                      <div className="flex items-center justify-between gap-4 py-1">
                        <div className="flex items-center gap-3">
                          <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-[#ff9f0a] to-[#a85c00] font-bold text-[#0b0c10]">
                            ♪
                          </div>
                          <div>
                            <div className="text-[13.5px] font-semibold">Starboy</div>
                            <div className="text-[11.5px] text-white/55">The Weeknd · ♪ Look what you&apos;ve done</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button type="button" className="grid h-8 w-8 cursor-pointer place-items-center rounded-full hover:bg-white/12">
                            <SkipBack className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setPlaying((p) => !p)}
                            className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-[#ff9f0a] text-[#0b0c10]"
                          >
                            {playing ? <Pause className="h-4 w-4 fill-current" /> : <Play className="h-4 w-4 fill-current" />}
                          </button>
                          <button type="button" className="grid h-8 w-8 cursor-pointer place-items-center rounded-full hover:bg-white/12">
                            <SkipForward className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    )}

                    {tab === "stats" && (
                      <div className="grid grid-cols-4 gap-2 py-1 text-left">
                        {[
                          { k: "CPU", v: "18%", pct: 18 },
                          { k: "Memory", v: "54%", pct: 54 },
                          { k: "Net", v: "↓ 4.2M", pct: 40 },
                          { k: "Battery", v: "94%", pct: 94 },
                        ].map((m) => (
                          <div key={m.k} className="rounded-xl bg-white/[0.06] p-2.5">
                            <div className="text-[10px] text-white/50">{m.k}</div>
                            <div className="text-[14px] font-bold">{m.v}</div>
                            <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/15">
                              <div className="h-full rounded-full bg-[#ff9f0a]" style={{ width: `${m.pct}%` }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {tab === "shelf" && (
                      <div className="grid grid-cols-2 gap-2.5 py-1 text-left text-[11.5px]">
                        <div className="rounded-xl bg-white/[0.06] p-2.5">
                          <div className="mb-1.5 text-[10px] font-semibold uppercase text-white/45">Held Files</div>
                          <div className="space-y-1">
                            <div className="rounded-lg bg-white/8 px-2 py-1">sales_q4.csv</div>
                            <div className="rounded-lg bg-white/8 px-2 py-1">architecture.pdf</div>
                          </div>
                        </div>
                        <div className="rounded-xl bg-white/[0.06] p-2.5">
                          <div className="mb-1.5 text-[10px] font-semibold uppercase text-white/45">Clipboard</div>
                          <div className="font-mono-code truncate rounded-lg bg-white/8 px-2 py-1 text-[10.5px] text-[#ffbf52]">
                            dotnet publish -c Release
                          </div>
                        </div>
                      </div>
                    )}

                    {tab === "ai" && (
                      <div className="space-y-2 py-1 text-left text-[12px]">
                        <div className="rounded-xl bg-white/[0.06] px-3 py-2">
                          <span className="mr-2 text-[10.5px] text-white/45">You</span>
                          Circle the bug on line 21 and run the fix.
                        </div>
                        <div className="rounded-xl border border-[#ff9f0a]/25 bg-[#ff9f0a]/10 px-3 py-2 text-white/95">
                          <span className="mr-2 text-[10.5px] text-[#ffbf52]">Gemini</span>
                          Highlighted line 21 on your Screen Canvas — divide <code className="font-mono-code text-[#ffbf52]">percent</code> by 100.
                        </div>
                        <div className="flex items-center justify-between rounded-full bg-white/[0.07] px-3 py-1.5 text-[11.5px] text-white/50">
                          <span>Ask anything… (double-tap Alt to talk)</span>
                          <div className="flex items-center gap-2 text-white/80">
                            <button type="button" onClick={() => switchMode("canvas")} className="cursor-pointer hover:text-[#ff9f0a]" title="Open Screen Canvas">
                              <PenTool className="h-3.5 w-3.5" />
                            </button>
                            <button type="button" onClick={() => switchMode("voice")} className="cursor-pointer hover:text-[#ff9f0a]" title="Start Voice">
                              <Mic className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* 2. VOICE ORB STATE */}
                {mode === "voice" && (
                  <motion.div
                    key="voice"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-3.5 py-0.5"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.18, 1] }}
                      transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                      className="h-9 w-9 shrink-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffe0a3,#ff9f0a_55%,#b85300)] shadow-[0_0_24px_rgba(255,159,10,0.65)]"
                    />
                    <div className="min-w-0 flex-1 text-left">
                      <div className="text-[10.5px] text-white/50">You · “Why is the discount returning -1900?”</div>
                      <div className="truncate text-[13px] font-medium text-white">
                        “Line 21 multiplies by 20 instead of 0.20 — circling it now.”
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 3. ALLOW / DENY SAFETY CARD (Real AskView) */}
                {mode === "safety" && (
                  <motion.div
                    key="safety"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-wrap items-center justify-between gap-3 py-1 text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#ff9f0a]/20 text-[#ff9f0a]">
                        <ShieldAlert className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-[10px] font-semibold tracking-wider text-white/50">GEMINI WANTS TO</div>
                        <div className="text-[13px] font-semibold text-white">Run command: git status</div>
                        <div className="text-[11px] text-white/60">
                          {safetyResult ?? "Terminal commands always ask for your approval."}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => { setSafetyResult("Denied — Gemini will not retry."); flashChip("✕ Action denied"); }}
                        className="cursor-pointer rounded-full bg-white/12 px-3 py-1 text-[11.5px] font-medium text-white hover:bg-white/20"
                      >
                        Deny
                      </button>
                      <button
                        type="button"
                        onClick={() => { setSafetyResult("Allowed once · logged with Undo."); flashChip("✓ Command allowed & logged"); }}
                        className="cursor-pointer rounded-full bg-[#30d158]/20 px-3 py-1 text-[11.5px] font-semibold text-[#30d158] hover:bg-[#30d158]/30"
                      >
                        Allow
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* 4. VOLUME HUD STATE */}
                {mode === "hud" && (
                  <motion.div
                    key="hud"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-3 py-0.5"
                  >
                    <Volume2 className="h-4 w-4 shrink-0 text-[#ff9f0a]" />
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={vol}
                      onChange={(e) => setVol(Number(e.target.value))}
                      className="h-1.5 flex-1 cursor-pointer accent-[#ff9f0a]"
                      aria-label="Volume"
                    />
                    <span className="w-8 text-right text-[12px] font-semibold">{vol}%</span>
                  </motion.div>
                )}

                {/* 5. COMPACT LIVE ACTIVITY (Canvas / Cloud) */}
                {(mode === "canvas" || mode === "cloud") && (
                  <motion.div
                    key={mode}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => switchMode("expanded")}
                    className="flex cursor-pointer items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-2">
                      {mode === "canvas" ? (
                        <PenTool className="h-3.5 w-3.5 text-[#ff9f0a]" />
                      ) : (
                        <Cloud className="h-3.5 w-3.5 text-[#ff9f0a]" />
                      )}
                      <span className="truncate text-[12.5px] font-bold text-[#141414]">
                        {mode === "canvas" ? "Screen Canvas · Overlay Ready" : "✦ Cloud: Analyzing sales_q4.csv"}
                      </span>
                    </div>
                    <div className="flex h-3.5 items-center gap-[2px]">
                      {[0, 0.16, 0.32, 0.48].map((d) => (
                        <span
                          key={d}
                          className="eq-bar h-3.5 w-[2.5px] rounded-full bg-[#ff9f0a]"
                          style={{ animationDelay: `${d}s` }}
                        />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Real ActChip floating subtly below the Island pill during compact states */}
            {mode !== "expanded" && (
              <motion.div
                key={chip}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-2 rounded-full border border-white/12 bg-[#12131a]/92 px-3 py-1 text-[11px] font-medium text-white/85 shadow-lg backdrop-blur-md"
              >
                {chip}
              </motion.div>
            )}
          </div>

          {/* ================= WINDOWS 11 DESKTOP WORKSPACE AREA ================= */}
          <div className="relative flex-1 overflow-hidden">
            {/* Authentic Windows 11 VS Code Window (Controls on the RIGHT: — □ ×) */}
            <div
              className={`absolute left-1/2 w-[86%] max-w-[680px] -translate-x-1/2 overflow-hidden rounded-xl border border-white/25 bg-[#161b2e]/75 shadow-[0_24px_60px_rgba(0,0,0,0.55)] backdrop-blur-md transition-all duration-300 ${
                mode === "expanded" ? "top-[42%] opacity-65" : "top-[22%] opacity-100"
              }`}
            >
              {/* Windows 11 Title Bar */}
              <div className="flex items-center justify-between border-b border-white/8 bg-[#181922] px-3.5 py-2 text-[11.5px] text-white/70">
                <div className="flex items-center gap-2">
                  <span className="font-mono-code rounded bg-[#ff9f0a]/20 px-1.5 py-0.5 text-[10px] font-semibold text-[#ffbf52]">
                    PY
                  </span>
                  <span>checkout.py — Visual Studio Code</span>
                </div>
                {/* Authentic Windows 11 Minimize / Maximize / Close on RIGHT */}
                <div className="flex items-center gap-3 text-[11px] text-white/55">
                  <span>—</span>
                  <span>□</span>
                  <span>✕</span>
                </div>
              </div>

              <div className="grid grid-cols-1 divide-y divide-white/8 sm:grid-cols-[1.45fr_1fr] sm:divide-x sm:divide-y-0">
                <div className="font-mono-code p-4 text-[11.5px] leading-[1.85] text-white/80">
                  <div><span className="mr-3 text-white/25">18</span><span className="text-[#ff9f0a]">def</span> apply_discount(cart, coupon):</div>
                  <div><span className="mr-3 text-white/25">19</span>&nbsp;&nbsp;total = sum(i.price * i.qty <span className="text-[#ff9f0a]">for</span> i <span className="text-[#ff9f0a]">in</span> cart)</div>
                  <div><span className="mr-3 text-white/25">20</span>&nbsp;&nbsp;<span className="text-[#ff9f0a]">if</span> coupon.active:</div>
                  <div className="rounded bg-[#ff453a]/15 px-1 text-white">
                    <span className="mr-3 text-white/35">21</span>&nbsp;&nbsp;&nbsp;&nbsp;total -= total * coupon.percent
                  </div>
                  <div><span className="mr-3 text-white/25">22</span>&nbsp;&nbsp;<span className="text-[#ff9f0a]">return</span> round(total, 2) <span className="text-[#ff6b5e]"># -1900.0</span></div>
                </div>

                {/* Live side context card inside VS Code / Cloud panel */}
                <div className="flex flex-col justify-between bg-[#0e0f15]/90 p-3.5 text-left text-[11.5px]">
                  {mode === "cloud" ? (
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#ff9f0a]">
                        Antigravity Cloud Sandbox
                      </div>
                      <div className="font-mono-code rounded bg-black/50 px-2 py-1 text-[10.5px] text-white/80">
                        $ python3 audit_sales.py
                      </div>
                      <div className="text-white/85">✓ 4,820 rows verified</div>
                      <div className="text-[#ffbf52]">Found 2 duplicate invoices (₹1.42L)</div>
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#ff9f0a]">
                        Transparent Canvas Mode
                      </div>
                      <p className="leading-relaxed text-white/70">
                        Sketch right over VS Code with your mouse below. Gemini sees your screen + ink and draws click-through callouts back.
                      </p>
                    </div>
                  )}
                  <div className="mt-2 text-[10px] text-white/40">
                    Windows 11 · Native WPF Overlay
                  </div>
                </div>
              </div>
            </div>

            {/* Animated SVG Gemini Vector Annotations (Draw themselves with Framer Motion pathLength!) */}
            {mode === "canvas" && geminiAnnotated && (
              <svg
                viewBox="0 0 1000 500"
                className="pointer-events-none absolute inset-0 z-20 h-full w-full"
                preserveAspectRatio="none"
              >
                <motion.rect
                  x="195"
                  y="246"
                  width="330"
                  height="32"
                  rx="8"
                  fill="rgba(255, 159, 10, 0.14)"
                  stroke="#ff9f0a"
                  strokeWidth="2.8"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                />
                <motion.path
                  d="M 600 175 Q 560 220 528 258"
                  fill="none"
                  stroke="#ff9f0a"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.45, delay: 0.35, ease: "easeOut" }}
                />
                <motion.g
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.65 }}
                >
                  <rect x="575" y="138" width="248" height="36" rx="10" fill="rgba(16,17,24,0.95)" stroke="#ff9f0a" strokeWidth="1.5" />
                  <circle cx="595" cy="156" r="10" fill="#ff9f0a" />
                  <text x="595" y="160" textAnchor="middle" fill="#0b0c10" fontSize="11" fontWeight="800">1</text>
                  <text x="614" y="160" fill="#ffffff" fontSize="12.5" fontWeight="600">Divide coupon.percent by 100.0</text>
                </motion.g>
              </svg>
            )}

            {/* User Interactive Freehand Canvas Layer */}
            {mode === "canvas" && (
              <>
                <canvas
                  ref={canvasRef}
                  onPointerDown={onDown}
                  onPointerMove={onMove}
                  onPointerUp={onUp}
                  className={`absolute inset-0 z-25 h-full w-full touch-none ${
                    drawActive ? "cursor-crosshair outline-2 -outline-offset-2 outline-[#ff9f0a]/65" : "pointer-events-none"
                  }`}
                />

                {/* REAL Liquid Glass Canvas Toolbar (bottom-center above Windows 11 Taskbar) */}
                <div className="island-glass absolute bottom-3 left-1/2 z-30 flex max-w-[94%] -translate-x-1/2 items-center gap-1.5 overflow-x-auto rounded-full px-3 py-1.5">
                  <button
                    type="button"
                    onClick={() => setDrawActive((v) => !v)}
                    className={`cursor-pointer whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                      drawActive ? "bg-[#ff9f0a] text-[#0b0c10]" : "bg-white/14 text-white"
                    }`}
                  >
                    {drawActive ? "Drawing" : "Click-through"}
                  </button>
                  <button
                    type="button"
                    onClick={() => { setDrawTool("pen"); setDrawActive(true); }}
                    className={`grid h-6 w-6 shrink-0 cursor-pointer place-items-center rounded-full ${drawTool === "pen" ? "bg-white/22" : "hover:bg-white/12"}`}
                    title="Pen"
                  >
                    <PenTool className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => { setDrawTool("hi"); setDrawActive(true); }}
                    className={`grid h-6 w-6 shrink-0 cursor-pointer place-items-center rounded-full ${drawTool === "hi" ? "bg-white/22" : "hover:bg-white/12"}`}
                    title="Highlighter"
                  >
                    <Highlighter className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => { setDrawTool("arrow"); setDrawActive(true); }}
                    className={`grid h-6 w-6 shrink-0 cursor-pointer place-items-center rounded-full ${drawTool === "arrow" ? "bg-white/22" : "hover:bg-white/12"}`}
                    title="Arrow"
                  >
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                  <span className="h-3.5 w-px bg-white/18" />
                  {SWATCHES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setColor(c)}
                      style={{ backgroundColor: c }}
                      className={`h-3.5 w-3.5 shrink-0 cursor-pointer rounded-full border transition ${
                        color === c ? "scale-120 border-white" : "border-transparent"
                      }`}
                    />
                  ))}
                  <span className="h-3.5 w-px bg-white/18" />
                  <button
                    type="button"
                    onClick={() => { strokesRef.current.pop(); redraw(); }}
                    className="grid h-6 w-6 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-white/12"
                    title="Undo"
                  >
                    <Undo2 className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => { strokesRef.current = []; setGeminiAnnotated(false); redraw(); }}
                    className="grid h-6 w-6 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-white/12"
                    title="Clear"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={triggerExplain}
                    className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0b0c10] transition hover:brightness-95"
                  >
                    <Sparkles className="h-3 w-3 text-[#ff9f0a]" />
                    <span>Gemini Explain</span>
                  </button>
                </div>
              </>
            )}
          </div>

          {/* ================= AUTHENTIC WINDOWS 11 TASKBAR (Flush bottom edge) ================= */}
          <div className="win11-taskbar relative z-35 flex h-[42px] items-center justify-between px-4 text-[11px] text-white/80">
            {/* Left Windows 11 Weather widget */}
            <div className="hidden items-center gap-1.5 text-white/70 sm:flex">
              <span className="text-[#ff9f0a]">☀</span>
              <span>28°C · Clear</span>
            </div>

            {/* Centered Windows 11 Start + Search + Pinned Apps */}
            <div className="mx-auto flex items-center gap-2 sm:mx-0">
              {/* Windows 11 Start icon (4 Fluent tiles) */}
              <button
                type="button"
                onClick={() => switchMode("expanded")}
                title="Windows Start / Open Island"
                className="grid h-8 w-8 cursor-pointer place-items-center rounded-md transition hover:bg-white/10"
              >
                <svg viewBox="0 0 16 16" className="h-4 w-4 fill-[#4cc2ff]">
                  <path d="M0 0h7.4v7.4H0V0zm8.6 0H16v7.4H8.6V0zM0 8.6h7.4V16H0V8.6zm8.6 0H16V16H8.6V8.6z" />
                </svg>
              </button>

              {/* Windows 11 Search Pill */}
              <div className="hidden h-7 w-36 items-center gap-2 rounded-full border border-white/10 bg-white/[0.07] px-2.5 text-[11px] text-white/55 md:flex">
                <Search className="h-3 w-3" />
                <span>Search</span>
              </div>

              {/* Pinned Windows App Icons that switch live scenarios */}
              <button
                type="button"
                onClick={() => switchMode("canvas")}
                title="VS Code + Screen Canvas"
                className={`relative grid h-8 w-8 cursor-pointer place-items-center rounded-md transition hover:bg-white/10 ${
                  mode === "canvas" ? "bg-white/10" : ""
                }`}
              >
                <PenTool className="h-4 w-4 text-[#ff9f0a]" />
                {mode === "canvas" && <span className="absolute bottom-0.5 h-[3px] w-3 rounded-full bg-[#ff9f0a]" />}
              </button>
              <button
                type="button"
                onClick={() => switchMode("voice")}
                title="Gemini Live Voice"
                className={`relative grid h-8 w-8 cursor-pointer place-items-center rounded-md transition hover:bg-white/10 ${
                  mode === "voice" ? "bg-white/10" : ""
                }`}
              >
                <Mic className="h-4 w-4 text-white/85" />
                {mode === "voice" && <span className="absolute bottom-0.5 h-[3px] w-3 rounded-full bg-[#ff9f0a]" />}
              </button>
              <button
                type="button"
                onClick={() => switchMode("cloud")}
                title="Antigravity Cloud Sandbox"
                className={`relative grid h-8 w-8 cursor-pointer place-items-center rounded-md transition hover:bg-white/10 ${
                  mode === "cloud" ? "bg-white/10" : ""
                }`}
              >
                <Cloud className="h-4 w-4 text-white/85" />
                {mode === "cloud" && <span className="absolute bottom-0.5 h-[3px] w-3 rounded-full bg-[#ff9f0a]" />}
              </button>
              <button
                type="button"
                onClick={() => switchMode("expanded")}
                title="Island Hub"
                className={`relative grid h-8 w-8 cursor-pointer place-items-center rounded-md transition hover:bg-white/10 ${
                  mode === "expanded" ? "bg-white/10" : ""
                }`}
              >
                <img src="/logo.png" alt="Island" className="h-5 w-5 rounded-full" />
                {mode === "expanded" && <span className="absolute bottom-0.5 h-[3px] w-3 rounded-full bg-[#ff9f0a]" />}
              </button>
            </div>

            {/* Right Windows 11 System Tray */}
            <div className="hidden items-center gap-2.5 sm:flex">
              <Wifi className="h-3.5 w-3.5 text-white/75" />
              <button
                type="button"
                onClick={() => switchMode("hud")}
                title="Trigger Island Volume HUD"
                className="cursor-pointer rounded p-1 hover:bg-white/10"
              >
                <Volume2 className="h-3.5 w-3.5 text-white/85" />
              </button>
              <BatteryCharging className="h-3.5 w-3.5 text-white/75" />
              <div className="text-right leading-[1.15] text-[10px]">
                <div className="font-medium text-white">9:52 PM</div>
                <div className="text-white/55">12/8/2026</div>
              </div>
              <Bell className="h-3.5 w-3.5 text-white/60" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
