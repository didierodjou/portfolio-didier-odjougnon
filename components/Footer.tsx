import { profile } from "@/data/content";

export default function Footer() {
  return (
    <footer className="relative border-t border-slate-800/60 px-6 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="font-mono text-xs text-slate-500">
          © {new Date().getFullYear()} {profile.name}. Tous droits réservés.
        </p>
        <p className="font-mono text-xs text-slate-600">
          Built with Next.js · Tailwind · Framer Motion
        </p>
      </div>
    </footer>
  );
}
