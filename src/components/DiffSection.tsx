"use client";

import { Check, X } from "lucide-react";

const WITHOUT_ISLAND = [
  "Endless Alt+Tab switching between Spotify, notes, and folders",
  "Heavy Electron overlays eating 500MB+ RAM in the background",
  "Taking screenshots, saving files, and pasting them into AI chat",
  "Zero privacy masking when sharing your screen with AI",
];

const WITH_ISLAND = [
  "Hover the top edge of your screen for instant media, notes & shelf",
  "Lightweight native .NET 9 WPF — fast, crisp, zero Electron bloat",
  "Press Ctrl+Shift+D to draw directly on screen & let Gemini reply",
  "Automatic DPAPI local encryption & sensitive-window blackout",
];

export function DiffSection() {
  return (
    <section className="mx-auto max-w-[980px] px-4 pb-16 pt-6">
      <div className="mb-10 text-center">
        <div className="mb-3 inline-flex -rotate-1 cursor-pointer select-none items-center gap-2 rounded-full border-2 border-[#141414] bg-[#bae6fd] px-3.5 py-1 text-[11.5px] font-extrabold uppercase tracking-wider text-[#141414] shadow-[3px_3px_0_#141414] transition-transform hover:rotate-1">
          <img src="/logo.png" alt="" className="h-4 w-4 rounded-full border border-[#141414]" />
          <span>Before vs. After</span>
        </div>
        <h2 className="mx-auto mb-2 max-w-[720px] text-[clamp(28px,4.2vw,40px)] font-extrabold leading-[1.08] tracking-[-0.04em] text-[#141414]">
          See the difference on Windows
        </h2>
        <p className="mx-auto max-w-[600px] text-[15px] text-[#4a4a4a]">
          Replace scattered tools with one tactile, screen-aware command center.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Without Island */}
        <div className="rounded-[20px] border-[2.5px] border-[#141414] bg-[#efeae0] p-6 shadow-[5px_5px_0_#141414]">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border-2 border-[#141414] bg-[#fffdf8] px-3 py-1 text-[12px] font-black uppercase text-[#141414] shadow-[2px_2px_0_#141414]">
            <X className="h-3.5 w-3.5 text-[#d92b4b]" />
            <span>Without Island</span>
          </div>
          <ul className="space-y-3 text-[14px] font-medium text-[#3a3a3c]">
            {WITHOUT_ISLAND.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#141414] bg-[#fbcfe8]">
                  <X className="h-3 w-3 text-[#141414]" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* With Island */}
        <div className="relative rounded-[20px] border-[2.5px] border-[#141414] bg-[#fffdf8] p-6 shadow-[6px_6px_0_#141414]">
          <div className="zine-tape -top-3 right-6 rotate-2" />
          <div className="mb-4 flex items-center justify-between">
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#141414] bg-[#a7f3d0] px-3 py-1 text-[12px] font-black uppercase text-[#141414] shadow-[2px_2px_0_#141414]">
              <Check className="h-3.5 w-3.5 text-[#141414]" />
              <span>With Island</span>
            </div>
            <span className="inline-flex animate-bounce items-center rounded-full border-2 border-[#141414] bg-[#ffb800] px-2.5 py-0.5 text-[10.5px] font-black uppercase text-[#141414] shadow-[2px_2px_0_#141414]">
              +100% XP
            </span>
          </div>
          <ul className="space-y-3 text-[14px] font-semibold text-[#141414]">
            {WITH_ISLAND.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#141414] bg-[#a7f3d0]">
                  <Check className="h-3 w-3 text-[#141414]" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
