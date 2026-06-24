import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Didier Odjougnon — Ingénieur en Sécurité Informatique & DevSecOps",
  description:
    "Analyste SOC, pentester en évolution et développeur full-stack. Spécialisé en cryptographie appliquée, hardening système et architectures résilientes.",
  keywords: [
    "cybersécurité",
    "DevSecOps",
    "pentest",
    "SOC",
    "ingénieur sécurité informatique",
    "Didier Odjougnon",
  ],
  authors: [{ name: "Didier Odjougnon" }],
  openGraph: {
    title: "Didier Odjougnon — Ingénieur en Sécurité Informatique",
    description: "Sécuriser les infrastructures, concevoir du code conforme.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#020617] text-slate-200 font-body">
        {children}
      </body>
    </html>
  );
}
