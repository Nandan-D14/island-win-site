"use client";

import { Sparkles } from "lucide-react";

const SHOWCASE_SLOTS = [
  {
    tag: "01 · SCREEN CANVAS",
    title: "Draw & Annotate Live",
    caption: "Placeholder: Drop a screenshot or GIF of Ctrl+Shift+D in action.",
    bg: "bg-[#fef3c7]",
    rotate: "-rotate-1",
  },
  {
    tag: "02 · GEMINI VOICE",
    title: "Hands-Free AI",
    caption: "Placeholder: Drop a clip of Gemini Live answering with screen context.",
    bg: "bg-[#ddd6fe]",
    rotate: "rotate-1",
  },
  {
    tag: "03 · FILE SHELF",
    title: "Instant Drop Zone",
    caption: "Placeholder: Drop a preview of dragging files & notes into the Island.",
    bg: "bg-[#a7f3d0]",
    rotate: "-rotate-1",
  },
];

export function ShowcaseStrip() {
  return (
    <section className="mx-auto max-w-[980px] px-4 pb-16 pt-4">
      <div className="mb-10 text-center">
        <div className="mb-3 inline-flex rotate-1 cursor-pointer select-none items-center gap-2 rounded-full border-2 border-[#141414] bg-[#fbcfe8] px-3.5 py-1 text-[11.5px] font-extrabold uppercase tracking-wider text-[#141414] shadow-[3px_3px_0_#141414] transition-transform hover:-rotate-1">
          <Sparkles className="h-3.5 w-3.5 text-[#141414]" />
          <span>Visual Showcase</span>
        </div>
        <h2 className="mx-auto mb-2 max-w-[720px] text-[clamp(28px,4.2vw,40px)] font-extrabold leading-[1.08] tracking-[-0.04em] text-[#141414]">
          Present Island in Action
        </h2>
        <p className="mx-auto max-w-[580px] text-[15px] text-[#4a4a4a]">
          Ready-to-fill scrapbook frames for your screenshots, demo clips, or release highlights.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {SHOWCASE_SLOTS.map((slot) => (
          <div
            key={slot.tag}
            className={`relative rounded-[20px] border-[2.5px] border-[#141414] bg-[#fffdf8] p-4 shadow-[6px_6px_0_#141414] transition-transform hover:-translate-y-1 ${slot.rotate}`}
          >
            <div className="zine-tape -top-3 left-1/2 -translate-x-1/2 -rotate-2" />
            <div
              className={`mb-4 flex aspect-[16/10] items-center justify-center rounded-[14px] border-2 border-dashed border-[#141414]/45 ${slot.bg} p-4 text-center`}
            >
              <span className="text-[12px] font-bold uppercase tracking-wider text-[#141414]/70">
                Media Placeholder
              </span>
            </div>
            <span className="mb-1.5 inline-block rounded-full border border-[#141414] bg-[#f6f2e9] px-2.5 py-0.5 text-[10.5px] font-black uppercase tracking-wider text-[#141414]">
              {slot.tag}
            </span>
            <h3 className="mb-1 text-[17px] font-extrabold text-[#141414]">{slot.title}</h3>
            <p className="text-[13px] leading-snug text-[#4a4a4a]">{slot.caption}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
