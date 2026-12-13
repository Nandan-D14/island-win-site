"use client";

import { motion } from "framer-motion";
import { LedDotText } from "@/components/LedDotText";
import {
  Cloud,
  Cpu,
  Eye,
  FolderKanban,
  Lock,
  Mic,
  Music2,
  PenTool,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";

export const HIGHLIGHT_ITEMS = [
  { icon: PenTool, label: "Transparent\nCanvas" },
  { icon: Mic, label: "Gemini Live\nVoice" },
  { icon: Cloud, label: "Antigravity\nSandbox" },
  { icon: Eye, label: "Decision 1\nTriage" },
  { icon: Cpu, label: "Native WPF\n(.NET 9)" },
  { icon: Music2, label: "Synced\nLyrics" },
  { icon: Smartphone, label: "Android\nRemote" },
  { icon: FolderKanban, label: "File Shelf\n& Notes" },
  { icon: ShieldCheck, label: "Privacy\nBlackout" },
  { icon: Lock, label: "DPAPI Local\nEncryption" },
  { icon: RefreshCw, label: "SHA-256\nAuto-Update" },
  { icon: Sparkles, label: "100% Free\nBYOK Model" },
];

export function HighlightsStrip() {
  return (
    <section className="highlights-section relative mx-auto max-w-[980px] px-4 pb-14 pt-14 text-center">
      <motion.div
        whileHover={{ scale: 1.06, rotate: 2 }}
        whileTap={{ scale: 0.94, rotate: -3 }}
        transition={{ type: "spring", stiffness: 500, damping: 18 }}
        className="mb-4 inline-flex cursor-pointer select-none items-center gap-2 rounded-full border-2 border-[#141414] bg-[#a7f3d0] px-3.5 py-1 text-[11.5px] font-extrabold uppercase tracking-wider text-[#141414] shadow-[3px_3px_0_#141414] -rotate-1"
      >
        <img src="/logo.png" alt="" className="h-4 w-4 rounded-full border border-[#141414]" />
        <span className="h-2 w-2 animate-ping rounded-full bg-[#10b981]" />
        <span>12/12 Modules Online</span>
      </motion.div>
      <motion.h2
        initial={{ opacity: 0.98, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.45 }}
        className="highlights-heading mx-auto mb-14 max-w-[700px] text-[clamp(22px,3vw,34px)] font-normal leading-[1.35] tracking-[-0.025em] text-[#b4b7c4]"
      >
        Island isn&apos;t just a bar on your monitor
        <br />
        It&apos;s the{" "}
        <LedDotText value="command center" word className="highlight-led-command" /> for{" "}
        <LedDotText value="Windows 11" word className="highlight-led-windows" />
      </motion.h2>

      <div className="capability-grid mx-auto mb-10">
        {HIGHLIGHT_ITEMS.map(({ icon: Icon, label }, i) => {
          const cardColors = [
            "bg-[#fef3c7]",
            "bg-[#ddd6fe]",
            "bg-[#fed7aa]",
            "bg-[#fbcfe8]",
            "bg-[#bae6fd]",
            "bg-[#a7f3d0]",
          ];
          const cardBg = cardColors[i % cardColors.length];
          return (
            <motion.div
              key={label}
              initial={{ opacity: 0.98, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.35, delay: i * 0.03 }}
              className={`capability-card group flex cursor-pointer flex-col items-center gap-2.5 text-center hover:-rotate-2 even:hover:rotate-2 ${cardBg}`}
            >
              <div className="grid h-[46px] w-[46px] place-items-center rounded-xl border-2 border-[#141414] bg-[#fffdf8] text-[#141414] shadow-[2px_2px_0_#141414] transition duration-300 group-hover:-translate-y-1">
                <Icon className="h-5 w-5 stroke-[2.1]" />
              </div>
              <span className="whitespace-pre-line text-[12px] font-bold leading-[1.3] text-[#141414] transition">
                {label}
              </span>
            </motion.div>
          );
        })}
      </div>

      <p className="highlights-footnote amber-shimmer text-[13.5px] font-medium">
        Lightweight native WPF · Zero Electron bloat · Built exclusively for Windows
      </p>
    </section>
  );
}
