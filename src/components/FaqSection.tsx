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
    <section id="faq" className="mx-auto max-w-[980px] px-4 pb-16">
      <h2 className="mb-10 text-center text-[clamp(48px,6.5vw,76px)] font-bold leading-none tracking-[-0.05em] text-white">
        FAQ
      </h2>

      <div className="flex flex-col gap-3">
        {FAQS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={item.q}
              className={`rounded-[20px] border transition-colors ${
                isOpen
                  ? "border-[#ff9f0a]/35 bg-[#151720]"
                  : "border-white/8 bg-[#12131a] hover:border-white/16 hover:bg-[#151720]"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left text-[15.5px] font-semibold text-white"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#ff9f0a] transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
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
