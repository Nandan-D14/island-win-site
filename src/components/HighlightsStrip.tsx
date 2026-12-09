"use client";

import { motion } from "framer-motion";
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
} from "lucide-react";

const ITEMS = [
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
];

export function HighlightsStrip() {
  return (
    <section className="mx-auto max-w-[980px] px-4 pb-24 pt-24 text-center">
      <motion.h2
        initial={{ opacity: 0.98, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.45 }}
        className="mx-auto mb-14 max-w-[700px] text-[clamp(22px,3vw,34px)] font-normal leading-[1.35] tracking-[-0.025em] text-[#b4b7c4]"
      >
        Island isn&apos;t just a bar on your monitor
        <br />
        It&apos;s the <span className="font-bold text-white">command center</span> for{" "}
        <span className="font-semibold text-[#ff9f0a]">Windows 11</span>
      </motion.h2>

      <div className="mx-auto mb-10 flex max-w-[760px] flex-wrap justify-center gap-x-5 gap-y-7">
        {ITEMS.map(({ icon: Icon, label }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0.98, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.35, delay: i * 0.03 }}
            className="group flex w-[108px] flex-col items-center gap-2.5 text-center"
          >
            <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/8 bg-[#12131a] text-white/80 transition duration-300 group-hover:-translate-y-1 group-hover:border-[#ff9f0a]/45 group-hover:text-[#ff9f0a]">
              <Icon className="h-5 w-5 stroke-[1.7]" />
            </div>
            <span className="whitespace-pre-line text-[12px] leading-[1.35] text-[#8d909e] transition group-hover:text-white">
              {label}
            </span>
          </motion.div>
        ))}
      </div>

      <p className="amber-shimmer text-[13.5px] font-medium">
        Lightweight native WPF · Zero Electron bloat · Built exclusively for Windows
      </p>
    </section>
  );
}
