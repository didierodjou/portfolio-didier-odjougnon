import type { NextConfig } from "next";

/**
 * Déploiement statique (SSG) — deux cibles possibles, choisies automatiquement :
 *
 * 1) Vercel (par défaut) : ne définis pas de variable d'environnement
 *    particulière. Vercel détecte Next.js automatiquement et applique
 *    les headers de sécurité définis dans vercel.json.
 *
 * 2) GitHub Pages : le workflow .github/workflows/deploy.yml définit
 *    la variable d'environnement GITHUB_PAGES=true avant le build,
 *    ce qui active automatiquement `output: "export"` et le bon
 *    basePath/assetPrefix ci-dessous. Remplace "nom-du-repo" par le
 *    nom réel de ton repo (inutile si le repo s'appelle
 *    <ton-username>.github.io).
 *
 * Tu n'as donc plus besoin d'éditer ce fichier à la main entre les deux
 * cibles : la bonne config s'applique selon où le build est lancé.
 */
const repoName = "portfolio-didier-odjougnon";
const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  ...(isGithubPages && {
    output: "export" as const,
    basePath: `/${repoName}`,
    assetPrefix: `/${repoName}`,
  }),
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
