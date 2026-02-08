"use client";

import "./globals.css";
import Navbar from "./components/Navbar";
import AnimatedWallpaper from "./components/AnimatedWallpaper";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="relative min-h-screen overflow-x-hidden text-white bg-slate-900">
        {/* Animated wallpaper background */}
        <AnimatedWallpaper />

        {/* Navbar */}
        <Navbar />

        {/* Floating name badge top-left */}
       <div className="fixed top-4 left-4 z-50 px-4 py-2 bg-white/10 backdrop-blur-lg rounded-xl shadow-lg border border-white/20 font-semibold text-sm hover:scale-105 transition-transform">
  💻 <span className="bg-clip-text text-transparent bg-linear-to-r from-cyan-400 via-pink-400 to-yellow-300">
        Digitalized by Riffat Ismail
      </span>
</div>


        {/* Main page content */}
        <main className="relative z-10 pt-24">{children}</main>
      </body>
    </html>
  );
}
