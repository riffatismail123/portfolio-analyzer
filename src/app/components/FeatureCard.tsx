"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: ReactNode;
}

export default function FeatureCard({
  title,
  description,
  icon,
}: FeatureCardProps) {
  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.05 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="rounded-2xl p-6 bg-white/10 backdrop-blur-xl 
      border border-white/20 text-white"
    >
      <div className="mb-4 w-12 h-12 flex items-center justify-center rounded-xl 
        bg-linear-to-br from-cyan-400 to-purple-500 text-black">
        {icon}
      </div>

      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-white/80">{description}</p>
    </motion.div>
  );
}
