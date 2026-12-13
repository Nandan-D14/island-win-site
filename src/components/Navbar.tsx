"use client";

import { Download } from "lucide-react";
import type { ReleaseManifest } from "@/lib/release";

function WinIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
      <path d="M0 0h7.5v7.5H0V0zm8.5 0H16v7.5H8.5V0zM0 8.5h7.5V16H0V8.5zm8.5 0H16V16H8.5V8.5z" />
    </svg>
  );
}

export function Navbar({
  release,
  onOpenPricing,
}: {
  release: ReleaseManifest;
  onOpenPricing?: () => void;
}) {
  return (
    <header className="sticky top-0 z-50 h-0">
      <div className="relative mx-auto flex max-w-[1160px] items-center justify-center px-4 pt-5">
        {/* Centered floating Liquid Glass nav pill */}
        <nav className="island-glass relative flex items-center gap-4 overflow-hidden rounded-full px-3.5 py-2 sm:gap-6 sm:px-5">
          <a href="#" className="flex items-center gap-2.5 text-[14.5px] font-bold tracking-tight text-[#1c1c1e]">
            <img src="/logo.png" alt="Island" className="h-7 w-7 rounded-full ring-1 ring-[#ad314d]/25" />
            <span>Island</span>
          </a>

          <div className="hidden items-center gap-5 text-[13.5px] font-medium text-[#4a4a4a] sm:flex">
            <a href="#live-demo" className="transition hover:text-[#111111]">Interactive Demo</a>
            <a href="#use-cases" className="transition hover:text-[#111111]">Use Cases</a>
            <a href="#privacy" className="transition hover:text-[#111111]">Safety</a>
            <a href="#faq" className="transition hover:text-[#111111]">FAQ</a>
            {onOpenPricing && (
              <button
                type="button"
                onClick={onOpenPricing}
                className="cursor-pointer rounded-full border border-[#141414] bg-[#ffb800] px-2.5 py-0.5 text-[12px] font-bold text-[#141414] shadow-[2px_2px_0_#141414] transition hover:-translate-y-0.5"
              >
                Free ($0)
              </button>
            )}
          </div>

          <a
            href="#download"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#141414] bg-[#d92b4b] px-4 py-1.5 text-[13px] font-bold !text-white shadow-[3px_3px_0_#141414] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#141414] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_#141414]"
          >
            <WinIcon className="h-3 w-3" />
            <span>Download</span>
            <Download className="h-3 w-3" />
          </a>
        </nav>
      </div>
    </header>
  );
}
