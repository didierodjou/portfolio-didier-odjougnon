import type { NextConfig } from "next";

/**
 * Déploiement statique (SSG) — deux cibles possibles :
 *
 * 1) Vercel (recommandé) : laisse `output` commenté.
 *    Vercel détecte Next.js automatiquement et applique les headers
 *    de sécurité définis dans vercel.json.
 *
 * 2) GitHub Pages : décommente `output: "export"` ci-dessous et,
 *    si le repo n'est pas servi à la racine (ex: username.github.io/repo),
 *    renseigne aussi `basePath` et `assetPrefix` avec le nom du repo.
 *    GitHub Pages ne supporte pas les headers HTTP personnalisés ni
 *    l'optimisation d'image de next/image en mode export : `images.unoptimized`
 *    doit alors rester à `true`.
 */
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/portfolio-didier-odjougnon",
  assetPrefix: "/portfolio-didier-odjougnon",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
