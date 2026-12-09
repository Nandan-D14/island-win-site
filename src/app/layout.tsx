import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Island — The Liquid Glass AI Companion for Windows 11",
  description:
    "Native WPF Dynamic Island for Windows 10 & 11. Hover to control media, notes, file shelf, and talk to Gemini Live, draw on a transparent Screen Canvas, or run tasks in the Antigravity Cloud Sandbox.",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body className="bg-[#0a0b0f] text-white selection:bg-[#ff9f0a]/30 selection:text-white">
        {/* Subtle single-brand warm ambient top glow echoing the cat logo */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[560px]"
          style={{
            background:
              "radial-gradient(55% 65% at 50% -10%, rgba(255, 159, 10, 0.11), transparent 72%)",
          }}
        />
        {children}
      </body>
    </html>
  );
}
