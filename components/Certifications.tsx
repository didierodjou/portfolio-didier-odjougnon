"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { certifications } from "@/data/content";
import SectionHeading from "./SectionHeading";

export default function Certifications() {
  return (
    <section id="certifications" className="relative px-6 py-14 sm:py-16 md:py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Accréditations"
          title="Certifications"
          description="Certifications industrielles acquises et en cours de préparation."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-panel glow-border flex flex-col rounded-2xl p-6"
            >
              <div className="flex items-start justify-between">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500/15 to-violet-500/15">
                  <Award className="h-5 w-5 text-violet-300" strokeWidth={1.75} />
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ${
                    cert.status === "obtenue"
                      ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                      : "border border-amber-500/30 bg-amber-500/10 text-amber-300"
                  }`}
                >
                  {cert.status}
                </span>
              </div>

              <h3 className="mt-4 font-display text-base font-semibold text-slate-50">
                {cert.name}
              </h3>
              <p className="mt-1 text-sm text-slate-400">{cert.issuer}</p>
              <p className="mt-3 font-mono text-xs text-slate-500">{cert.year}</p>

              {cert.verifyUrl ? (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-cyan-400 hover:text-cyan-300"
                >
                  Vérifier le badge <ExternalLink className="h-3 w-3" />
                </a>
              ) : (
                <span className="mt-4 inline-block font-mono text-xs text-slate-600">
                  Lien de vérification à venir
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
