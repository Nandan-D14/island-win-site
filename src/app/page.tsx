"use client";

import { motion } from "framer-motion";
import { Download, Play } from "lucide-react";
import { useReleaseManifest } from "@/lib/release";
import { Navbar } from "@/components/Navbar";
import { WindowsIslandStage } from "@/components/WindowsIslandStage";
import { HighlightsStrip } from "@/components/HighlightsStrip";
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

  return (
    <>
      <Navbar release={release} />

      <main>
        {/* Clean Editorial Windows 11 Hero — One Cohesive Brand */}
        <section className="mx-auto max-w-[980px] px-4 pb-8 pt-[104px] text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#ff9f0a]/30 bg-[#12131a] px-3.5 py-1.5 text-[12.5px] font-medium text-[#d4d6e0]"
          >
            <img src="/logo.png" alt="Island" className="h-5 w-5 rounded-full" />
            <span>Built for Windows 10 &amp; 11</span>
            <span className="text-white/25">·</span>
            <span className="font-semibold text-[#ff9f0a]">v{release.version} Free</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="mx-auto mb-5 max-w-[840px] text-[clamp(44px,7.2vw,86px)] font-bold leading-[1.03] tracking-[-0.045em] text-white"
          >
            The AI Dynamic Island
            <br />
            for <span className="text-[#ff9f0a]">Windows 11</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="mx-auto mb-9 max-w-[630px] text-[clamp(16px,2vw,19px)] leading-[1.55] text-[#989ba8]"
          >
            Hover the top of your screen for media, notes, file shelf, and Gemini Live. Press{" "}
            <kbd className="font-mono-code rounded-md border border-white/15 bg-[#12131a] px-1.5 py-0.5 text-[13px] text-white">
              Ctrl+Shift+D
            </kbd>{" "}
            to draw on a transparent Screen Canvas, or offload code &amp; data to the Antigravity Cloud Sandbox.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="flex flex-wrap items-center justify-center gap-4 sm:gap-6"
          >
            <a
              href={release.url}
              className="inline-flex h-[48px] min-w-[210px] items-center justify-center gap-2.5 rounded-full bg-white px-6 text-[14.5px] font-bold text-[#0a0b0f] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
            >
              <WinIcon className="h-3.5 w-3.5" />
              <span>Download for Windows</span>
              <Download className="h-3.5 w-3.5" />
            </a>
            <a
              href="#live-demo"
              className="inline-flex h-[48px] min-w-[186px] items-center justify-center gap-2 rounded-full border border-dashed border-[#ff9f0a]/55 bg-[#ff9f0a]/[0.04] px-6 text-[14.5px] font-semibold text-white transition hover:bg-[#ff9f0a]/12 active:scale-[0.98]"
            >
              <Play className="h-3.5 w-3.5 fill-[#ff9f0a] text-[#ff9f0a]" />
              <span>Try Interactive Demo</span>
            </a>
          </motion.div>
        </section>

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
