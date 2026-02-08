"use client";

import { motion } from "framer-motion";
import { TrendingUp, AlertTriangle, PieChart } from "lucide-react";

const cards = [
  {
    title: "Expected Return",
    value: "12.8%",
    icon: TrendingUp,
    color: "from-green-400 to-emerald-600",
  },
  {
    title: "Risk Exposure",
    value: "Medium",
    icon: AlertTriangle,
    color: "from-yellow-400 to-orange-500",
  },
  {
    title: "Diversification",
    value: "82%",
    icon: PieChart,
    color: "from-cyan-400 to-blue-600",
  },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-indigo-900 to-purple-900 p-8 text-white">
      <h1 className="text-4xl font-bold mb-8 bg-clip-text text-transparent bg-linear-to-r from-cyan-300 to-pink-300">
        Portfolio Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {cards.map((card, i) => {
          const Icon = card.icon; // Use uppercase variable for component
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="rounded-2xl p-6 backdrop-blur-xl bg-white/10 border border-white/20 hover:scale-105 transition"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-linear-to-br ${card.color} flex items-center justify-center mb-4`}
              >
                <Icon className="text-white" />
              </div>
              <h2 className="text-lg text-white/80">{card.title}</h2>
              <p className="text-3xl font-extrabold">{card.value}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
