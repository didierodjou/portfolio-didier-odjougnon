"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const navItems = [
  { href: "#parcours", label: "Parcours" },
  { href: "#expertise", label: "Expertise" },
  { href: "#certifications", label: "Certifications" },
  { href: "#projets", label: "Projets" },
  { href: "#labs", label: "Labs" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-50 px-4 pt-4 sm:px-6">
      <nav className="glass-panel mx-auto flex max-w-5xl items-center justify-between rounded-2xl px-5 py-3">
        <a
          href="#"
          className="font-display text-sm font-semibold tracking-wide text-slate-100"
        >
         <span className="text-gradient"> D. ODJOUGNON</span>
        </a>

        {/* Nav desktop */}
        <ul className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="font-mono text-xs uppercase tracking-wider text-slate-400 transition-colors hover:text-cyan-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden rounded-full border border-cyan-500/40 px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-cyan-300 transition-colors hover:bg-cyan-500/10 md:inline-block"
        >
          Contact
        </a>

        {/* Bouton menu mobile */}
        <button
          onClick={() => setMenuOpen((open) => !open)}
          className="flex flex-col gap-1.5 p-2 md:hidden"
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={menuOpen}
        >
          <motion.span
            className="block h-[1.5px] w-5 bg-slate-300"
            animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 5 : 0 }}
          />
          <motion.span
            className="block h-[1.5px] w-5 bg-slate-300"
            animate={{ opacity: menuOpen ? 0 : 1 }}
          />
          <motion.span
            className="block h-[1.5px] w-5 bg-slate-300"
            animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -5 : 0 }}
          />
        </button>
      </nav>

      {/* Menu mobile déroulant */}
      <motion.div
        initial={false}
        animate={{ height: menuOpen ? "auto" : 0, opacity: menuOpen ? 1 : 0 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className="glass-panel mx-auto mt-2 max-w-5xl overflow-hidden rounded-2xl md:hidden"
      >
        <ul className="flex flex-col gap-1 p-4">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block py-2 font-mono text-sm uppercase tracking-wider text-slate-300 hover:text-cyan-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </motion.div>
    </header>
  );
}
