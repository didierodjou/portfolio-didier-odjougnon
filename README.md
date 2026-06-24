# Portfolio — Didier Odjougnon

Portfolio professionnel : Next.js (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion. Généré en site statique (SSG), pensé pour un déploiement gratuit sur **Vercel** ou **GitHub Pages**.

## 1. Lancer le projet en local

Prérequis : Node.js 18.18+ (recommandé : 20 LTS).

```bash
npm install
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000).

## 2. Build de production

```bash
npm run build
npm run start   # pour tester le build en local
```

`npm run build` a été vérifié sans erreur (compilation + TypeScript + lint) au moment de la livraison.

## 3. Déploiement

### Option A — Vercel (recommandé)

1. Pousse ce repo sur GitHub.
2. Importe le repo sur [vercel.com](https://vercel.com/new).
3. Vercel détecte Next.js automatiquement (aucune configuration manuelle requise).
4. Les headers de sécurité définis dans `vercel.json` (CSP, HSTS, X-Frame-Options, etc.) s'appliquent automatiquement.

### Option B — GitHub Pages (export statique pur)

1. Dans `next.config.ts`, décommente :
   ```ts
   output: "export",
   basePath: "/nom-de-ton-repo",
   assetPrefix: "/nom-de-ton-repo",
   ```
   (Omets `basePath`/`assetPrefix` si le repo s'appelle `<username>.github.io`.)
2. Build et exporte :
   ```bash
   npm run build
   ```
   Le site statique est généré dans `out/`.
3. Pousse le contenu de `out/` sur la branche `gh-pages` (ou configure une action GitHub Actions qui le fait automatiquement à chaque push).

   > Note : GitHub Pages ne supporte pas les headers HTTP personnalisés (CSP, HSTS...). Ces protections restent actives uniquement sur Vercel/Netlify/Cloudflare Pages.

## 4. Personnalisation du contenu

Tout le texte (nom, bio, expériences, projets, certifications...) est centralisé dans **`data/content.ts`**. Modifie ce fichier sans toucher aux composants.

### Remplacer l'avatar par ta photo

1. Place ta photo dans `public/` (ex. `public/avatar.jpg`).
2. Dans `components/Hero.tsx`, remplace `<Avatar size={170} />` par `<Avatar src="/avatar.jpg" size={170} />` (idem pour la version mobile dans le même fichier).

### Compléter les certifications

Dans `data/content.ts`, complète le tableau `certifications` : nom exact, organisme, année, et `verifyUrl` si tu as un lien de vérification de badge (Credly, etc.). Tant que `verifyUrl` est vide, la carte affiche "Lien de vérification à venir" plutôt qu'un lien cassé.

### Liens GitHub / LinkedIn

Dans `data/content.ts`, mets à jour `profile.socials.github` et `profile.socials.linkedin` avec tes vraies URLs.

## 5. Sécurité — choix faits dans ce projet

- **Pas de formulaire serveur** : le contact se fait via `mailto:` (lien direct + bouton), pertinent pour un site 100% statique sans backend à sécuriser/maintenir.
- **Headers de sécurité** (`vercel.json`) : CSP stricte, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, HSTS, `Referrer-Policy`, `Permissions-Policy`.
- **Aucune dépendance dynamique côté client non maîtrisée** : pas d'`eval`, pas d'injection HTML brute (`dangerouslySetInnerHTML`), tout le contenu vient de `data/content.ts` en TypeScript typé.
- **Dépendances** : `npm audit` ne signale que 2 vulnérabilités modérées transitives dans une dépendance interne de Next.js (`postcss`, via `node_modules/next/node_modules/postcss`), sans correctif disponible sans downgrade de Next. À surveiller lors des prochaines mises à jour de Next.js.

## 6. Structure des fichiers

```
app/
  layout.tsx        # polices (Space Grotesk, Inter, JetBrains Mono), métadonnées SEO
  page.tsx           # assemble toutes les sections
  globals.css        # tokens de couleur, grille réseau de fond, helpers glassmorphism
components/
  Header.tsx          # nav sticky avec menu mobile
  Hero.tsx            # section d'accueil
  Avatar.tsx          # avatar circulaire + halo animé (placeholder SVG remplaçable)
  TerminalHero.tsx    # terminal animé (élément signature)
  Journey.tsx         # parcours académique (diplôme DSTU mis en avant)
  Experience.tsx      # expériences professionnelles
  Expertise.tsx       # 3 domaines d'expertise
  Certifications.tsx  # grille de certifications
  Projects.tsx        # projets majeurs
  Labs.tsx            # plateformes d'entraînement (HTB, TryHackMe...)
  Contact.tsx         # contact + réseaux sociaux
  Footer.tsx
  BrandIcons.tsx       # icônes GitHub/LinkedIn (retirées de lucide-react récent, donc en SVG inline)
  SectionHeading.tsx   # titre de section réutilisable
  NetworkGrid.tsx      # fond grille réseau
data/
  content.ts          # TOUT le contenu texte du site, à éditer ici
vercel.json            # headers de sécurité pour déploiement Vercel
next.config.ts         # config build, avec instructions GitHub Pages en commentaire
```

## 7. À propos du projet "VPN sans IP externe"

Le contenu du portfolio décrit ce projet comme une réalisation académique (sujet de mémoire de fin d'études) sans détailler de mécanisme technique précis. C'est volontaire : un portfolio met en valeur la compétence et le contexte du projet, pas un mode d'emploi technique. Si tu veux ajouter plus de détails publics dessus (lien vers un repo GitHub, article de blog technique...), ajoute le lien dans `data/content.ts` plutôt que d'éditer les composants.
