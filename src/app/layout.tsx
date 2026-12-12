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
      <body className="site-theme selection:bg-[#ad314d]/20 selection:text-[#222222]">
        {children}
      </body>
    </html>
  );
}
