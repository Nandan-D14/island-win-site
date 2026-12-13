"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "Is Island really free for Windows?",
    a: "Yes. Island is 100% free to download and runs on a Bring-Your-Own-Key (BYOK) model using a free Gemini API key from Google AI Studio, encrypted locally with Windows DPAPI.",
  },
  {
    q: "How does the Transparent Screen Canvas work?",
    a: "Press Ctrl + Shift + D to toggle Draw mode across your Windows screen. Sketch with Pen, Highlighter, Arrow, or Box—Gemini sees your screen and drawings composited together. When Gemini draws explanations back, the overlay runs in click-through mode so you can keep working in apps underneath.",
  },
  {
    q: "What does the Antigravity Cloud Agent do inside Island?",
    a: "For heavy multi-step work like exact loan/finance math, analyzing CSV/JSON/PDF files from Downloads, or writing and testing Python code, Island delegates to Google's Antigravity Managed Agent inside a secure remote Linux sandbox and notifies you on the Island pill when verified results are ready.",
  },
  {
    q: "Where is Gemini Decision 1 used?",
    a: "Gemini Decision 1 returns calibrated probabilities with 0 output tokens. Island uses it for visual screen watching (watch_until), letting urgent OTPs and meeting alerts break through Focus/DND while holding promos, and screening untrusted web/clipboard text for prompt injections.",
  },
  {
    q: "How does Island protect my privacy?",
    a: "Password managers, banking windows, and Incognito/InPrivate tabs are automatically blacked out before any screenshot ever leaves your PC. Risky actions like terminal commands or closing apps show an Allow / Deny approval card right inside the Island pill.",
  },
  {
    q: "How do automatic updates work?",
    a: "Island checks https://island-desktop.pages.dev/latest.json once a day. When a newer release is posted, it verifies the SHA-256 checksum and ProductVersion before replacing your installed binary cleanly in one click.",
  },
];

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-[980px] px-4 pb-16 text-center">
      <div className="mb-3 inline-flex -rotate-2 cursor-pointer select-none items-center gap-2 rounded-full border-2 border-[#141414] bg-[#ddd6fe] px-3.5 py-1 text-[11.5px] font-extrabold uppercase tracking-wider text-[#141414] shadow-[3px_3px_0_#141414] transition-transform hover:rotate-2">
        <img src="/logo.png" alt="" className="h-4 w-4 rounded-full border border-[#141414]" />
        <span className="h-2 w-2 animate-pulse rounded-full bg-[#d92b4b]" />
        <span>Quest Log · FAQ</span>
      </div>
      <h2 className="faq-heading mb-10 text-center text-[clamp(48px,6.5vw,76px)] font-normal leading-none tracking-[-0.05em] text-white">
        FAQ
      </h2>

      <div className="flex flex-col gap-3.5 text-left">
        {FAQS.map((item, idx) => {
          const isOpen = openIdx === idx;
          const badgeColors = [
            "bg-[#ffb800]",
            "bg-[#a7f3d0]",
            "bg-[#ddd6fe]",
            "bg-[#fed7aa]",
            "bg-[#fbcfe8]",
            "bg-[#bae6fd]",
          ];
          const badgeBg = badgeColors[idx % badgeColors.length];
          return (
            <div
              key={item.q}
              data-open={isOpen}
              className={`faq-card rounded-[16px] border-2 border-[#141414] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 ${
                isOpen
                  ? "bg-[#fffdf8] shadow-[6px_6px_0_#141414]"
                  : "bg-[#fffdf8]/90 shadow-[4px_4px_0_#141414]"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-[15.5px] font-bold text-[#141414]"
              >
                <span className="flex items-center gap-3.5">
                  <span
                    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#141414] text-[11px] font-black text-[#141414] shadow-[2px_2px_0_#141414] ${badgeBg}`}
                  >
                    0{idx + 1}
                  </span>
                  <span>{item.q}</span>
                </span>
                <span
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-[#141414] shadow-[2px_2px_0_#141414] transition-transform duration-300 ${
                    isOpen ? "rotate-180 bg-[#ffb800]" : "bg-[#fffdf8]"
                  }`}
                >
                  <ChevronDown className="h-4 w-4 text-[#141414]" />
                </span>
              </button>
              <div
                className="grid transition-[grid-template-rows] duration-300 ease-out"
                style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-5 text-[14.5px] leading-[1.6] text-[#989ba8]">{item.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
