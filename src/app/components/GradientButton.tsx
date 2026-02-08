"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface GradientButtonProps {
  text: string;
  href?: string;
}

export default function GradientButton({ text, href = "#" }: GradientButtonProps) {
  return (
    <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
      <Link
        href={href}
        className="inline-flex items-center justify-center px-8 py-4 rounded-xl 
        bg-linear-to-r from-cyan-400 via-purple-400 to-pink-500
        text-black font-semibold shadow-lg shadow-pink-500/30
        hover:shadow-cyan-500/40 transition"
      >
        {text}
      </Link>
    </motion.div>
  );
}
