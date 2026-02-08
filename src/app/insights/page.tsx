"use client";

import { motion } from "framer-motion";

const insights = [
  "📈 AI predicts strong growth in your equity-heavy assets over the next 6 months.",
  "⚠ High concentration in tech sector increases volatility risk.",
  "🔁 Rebalancing could improve risk-adjusted returns by 18%.",
  "💡 Defensive assets can stabilize performance during market dips.",
];

export default function InsightsPage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-black via-purple-900 to-indigo-900 p-8 text-white">
      <h1 className="text-4xl font-bold mb-10 bg-clip-text text-transparent bg-linear-to-r from-pink-400 to-cyan-400">
        AI Insights
      </h1>

      <div className="space-y-6 max-w-3xl">
        {insights.map((text, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.2 }}
            className="p-6 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/15 transition"
          >
            {text}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
