"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface AvatarProps {
  /** Renseigne ce chemin (ex: "/avatar.jpg") une fois ta photo ajoutée dans /public, puis ce composant basculera automatiquement sur next/image. */
  src?: string;
  alt?: string;
  size?: number;
}

/**
 * Avatar circulaire avec halo animé en arrière-plan.
 * Tant que `src` n'est pas fourni, affiche un placeholder SVG.
 * Pour ta photo : place le fichier dans /public (ex: /public/avatar.jpg)
 * puis appelle <Avatar src="/avatar.jpg" /> dans Hero.tsx.
 */
export default function Avatar({ src, alt = "Photo de profil", size = 200 }: AvatarProps) {
  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      {/* Halo lumineux animé */}
      <motion.div
        className="absolute inset-[-20%] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(6,182,212,0.35) 0%, rgba(139,92,246,0.25) 45%, transparent 70%)",
          filter: "blur(20px)",
        }}
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.7, 1, 0.7],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        aria-hidden="true"
      />

      {/* Anneau dégradé */}
      <div
        className="absolute inset-0 rounded-full p-[3px]"
        style={{
          background: "linear-gradient(135deg, #06b6d4, #8b5cf6)",
        }}
      >
        <div className="h-full w-full rounded-full bg-[#020617]" />
      </div>

      {/* Contenu : photo ou placeholder */}
      <div className="absolute inset-[6px] overflow-hidden rounded-full bg-[#0b1120]">
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            sizes={`${size}px`}
            className="object-cover"
            priority
          />
        ) : (
          <svg
            viewBox="0 0 200 200"
            className="h-full w-full"
            role="img"
            aria-label={alt}
          >
            <rect width="200" height="200" fill="#0b1120" />
            <circle cx="100" cy="78" r="34" fill="#1e293b" />
            <path
              d="M40 190c0-44 26.8-72 60-72s60 28 60 72"
              fill="#1e293b"
            />
            <circle cx="100" cy="78" r="34" fill="none" stroke="#334155" strokeWidth="1" />
          </svg>
        )}
      </div>
    </div>
  );
}
