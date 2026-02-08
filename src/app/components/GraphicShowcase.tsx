"use client";

import { motion } from "framer-motion";

export default function GraphicShowcase() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
      {/* Text */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl font-extrabold bg-clip-text text-transparent bg-linear-to-r from-cyan-300 to-pink-300">
          Visualize. Predict. Optimize.
        </h2>

        <p className="mt-6 text-white/90 text-lg">
          See your portfolio analytics displayed beautifully across devices —
          laptop and mobile — for insights anytime, anywhere.
        </p>
      </motion.div>

      {/* Brighter dashboard image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative flex justify-center"
      >
        {/* Glow behind */}
        <div className="absolute inset-0 bg-linear-to-r from-cyan-400 to-pink-500 blur-3xl opacity-30 rounded-3xl" />

        {/* NEW IMAGE (laptop + mobile) */}
        
        <img
        src="/portf-an.jpg"
         alt="Dashboard displayed on laptop and mobile devices"
        className="relative rounded-2xl shadow-2xl border border-white/20 w-full max-w-lg"/>

       
      </motion.div>
    </section>
  );
}
