"use client";

import { motion } from "framer-motion";
import { Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { profile } from "@/data/content";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  return (
    <section id="contact" className="relative px-6 py-14 sm:py-16 md:py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Restons en contact"
          title="Contact"
          description="Disponible pour des missions en sécurité défensive, DevSecOps ou développement sécurisé."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="glass-panel glow-border mt-12 rounded-2xl p-8 sm:p-10"
        >
          <div className="flex flex-col items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="flex items-center gap-2 text-sm text-slate-400">
                <MapPin className="h-4 w-4 text-cyan-400" />
                {profile.location}
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-3 inline-block font-display text-xl font-semibold text-slate-50 transition-colors hover:text-cyan-300 sm:text-2xl"
              >
                {profile.email}
              </a>
            </div>

            <a
              href={`mailto:${profile.email}?subject=Opportunité%20professionnelle`}
              className="shrink-0 rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-transform hover:scale-[1.03]"
            >
              <span className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                Envoyer un email
              </span>
            </a>
          </div>

          <div className="mt-8 flex gap-4 border-t border-slate-700/50 pt-6">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel glow-border flex h-11 w-11 items-center justify-center rounded-full"
              aria-label="Profil GitHub"
            >
              <GithubIcon className="h-5 w-5 text-slate-300" />
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel glow-border flex h-11 w-11 items-center justify-center rounded-full"
              aria-label="Profil LinkedIn"
            >
              <LinkedinIcon className="h-5 w-5 text-slate-300" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
