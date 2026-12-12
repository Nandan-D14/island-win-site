"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Cloud,
  Copy,
  Download,
  Eye,
  Mic,
  PenTool,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import type { ReleaseManifest } from "@/lib/release";

export function UseCaseShowcase({ release }: { release: ReleaseManifest }) {
  const [copied, setCopied] = useState(false);

  const copySha = () => {
    if (!release.sha256) return;
    navigator.clipboard.writeText(release.sha256);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="use-cases" className="mx-auto max-w-[980px] px-4 pb-24 pt-4">
      <motion.div
        initial={{ opacity: 0.98, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.45 }}
        className="use-case-heading mx-auto mb-12 max-w-[780px] text-center"
      >
        <div className="mb-3 inline-flex -rotate-1 cursor-pointer select-none items-center gap-2 rounded-full border-2 border-[#141414] bg-[#fed7aa] px-3.5 py-1 text-[11.5px] font-extrabold uppercase tracking-wider text-[#141414] shadow-[3px_3px_0_#141414] transition-transform hover:rotate-1">
          <img src="/logo.png" alt="" className="h-4 w-4 rounded-full border border-[#141414]" />
          <span>Real Daily Workflows</span>
        </div>
        <h2 className="mx-auto mb-3 max-w-[760px] text-[clamp(28px,4.2vw,40px)] font-extrabold leading-[1.08] tracking-[-0.04em] text-[#141414]">
          Built for how you actually work on Windows
        </h2>
        <p className="mx-auto max-w-[740px] text-[15.5px] leading-[1.5] text-[#555555]">
          One consistent Liquid Glass hub that stays tucked at the top of your monitor until you hover, speak, or press a hotkey.
        </p>
      </motion.div>

      {/* Unified 6-column Bento Grid — Strictly ONE Brand Theme (#12131A + #FF9F0A) */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
        {/* ROW 1: Wide Use-Case Card — Transparent Screen Canvas (span 6) */}
        <motion.div
          initial={{ opacity: 0.98, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="brand-card group grid grid-cols-1 items-center gap-7 p-7 md:col-span-6 md:grid-cols-2 md:p-8"
        >
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#ad314d]/20 bg-[#ad314d]/10 px-3 py-1 text-[11.5px] font-semibold text-[#ad314d]">
              <PenTool className="h-3.5 w-3.5" />
              <span>Ctrl + Shift + D · Bidirectional Overlay</span>
            </div>
            <h3 className="mb-3 text-[clamp(25px,3vw,32px)] font-bold leading-[1.12] tracking-[-0.03em] text-[#222222]">
              Draw to explain. Let Gemini draw back on your screen.
            </h3>
            <p className="mb-6 text-[15.5px] leading-[1.5] text-[#555555]">
              Circle an error in VS Code, sketch over a chart, or underline a formula—Island composites your ink with your screen automatically. When Gemini answers, it draws animated click-through arrows, boxes, and numbered steps right over your Windows apps.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full border border-[rgba(89,46,63,0.12)] bg-white/60 px-3.5 py-1.5 text-[12.5px] text-[#4a4a4a]">
                Click-through WS_EX_TRANSPARENT
              </span>
              <span className="rounded-full border border-[rgba(89,46,63,0.12)] bg-white/60 px-3.5 py-1.5 text-[12.5px] text-[#4a4a4a]">
                0..1000 DPI-Safe Coords
              </span>
              <span className="rounded-full border border-dashed border-[#ad314d]/30 bg-white/40 px-3.5 py-1.5 text-[12.5px] text-[#ad314d]">
                Works in Voice &amp; Chat
              </span>
            </div>
          </div>

          {/* Animated SVG vector drawing loop */}
          <div className="relative overflow-hidden rounded-[18px] border border-white/10 bg-[#0b0c10] p-5">
            <div className="mb-3 flex items-center justify-between text-[11px] text-white/45">
              <span className="font-mono-code">ScreenCanvas.cs · Live Vector Pass</span>
              <span className="text-[#ff9f0a]">● Animated</span>
            </div>
            <svg viewBox="0 0 360 195" className="w-full">
              {/* Mock app lines */}
              <rect x="14" y="16" width="332" height="162" rx="12" fill="#12131a" stroke="rgba(255,255,255,0.08)" />
              <rect x="30" y="36" width="140" height="8" rx="4" fill="rgba(255,255,255,0.14)" />
              <rect x="30" y="56" width="210" height="8" rx="4" fill="rgba(255,255,255,0.1)" />
              <rect x="30" y="76" width="180" height="12" rx="4" fill="rgba(255,159,10,0.22)" />
              <rect x="30" y="102" width="160" height="8" rx="4" fill="rgba(255,255,255,0.1)" />
              <rect x="30" y="122" width="120" height="8" rx="4" fill="rgba(255,255,255,0.08)" />

              {/* Animated Gemini highlight rect */}
              <motion.rect
                x="24"
                y="70"
                width="194"
                height="24"
                rx="6"
                fill="rgba(255,159,10,0.12)"
                stroke="#ff9f0a"
                strokeWidth="2.2"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: false, amount: 0.4 }}
                transition={{ duration: 0.9, repeat: Infinity, repeatDelay: 2.4 }}
              />
              {/* Animated curved pointer arrow */}
              <motion.path
                d="M 255 138 Q 245 102 222 86"
                fill="none"
                stroke="#ff9f0a"
                strokeWidth="2.4"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: false, amount: 0.4 }}
                transition={{ duration: 0.7, delay: 0.5, repeat: Infinity, repeatDelay: 2.6 }}
              />
              {/* Step callout pill */}
              <motion.g
                initial={{ opacity: 0, y: 5 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.4 }}
                transition={{ duration: 0.35, delay: 0.9, repeat: Infinity, repeatDelay: 2.95 }}
              >
                <rect x="172" y="136" width="160" height="28" rx="9" fill="#0b0c10" stroke="#ff9f0a" strokeWidth="1.3" />
                <circle cx="188" cy="150" r="8" fill="#ff9f0a" />
                <text x="188" y="153.5" textAnchor="middle" fill="#0b0c10" fontSize="9.5" fontWeight="800">1</text>
                <text x="202" y="153.5" fill="#ffffff" fontSize="10.5" fontWeight="600">Null check missing</text>
              </motion.g>
            </svg>
          </div>
        </motion.div>

        {/* ROW 2: 3 Animated Pillar Cards (span 2 each) */}
        <motion.div
          initial={{ opacity: 0.98, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="brand-card flex flex-col justify-between p-6 md:col-span-2"
        >
          <div>
            <div className="mb-5 flex h-[156px] flex-col items-center justify-center rounded-[16px] border border-white/8 bg-[#0b0c10] p-4">
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                className="mb-3 h-12 w-12 rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffe0a3,#ff9f0a_55%,#8f4200)] shadow-[0_0_28px_rgba(255,159,10,0.45)]"
              />
              <div className="flex h-4 items-center gap-1">
                {[0, 0.14, 0.28, 0.42, 0.56].map((d) => (
                  <span
                    key={d}
                    className="eq-bar h-4 w-[3px] rounded-full bg-[#ff9f0a]"
                    style={{ animationDelay: `${d}s` }}
                  />
                ))}
              </div>
            </div>
            <div className="mb-1.5 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#ff9f0a]">
              <Mic className="h-3.5 w-3.5" /> Double-tap Alt
            </div>
            <h3 className="mb-1.5 text-[20px] font-bold tracking-[-0.025em] text-white">
              Gemini Live Voice
            </h3>
            <p className="text-[14px] leading-[1.5] text-[#989ba8]">
              Interruptible natural speech with automatic Spotify/YouTube audio ducking and live 1 fps screen sharing.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0.98, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="brand-card flex flex-col justify-between p-6 md:col-span-2"
        >
          <div>
            <div className="font-mono-code mb-5 flex h-[156px] flex-col justify-between rounded-[16px] border border-white/8 bg-[#0b0c10] p-4 text-[11px]">
              <div className="text-white/40">antigravity-preview-09-2026</div>
              <div className="space-y-1.5">
                <div className="text-white/85">$ python3 model_loan.py</div>
                <div className="text-[#ffbf52]">✓ 240 rows verified</div>
                <div className="text-white/70">Saved ₹22.32L · 86 mos</div>
              </div>
              <div className="h-1 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
                  className="h-full w-1/2 rounded-full bg-[#ff9f0a]"
                />
              </div>
            </div>
            <div className="mb-1.5 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#ff9f0a]">
              <Cloud className="h-3.5 w-3.5" /> Remote Sandbox
            </div>
            <h3 className="mb-1.5 text-[20px] font-bold tracking-[-0.025em] text-white">
              Antigravity Cloud
            </h3>
            <p className="text-[14px] leading-[1.5] text-[#989ba8]">
              Runs exact math, CSV files from Downloads, and verified scripts in a Google Linux sandbox with zero PC risk.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0.98, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="brand-card flex flex-col justify-between p-6 md:col-span-2"
        >
          <div>
            <div className="mb-5 flex h-[156px] flex-col justify-between rounded-[16px] border border-white/8 bg-[#0b0c10] p-4">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-mono-code text-white/45">gemini-decision-1</span>
                <span className="rounded bg-[#ff9f0a]/15 px-1.5 py-0.5 font-semibold text-[#ffbf52]">0 tokens</span>
              </div>
              <div>
                <div className="mb-1 flex justify-between text-[12px]">
                  <span className="text-white/85">Urgent OTP alert</span>
                  <span className="font-bold text-[#ff9f0a]">96%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: "10%" }}
                    whileInView={{ width: "96%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    className="h-full rounded-full bg-[#ff9f0a]"
                  />
                </div>
              </div>
              <div className="text-[11px] text-white/45">Visual watch_until &amp; Focus triage</div>
            </div>
            <div className="mb-1.5 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#ff9f0a]">
              <Eye className="h-3.5 w-3.5" /> Calibrated
            </div>
            <h3 className="mb-1.5 text-[20px] font-bold tracking-[-0.025em] text-white">
              Gemini Decision 1
            </h3>
            <p className="text-[14px] leading-[1.5] text-[#989ba8]">
              0-output-token probabilities power background visual watchers, urgent DND breakthroughs, and prompt-injection defense.
            </p>
          </div>
        </motion.div>

        {/* ROW 3: Safety + PC/Android Control (Two half cards, span 3 each) */}
        <motion.div
          id="privacy"
          initial={{ opacity: 0.98, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.4 }}
          className="brand-card p-6 md:col-span-3"
        >
          <div className="mb-5 rounded-[16px] border border-white/8 bg-[#0b0c10] p-4">
            <div className="mb-3 flex items-center justify-between text-[12px]">
              <span className="font-semibold text-white">Privacy Redaction Layer</span>
              <ShieldCheck className="h-4 w-4 text-[#ff9f0a]" />
            </div>
            <div className="space-y-2 text-[12px]">
              <div className="flex items-center justify-between rounded-lg bg-[#12131a] px-3 py-2">
                <span className="text-white/75">1Password · Banking · Incognito</span>
                <span className="font-mono-code rounded bg-black px-2 py-0.5 text-[10.5px] text-[#ffbf52]">BLACKED OUT</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-[#12131a] px-3 py-2">
                <span className="text-white/75">API Key &amp; Pairing Secret</span>
                <span className="font-mono-code rounded bg-black px-2 py-0.5 text-[10.5px] text-white/80">WINDOWS DPAPI</span>
              </div>
            </div>
          </div>
          <h3 className="mb-1.5 text-[20px] font-bold tracking-[-0.025em] text-white">
            Private Windows Never Leave Your PC
          </h3>
          <p className="text-[14.5px] leading-[1.5] text-[#989ba8]">
            Banking sites, password managers, and incognito windows are automatically masked before any screenshot is sent. Per-category Allow / Ask / Block rules + full Undo log.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0.98, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="brand-card p-6 md:col-span-3"
        >
          <div className="mb-5 rounded-[16px] border border-white/8 bg-[#0b0c10] p-4">
            <div className="mb-3 flex items-center justify-between text-[12px]">
              <span className="font-semibold text-white">Windows + Android Bridge</span>
              <Smartphone className="h-4 w-4 text-[#ff9f0a]" />
            </div>
            <div className="space-y-2 text-[12px]">
              <div className="flex items-center justify-between rounded-lg bg-[#12131a] px-3 py-2">
                <span className="text-white/80">Click, scroll, drag &amp; type in any Windows app</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#ff9f0a]" />
              </div>
              <div className="flex items-center justify-between rounded-lg bg-[#12131a] px-3 py-2">
                <span className="text-white/80">Pair Android over QR or Wireless Debugging</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#ff9f0a]" />
              </div>
            </div>
          </div>
          <h3 className="mb-1.5 text-[20px] font-bold tracking-[-0.025em] text-white">
            One Voice Controls Both PC &amp; Phone
          </h3>
          <p className="text-[14.5px] leading-[1.5] text-[#989ba8]">
            Automate desktop workflows with UI Automation or 0..1000 screen clicks, ring your phone, push files/links, or launch Google Maps navigation straight from Windows.
          </p>
        </motion.div>

        {/* ROW 4: Download & Verified Auto-Updates (span 6) */}
        <motion.div
          id="download"
          initial={{ opacity: 0.98, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="brand-card grid grid-cols-1 items-center gap-7 border-[#ff9f0a]/25 p-7 md:col-span-6 md:grid-cols-[1.25fr_1fr] md:p-8"
        >
          <div>
            <div className="mb-2 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#ff9f0a]">
              Windows 10 &amp; 11 (x64) · Version {release.version}
            </div>
            <h3 className="mb-2 text-[clamp(24px,3vw,34px)] font-bold tracking-[-0.03em] text-white">
              Install in 10 seconds. Auto-updates forever.
            </h3>
            <p className="mb-6 text-[14.5px] leading-[1.55] text-[#989ba8]">
              {release.notes}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={release.url}
                className="inline-flex h-[46px] items-center gap-2 rounded-full bg-gradient-to-b from-[#b53250] to-[#94203b] px-6 text-[14px] font-bold text-white shadow-[0_8px_24px_rgba(148,32,60,0.28)] transition hover:brightness-110 active:scale-[0.98]"
              >
                <Download className="h-4 w-4" />
                <span>Download v{release.version} ({release.size_mb} MB)</span>
              </a>
              {release.sha256 && (
                <button
                  type="button"
                  onClick={copySha}
                  className="font-mono-code inline-flex h-[46px] cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 text-[12px] text-white/80 transition hover:border-[#ff9f0a]/45 hover:text-white"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-[#30d158]" /> : <Copy className="h-3.5 w-3.5 text-[#ff9f0a]" />}
                  <span>{copied ? "SHA-256 Copied" : `SHA-256: ${release.sha256.slice(0, 12)}…`}</span>
                </button>
              )}
            </div>
          </div>

          <div className="relative space-y-3 rounded-[16px] border-2 border-[#141414] bg-[#fffdf8] p-5 text-[13px] shadow-[4px_4px_0_#141414]">
            <div className="zine-tape -top-3 right-6 rotate-3" />
            {[
              { n: "1", t: "Extract & run Island.exe", d: "Installs cleanly to %LOCALAPPDATA% — no admin prompt needed." },
              { n: "2", t: "Paste your free Gemini key", d: "Encrypted locally via Windows DPAPI on first run." },
              { n: "3", t: "Hover top · Alt×2 · Ctrl+Shift+D", d: "Instant hub, live voice, or transparent Screen Canvas." },
            ].map((s) => (
              <div key={s.n} className="flex items-start gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#ff9f0a]/20 text-[11px] font-bold text-[#ffbf52]">
                  {s.n}
                </span>
                <div>
                  <div className="font-semibold text-white">{s.t}</div>
                  <div className="text-[12px] text-[#8d909e]">{s.d}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
