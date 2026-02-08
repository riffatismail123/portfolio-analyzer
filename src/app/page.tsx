"use client";

import Hero from "./components/Hero";
import GraphicShowcase from "./components/GraphicShowcase";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Optional animated blobs on top of wallpaper */}
      <div className="absolute inset-0 opacity-30 blur-3xl">
        <div className="absolute top-10 left-10 w-72 h-72 bg-cyan-400 rounded-full animate-pulse" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-pink-400 rounded-full animate-ping" />
      </div>

      <main className="relative z-10 flex flex-col items-center justify-center">
        {/* Hero Section */}
        <Hero />

        {/* Graphic Presentation */}
        <GraphicShowcase />
      </main>
    </div>
  );
}
