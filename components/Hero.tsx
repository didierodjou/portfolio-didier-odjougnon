"use client";

import { motion } from "framer-motion";
import Avatar from "./Avatar";
import TerminalHero from "./TerminalHero";
import { profile } from "@/data/content";

export default function Hero() {
  return (
    <section className="relative px-6 py-16 sm:py-20 md:py-24">
      <div className="mx-auto grid w-full max-w-5xl gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-12">
        {/* Texte */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 flex justify-center md:hidden"
          >
            <Avatar size={108} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center font-mono text-xs uppercase tracking-[0.2em] text-cyan-400 md:text-left"
          >
            {profile.location} · disponible pour missions
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-3 text-center font-display text-4xl font-semibold leading-tight text-slate-50 sm:text-5xl md:text-left"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-2 text-center text-lg text-slate-300 sm:text-xl md:text-left"
          >
            {profile.role}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-4 text-center font-display text-xl font-medium text-gradient sm:text-2xl md:text-left"
          >
            {profile.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-5 max-w-xl text-center text-sm leading-relaxed text-slate-400 sm:text-base md:mx-0 md:text-left"
          >
            {profile.bio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start"
          >
            <a
              href="#projets"
              className="rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 px-6 py-2.5 text-sm font-semibold text-slate-950 transition-transform hover:scale-[1.03]"
            >
              Voir mes projets
            </a>
            <a
              href="#contact"
              className="glass-panel glow-border rounded-full px-6 py-2.5 text-sm font-semibold text-slate-200"
            >
              Me contacter
            </a>
          </motion.div>

          {/* Terminal mobile : après les CTA, en clôture du hero plutôt qu'en interruption du flux de lecture */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="mt-10 flex justify-center md:hidden"
          >
            <TerminalHero />
          </motion.div>
        </div>

        {/* Avatar + terminal, colonne droite desktop uniquement */}
        <div className="hidden flex-col items-center gap-10 md:flex">
          <Avatar size={170} />
          <TerminalHero />
        </div>
      </div>
    </section>
  );
}
