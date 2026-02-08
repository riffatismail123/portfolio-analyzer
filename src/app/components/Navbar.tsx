"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const links = [
  { name: "Home", href: "/" },
  { name: "Dashboard", href: "/dashboard" },
  { name: "Insights", href: "/insights" },
  { name: "Optimizer", href: "/optimizer" },
];

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 
                 backdrop-blur-xl bg-white/40 border border-white/50
                 rounded-2xl px-8 py-4 flex gap-8"
    >
      {links.map((link) => (
        <Link
          key={link.name}
          href={link.href}
          className="font-medium hover:text-cyan-300 transition"
        >
          {link.name}
        </Link>
      ))}
    </motion.nav>
  );
}
