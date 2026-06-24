"use client";

import { motion } from "framer-motion";
import { ShieldCheck, KeyRound, Workflow } from "lucide-react";
import { expertise } from "@/data/content";
import SectionHeading from "./SectionHeading";

const icons = [ShieldCheck, KeyRound, Workflow];

export default function Expertise() {
  return (
    <section id="expertise" className="relative px-6 py-14 sm:py-16 md:py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Compétences"
          title="Domaines d'expertise"
          description="Trois axes complémentaires : protéger, chiffrer, automatiser en sécurité."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {expertise.map((item, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="glass-panel glow-border group rounded-2xl p-7"
              >
                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/15 to-violet-500/15">
                  <Icon className="h-5 w-5 text-cyan-400" strokeWidth={1.75} />
                </div>
                <h3 className="font-display text-lg font-semibold text-slate-50">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-slate-700/60 px-2.5 py-1 font-mono text-[11px] text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
