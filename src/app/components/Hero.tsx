"use client";

import { motion } from "framer-motion";
import { Brain, TrendingUp, ShieldCheck } from "lucide-react";
import GradientButton from "./GradientButton";

export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-6 pt-32 pb-24 grid md:grid-cols-2 gap-16 items-center">
      
      {/* Text side */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl md:text-7xl font-extrabold 
        bg-clip-text text-transparent 
        bg-linear-to-r from-cyan-300 via-pink-300 to-yellow-200">
          Smart Portfolio Analyzer
        </h1>

        <p className="mt-6 text-lg text-white/90">
          AI-powered analytics to visualize investments, detect trends,
          and predict future performance.
        </p>

        <div className="mt-10 flex gap-6 flex-wrap">
          <GradientButton text="📊 Explore Dashboard" href="/dashboard" />
          <GradientButton text="🤖 AI Insights" href="/insights" />
        </div>
      </motion.div>

      {/* Graphic side */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative"
      >
        {/* Glow behind image */}
        <div className="absolute inset-0 bg-linear-to-r from-cyan-400 to-purple-500 blur-3xl opacity-30 rounded-full" />

        {/* Image (replaced next/image with plain img) */}
        <img
         
           src="https://images.unsplash.com/photo-1551288049-bebda4e38f71"
          alt="Finance analytics"
          className="relative rounded-3xl shadow-2xl border border-white/20 w-full max-w-150"
        />

        {/* Floating icons */}
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ repeat: Infinity, duration: 4 }}
          className="absolute -top-6 -left-6 p-4 bg-white/10 backdrop-blur-xl rounded-xl"
        >
          <Brain />
        </motion.div>

        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="absolute bottom-10 -right-6 p-4 bg-white/10 backdrop-blur-xl rounded-xl"
        >
          <TrendingUp />
        </motion.div>

        <div className="absolute top-1/2 -right-10 p-4 bg-white/10 backdrop-blur-xl rounded-xl">
          <ShieldCheck />
        </div>
      </motion.div>
    </section>
  );
}
