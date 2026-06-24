"use client";

import { motion } from "framer-motion";
import { experiences } from "@/data/content";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="relative px-6 py-14 sm:py-16 md:py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Terrain"
          title="Expériences professionnelles"
        />

        <div className="mt-12 space-y-6 border-l border-slate-700/50 pl-8">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-panel relative rounded-2xl p-7"
            >
              <span className="absolute -left-[37px] top-8 h-3 w-3 rounded-full border-2 border-[#020617] bg-gradient-to-br from-cyan-400 to-violet-500" />

              <p className="font-mono text-xs uppercase tracking-wider text-cyan-400">
                {exp.period}
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold text-slate-50">
                {exp.title}
              </h3>
              <p className="text-sm text-slate-400">{exp.org}</p>

              <ul className="mt-4 space-y-2">
                {exp.points.map((point) => (
                  <li key={point} className="flex gap-2 text-sm text-slate-400">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-600" />
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
