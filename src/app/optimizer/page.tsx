"use client";

import { motion } from "framer-motion";

const strategies = [
  {
    title: "Reduce Volatility",
    desc: "Shift 10% from high-risk assets into bonds or ETFs.",
  },
  {
    title: "Maximize Growth",
    desc: "Increase exposure to emerging markets and AI-driven sectors.",
  },
  {
    title: "Balance Allocation",
    desc: "Rebalance quarterly to maintain optimal diversification.",
  },
];

export default function OptimizerPage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-800 via-purple-800 to-pink-700 p-8 text-white">
      <h1 className="text-4xl font-bold mb-10 bg-clip-text text-transparent bg-linear-to-r from-yellow-300 to-cyan-300">
        Portfolio Optimizer
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {strategies.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.2 }}
            className="rounded-2xl p-6 bg-white/10 backdrop-blur-xl border border-white/20 hover:scale-105 transition"
          >
            <h2 className="text-xl font-semibold mb-2">{s.title}</h2>
            <p className="text-white/80">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
