"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export default function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
    >
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
        {eyebrow}
      </span>
      <h2 className="mt-2 font-display text-3xl font-semibold text-slate-50 sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
          {description}
        </p>
      )}
    </motion.div>
  );
}
