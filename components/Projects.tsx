"use client";

import { motion } from "framer-motion";
import { Lock, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/content";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  return (
    <section id="projets" className="relative px-6 py-14 sm:py-16 md:py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Réalisations"
          title="Projets majeurs"
          description="Stack technique et angle sécurité pour chaque réalisation."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-panel glow-border group flex flex-col rounded-2xl p-7"
            >
              <div className="flex items-start justify-between">
                <h3 className="font-display text-lg font-semibold text-slate-50">
                  {project.title}
                </h3>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-600 transition-colors group-hover:text-cyan-400" />
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {project.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-slate-700/60 px-2.5 py-1 font-mono text-[11px] text-slate-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-start gap-2 border-t border-slate-700/50 pt-4">
                <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                <p className="font-mono text-xs leading-relaxed text-slate-500">
                  {project.securityFocus}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
