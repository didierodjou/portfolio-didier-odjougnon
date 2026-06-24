"use client";

import { motion } from "framer-motion";
import { journey } from "@/data/content";
import SectionHeading from "./SectionHeading";

export default function Journey() {
  return (
    <section id="parcours" className="relative px-6 py-14 sm:py-16 md:py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow={journey.eyebrow} title={journey.title} />

        <div className="mt-12 grid gap-8 md:grid-cols-[1.4fr_1fr]">
          {/* Carte diplôme principal */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="glass-panel glow-border rounded-2xl p-8"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span className="font-mono text-xs uppercase tracking-wider text-emerald-300">
                {journey.highlight.distinction}
              </span>
            </div>

            <h3 className="font-display text-2xl font-semibold text-slate-50">
              {journey.highlight.degree}
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              {journey.highlight.speciality}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-slate-500">
              <span className="text-cyan-400">{journey.highlight.period}</span>
              <span>·</span>
              <span>{journey.highlight.institution}</span>
              <span>·</span>
              <span>{journey.highlight.location}</span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-400">
              {journey.highlight.description}
            </p>

            <div className="mt-6 border-t border-slate-700/50 pt-5">
              <p className="font-display text-base font-medium text-slate-200">
                {journey.secondary.degree}
              </p>
              <p className="mt-1 font-mono text-xs text-slate-500">
                {journey.secondary.period} · {journey.secondary.institution}
              </p>
            </div>
          </motion.div>

          {/* Langues */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-panel rounded-2xl p-8"
          >
            <h4 className="font-mono text-xs uppercase tracking-wider text-slate-500">
              Langues de travail
            </h4>
            <ul className="mt-6 space-y-5">
              {journey.languages.map((lang) => (
                <li key={lang.name}>
                  <div className="mb-1.5 flex justify-between text-sm">
                    <span className="text-slate-300">{lang.name}</span>
                    <span className="font-mono text-xs text-slate-500">
                      {lang.level}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${lang.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-violet-500"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
