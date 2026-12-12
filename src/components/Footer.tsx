"use client";

import type { ReleaseManifest } from "@/lib/release";

export function Footer({ release }: { release: ReleaseManifest }) {
  return (
    <footer className="mx-auto max-w-[980px] px-4 pb-20 pt-10">
      <div className="footer-panel mb-8 rounded-[20px] border-[2.5px] border-[#141414] bg-[#fffdf8] px-6 pb-8 pt-8 shadow-[6px_6px_0_#141414] sm:px-8 sm:pb-10 sm:pt-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-4">
          <div className="sm:col-span-1">
            <div className="mb-3 flex items-center gap-2.5 text-[15px] font-bold text-white">
              <img src="/logo.png" alt="Island" className="h-7 w-7 rounded-full ring-1 ring-[#ff9f0a]/45" />
              <span>Island</span>
            </div>
            <p className="text-[13px] leading-relaxed text-[#7c8090]">
              Native WPF Liquid Glass Dynamic Island &amp; Gemini companion built exclusively for Windows 10 &amp; 11.
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-[13.5px] font-semibold text-white">Product</h4>
            <ul className="space-y-2 text-[13.5px] text-[#7c8090]">
              <li><a href="#live-demo" className="transition hover:text-white">Windows 11 Demo</a></li>
              <li><a href="#use-cases" className="transition hover:text-white">Use Cases</a></li>
              <li><a href="#privacy" className="transition hover:text-white">Privacy &amp; Safety</a></li>
              <li><a href="#faq" className="transition hover:text-white">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-[13.5px] font-semibold text-white">AI Capabilities</h4>
            <ul className="space-y-2 text-[13.5px] text-[#7c8090]">
              <li><a href="#live-demo" className="transition hover:text-white">Transparent Screen Canvas</a></li>
              <li><a href="#live-demo" className="transition hover:text-white">Gemini Live Voice</a></li>
              <li><a href="#use-cases" className="transition hover:text-white">Antigravity Cloud Agent</a></li>
              <li><a href="#use-cases" className="transition hover:text-white">Gemini Decision 1</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-[13.5px] font-semibold text-white">Releases</h4>
            <ul className="space-y-2 text-[13.5px] text-[#7c8090]">
              <li><a href={release.url} className="transition hover:text-[#ffbf52]">Download v{release.version}</a></li>
              <li><a href="/latest.json" className="transition hover:text-white">latest.json Manifest</a></li>
              <li><a href="#download" className="transition hover:text-white">SHA-256 Checksum</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="text-center text-[12.5px] text-[#626573]">
        © {new Date().getFullYear()} Island for Windows · Native .NET 9 WPF · Hosted on Cloudflare Pages
      </div>
    </footer>
  );
}
