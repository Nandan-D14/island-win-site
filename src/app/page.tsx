"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Play } from "lucide-react";
import { useReleaseManifest } from "@/lib/release";
import { LedDotText } from "@/components/LedDotText";
import { Navbar } from "@/components/Navbar";
import { PerformanceShowcase } from "@/components/PerformanceShowcase";
import { WindowsIslandStage, SCENARIOS } from "@/components/WindowsIslandStage";
import { HighlightsStrip, HIGHLIGHT_ITEMS } from "@/components/HighlightsStrip";
import { UseCaseShowcase } from "@/components/UseCaseShowcase";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";

function WinIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
      <path d="M0 0h7.4v7.4H0V0zm8.6 0H16v7.4H8.6V0zM0 8.6h7.4V16H0V8.6zm8.6 0H16V16H8.6V8.6z" />
    </svg>
  );
}

export default function HomePage() {
  const release = useReleaseManifest();
  const [isCatHovered, setIsCatHovered] = useState(false);

  return (
    <>
      <Navbar release={release} />

      <main>
        {/* Clean Editorial Windows 11 Hero — One Cohesive Brand */}
        <section className="site-hero relative mx-auto max-w-[980px] px-4 pb-8 pt-[104px] text-center">
          {/* Left die-cut Logo sticker — opens eyes, waves paw & says Hi on hover */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: -8 }}
            whileHover={{ scale: 1.1, rotate: 4 }}
            whileTap={{ scale: 0.9, rotate: -14 }}
            onHoverStart={() => setIsCatHovered(true)}
            onHoverEnd={() => setIsCatHovered(false)}
            transition={{ type: "spring", stiffness: 450, damping: 16 }}
            className="absolute left-2 top-[130px] hidden cursor-pointer select-none md:block lg:-left-6"
            title="Island for Windows"
          >
            {/* Speech bubble "Hi!" */}
            <AnimatePresence>
              {isCatHovered && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.7, rotate: -8 }}
                  animate={{ opacity: 1, y: 0, scale: 1, rotate: 6 }}
                  exit={{ opacity: 0, y: 6, scale: 0.7 }}
                  transition={{ type: "spring", stiffness: 500, damping: 18 }}
                  className="absolute -right-14 -top-9 z-20 rounded-full border-2 border-[#141414] bg-[#ffb800] px-3 py-1 text-[13px] font-black text-[#141414] shadow-[3px_3px_0_#141414]"
                >
                  Hi! 👋
                </motion.div>
              )}
            </AnimatePresence>

            <div className="zine-tape -top-3 left-1/2 -translate-x-1/2 -rotate-3" />
            <div className="relative rounded-full border-[3px] border-[#141414] bg-[#fffdf8] p-2 shadow-[5px_5px_0_#141414]">
              <img src="/logo.png" alt="Island Logo Sticker" className="h-16 w-16 rounded-full" />

              {/* Open eyes overlay on hover */}
              <AnimatePresence>
                {isCatHovered && (
                  <motion.svg
                    initial={{ opacity: 0, scaleY: 0.2 }}
                    animate={{ opacity: 1, scaleY: 1 }}
                    exit={{ opacity: 0, scaleY: 0.2 }}
                    transition={{ duration: 0.16 }}
                    viewBox="0 0 64 64"
                    className="pointer-events-none absolute inset-2 h-16 w-16"
                    aria-hidden="true"
                  >
                    <ellipse cx="25.5" cy="30.5" rx="3" ry="3.6" fill="#141414" />
                    <circle cx="26.5" cy="29.2" r="1.1" fill="#ffffff" />
                    <ellipse cx="43" cy="28.5" rx="3" ry="3.6" fill="#141414" />
                    <circle cx="44" cy="27.2" r="1.1" fill="#ffffff" />
                  </motion.svg>
                )}
              </AnimatePresence>

              {/* Waving cat paw on hover (left side) */}
              <AnimatePresence>
                {isCatHovered && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, rotate: 20 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      rotate: [0, 18, -12, 18, -8, 0],
                    }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.65, ease: "easeInOut" }}
                    className="pointer-events-none absolute -bottom-2 -left-3 z-20"
                  >
                    <svg viewBox="0 0 36 36" className="h-9 w-9 drop-shadow-[2px_2px_0_#141414]" aria-hidden="true">
                      <circle cx="18" cy="22" r="10" fill="#fffdf8" stroke="#141414" strokeWidth="2.5" />
                      <circle cx="10" cy="12" r="3.5" fill="#fffdf8" stroke="#141414" strokeWidth="2.2" />
                      <circle cx="18" cy="9" r="3.5" fill="#fffdf8" stroke="#141414" strokeWidth="2.2" />
                      <circle cx="26" cy="12" r="3.5" fill="#fffdf8" stroke="#141414" strokeWidth="2.2" />
                      <ellipse cx="18" cy="23" rx="4.5" ry="3.5" fill="#ffb3c1" />
                    </svg>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Right die-cut Stamp sticker */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
            animate={{ opacity: 1, scale: 1, rotate: 7 }}
            whileHover={{ scale: 1.08, rotate: -3 }}
            whileTap={{ scale: 0.92, rotate: 12 }}
            transition={{ type: "spring", stiffness: 450, damping: 16 }}
            className="absolute right-2 top-[165px] hidden cursor-pointer select-none md:flex md:flex-col md:items-center lg:-right-6"
          >
            <div className="flex items-center gap-2 rounded-2xl border-[2.5px] border-[#141414] bg-[#fffdf8] px-3.5 py-2 shadow-[5px_5px_0_#141414]">
              <img src="/logo.png" alt="Island" className="h-8 w-8 rounded-full border-2 border-[#141414]" />
              <div className="text-left leading-tight">
                <div className="text-[10px] font-black uppercase tracking-wider text-[#d92b4b]">Official</div>
                <div className="text-[13px] font-extrabold text-[#141414]">Win 10 &amp; 11</div>
              </div>
            </div>
          </motion.div>
          <motion.a
            href="#performance-title"
            initial={{ opacity: 0, y: 12, rotate: -1.5 }}
            animate={{ opacity: 1, y: 0, rotate: -1.5 }}
            whileHover={{ scale: 1.06, rotate: 1.5 }}
            whileTap={{ scale: 0.94, rotate: -2, y: 2 }}
            transition={{ type: "spring", stiffness: 500, damping: 18 }}
            className="mb-7 inline-flex cursor-pointer select-none items-center gap-2.5 rounded-full border-2 border-[#141414] bg-[#ffb800] px-4 py-1.5 text-[12.5px] font-bold text-[#141414] shadow-[4px_4px_0_#141414]"
          >
            <img src="/logo.png" alt="Island" className="h-5 w-5 rounded-full border border-[#141414]" />
            <span>Built for Windows 10 &amp; 11</span>
            <span className="text-[#141414]/40">·</span>
            <span className="rounded-full bg-[#141414] px-2 py-0.5 text-[11px] font-bold text-[#ffb800]">v{release.version} Free</span>
          </motion.a>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="mx-auto mb-5 max-w-[840px] text-[clamp(44px,7.2vw,86px)] font-extrabold leading-[1.02] tracking-[-0.045em] text-[#141414]"
          >
            The AI Dynamic Island
            <br />
            <span className="hero-heading__platform">
              <span>for</span>
              <LedDotText value="Windows 11" word className="hero-led-word" />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="mx-auto mb-9 max-w-[630px] text-[clamp(16px,2vw,19px)] font-medium leading-[1.55] text-[#2b2b2b]"
          >
            Hover the top of your screen for media, notes, file shelf, and Gemini Live. Press{" "}
            <kbd className="font-mono-code rounded-md border-2 border-[#141414] bg-[#fffdf8] px-1.5 py-0.5 text-[13px] font-bold text-[#141414] shadow-[2px_2px_0_#141414]">
              Ctrl+Shift+D
            </kbd>{" "}
            to draw on a transparent Screen Canvas, or offload code &amp; data to the Antigravity Cloud Sandbox.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="flex flex-wrap items-center justify-center gap-4 sm:gap-5"
          >
            <a
              href={release.url}
              className="inline-flex h-[50px] min-w-[215px] items-center justify-center gap-2.5 rounded-full border-[2.5px] border-[#141414] bg-[#d92b4b] px-6 text-[14.5px] font-bold text-white shadow-[5px_5px_0_#141414] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#141414] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0_#141414]"
            >
              <WinIcon className="h-3.5 w-3.5" />
              <span>Download for Windows</span>
              <Download className="h-3.5 w-3.5" />
            </a>
            <a
              href="#live-demo"
              className="inline-flex h-[50px] min-w-[190px] items-center justify-center gap-2 rounded-full border-[2.5px] border-[#141414] bg-[#fffdf8] px-6 text-[14.5px] font-bold text-[#141414] shadow-[5px_5px_0_#141414] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#ffb800] hover:shadow-[7px_7px_0_#141414] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0_#141414]"
            >
              <Play className="h-3.5 w-3.5 fill-[#d92b4b] text-[#d92b4b]" />
              <span>Try Interactive Demo</span>
            </a>
          </motion.div>

          {/* Clicky, bouncy zine stickers */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <motion.button
              type="button"
              whileHover={{ scale: 1.07, rotate: -3 }}
              whileTap={{ scale: 0.9, rotate: 2, y: 2 }}
              transition={{ type: "spring", stiffness: 500, damping: 18 }}
              className="cursor-pointer select-none rounded-lg border-2 border-[#141414] bg-[#a7f3d0] px-3 py-1 text-[12px] font-extrabold uppercase tracking-wide text-[#141414] shadow-[3px_3px_0_#141414] -rotate-2"
            >
              ⚡ Zero Electron Bloat
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.07, rotate: 3 }}
              whileTap={{ scale: 0.9, rotate: -2, y: 2 }}
              transition={{ type: "spring", stiffness: 500, damping: 18 }}
              className="cursor-pointer select-none rounded-lg border-2 border-[#141414] bg-[#ddd6fe] px-3 py-1 text-[12px] font-extrabold uppercase tracking-wide text-[#141414] shadow-[3px_3px_0_#141414] rotate-2"
            >
              🎨 Transparent Canvas
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.07, rotate: -2 }}
              whileTap={{ scale: 0.9, rotate: 3, y: 2 }}
              transition={{ type: "spring", stiffness: 500, damping: 18 }}
              className="cursor-pointer select-none rounded-lg border-2 border-[#141414] bg-[#fed7aa] px-3 py-1 text-[12px] font-extrabold uppercase tracking-wide text-[#141414] shadow-[3px_3px_0_#141414] -rotate-1"
            >
              🔐 Local DPAPI Key
            </motion.button>
          </motion.div>
        </section>

        <PerformanceShowcase
          version={release.version}
          scenarioCount={SCENARIOS.length}
          featureCount={HIGHLIGHT_ITEMS.length}
        />

        {/* Authentic Windows 11 Desktop + Real Morphing Island + Live Transparent Screen Canvas */}
        <WindowsIslandStage />

        {/* Editorial Capabilities Strip */}
        <HighlightsStrip />

        {/* Unified Single-Brand Animated Use-Case Showcase + Download */}
        <UseCaseShowcase release={release} />

        {/* Matching Single-Theme FAQ */}
        <FaqSection />
      </main>

      <Footer release={release} />
    </>
  );
}
