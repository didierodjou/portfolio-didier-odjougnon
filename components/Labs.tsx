"use client";

import { motion } from "framer-motion";
import { Terminal, Flag, Boxes } from "lucide-react";
import { labs } from "@/data/content";
import SectionHeading from "./SectionHeading";

const icons = [Flag, Terminal, Boxes];

export default function Labs() {
  return (
    <section id="labs" className="relative px-6 py-14 sm:py-16 md:py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Entraînement continu"
          title="Labs & Continuous Training"
          description="Pratique régulière sur des plateformes d'entraînement offensif et défensif."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {labs.map((lab, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={lab.name}
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -3 }}
                className="glass-panel glow-border flex flex-col items-center gap-3 rounded-2xl p-7 text-center"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500/15 to-violet-500/15">
                  <Icon className="h-5 w-5 text-cyan-400" strokeWidth={1.75} />
                </div>
                <h3 className="font-display text-base font-semibold text-slate-50">
                  {lab.name}
                </h3>
                <p className="font-mono text-xs text-slate-500">{lab.note}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
