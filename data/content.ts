// Toutes les données de contenu du portfolio sont centralisées ici.
// Modifie ce fichier pour mettre à jour les textes sans toucher aux composants.

export const profile = {
  name: "Odjougnon Didier",
  role: "Ingénieur en Sécurité Informatique & Développeur DevSecOps",
  tagline: "Securing Infrastructures & Architecting Compliant Code.",
  bio: "Analyste SOC, pentester en évolution et développeur full-stack. Spécialisé dans la protection des infrastructures critiques, l'ingénierie cryptographique et le développement d'architectures résilientes. Mon objectif : allier culture offensive et rigueur défensive pour immuniser les systèmes face aux menaces modernes.",
  location: "Cotonou, Bénin",
  email: "odjougnondidier90@gmail.com",
  phones: ["+229 01 29 93 54 49", "+7 952 603 5212"],
  socials: {
    github: "https://github.com/",
    linkedin: "https://linkedin.com/in/odjou-didier",
  },
};

export const heroTerminalLines = [
  { prompt: "whoami", output: "didier.odjougnon — security engineer" },
  { prompt: "id -nG", output: "soc-analyst pentest-team devsecops" },
  { prompt: "status --check", output: "[OK] secure channel established" },
];

export const journey = {
  title: "Mon parcours",
  eyebrow: "Formation internationale",
  highlight: {
    degree: "Diplôme de Spécialiste en Sécurité Informatique",
    distinction: "Obtenu avec mention « Honneurs »",
    institution: "Université Technique d'État du Don (DSTU)",
    location: "Rostov-sur-le-Don, Russie",
    period: "2020 – 2026",
    speciality: "10.05.01 — Sécurité Informatique (Computer Security)",
    description:
      "Cinq années de cursus exigeant menées intégralement en russe dans un environnement technique international : cryptographie appliquée, protocoles de sécurité, architectures de systèmes défendus et mathématiques de la sécurité de l'information.",
  },
  secondary: {
    degree: "Diplôme en Administration des Systèmes d'Infocommunication",
    institution: "DSTU, Rostov-sur-le-Don, Russie",
    period: "2024",
  },
  languages: [
    { name: "Français", level: 90 },
    { name: "Anglais", level: 60 },
    { name: "Russe", level: 70 },
  ],
};

export const experiences = [
  {
    period: "Sept. 2025 – Nov. 2025",
    org: "Direction de l'Informatique — DSTU",
    title: "Stagiaire Ingénieur Cybersécurité & Réseaux",
    points: [
      "Maintenance du parc informatique et gestion des droits utilisateurs (Active Directory / Linux).",
      "Analyse de trafic via Wireshark et détection d'intrusions potentielles.",
      "Configuration de switchs/routeurs sous Cisco Packet Tracer et déploiement de services isolés via Docker.",
      "Développement de scripts Python pour automatiser sauvegardes et journaux d'événements.",
      "Gestion de configuration et documentation technique via GitLab.",
    ],
  },
  {
    period: "Avril 2023 – Mai 2023",
    org: "ROSATOM (Case Lab), Moscou, Russie — Hybride",
    title: "Spécialiste Support IT — Programme IT Marathon",
    points: [
      "Gestion et résolution d'incidents techniques (ticketing, diagnostic niveau 1 & 2).",
      "Optimisation des processus de support utilisateur.",
      "Distinction obtenue pour la gestion de cas IT complexes.",
    ],
  },
];

export const expertise = [
  {
    title: "Sécurité Défensive & SOC",
    description:
      "Surveillance et analyse de logs, hardening système Linux, détection d'intrusions et sécurisation des applications web.",
    tags: ["Wireshark", "Linux Hardening", "SIEM basics", "Web Security"],
  },
  {
    title: "Ingénierie Cyber & Cryptographie",
    description:
      "Conception d'outils cryptographiques, protocoles sécurisés et architectures d'authentification robustes.",
    tags: ["Cryptographie appliquée", "Protocoles sécurisés", "Auth & RBAC"],
  },
  {
    title: "DevSecOps & Pentest",
    description:
      "Conteneurisation, intégration continue sécurisée et apprentissage continu des méthodologies d'audit offensif.",
    tags: ["Docker", "CI/CD sécurisé", "Audit offensif"],
  },
];

export const certifications = [
  {
    name: "Critical Infrastructure Protection",
    issuer: "OPSWAT Academy",
    year: "2026",
    status: "obtenue" as const,
    verifyUrl: "",
  },
  {
    name: "AWS Certified Cloud Practitioner (CLF-C02)",
    issuer: "Amazon Web Services (AWS)",
    year: "En préparation",
    status: "en cours" as const, // Indique que tu te prépares activement
    verifyUrl: "", // 
    },
  {
    name: "Certification DevOps/CI-CD (003)",
    issuer: "HashiCorp",
    year: "En préparation",
    status: "en cours" as const,
    verifyUrl: "",
  },
];

export const projects = [
  {
    title: "Outil de Connexion VPN sans IP Externe",
    summary:
      "Projet académique de fin d'études (mention « excellent ») : conception d'un logiciel permettant d'établir des connexions VPN point à point sans dépendre d'une adresse IP publique externe, pour des scénarios réseau contraints.",
    stack: ["Python", "Cryptographie réseau", "Protocoles sécurisés"],
    securityFocus:
      "Canal chiffré de bout en bout, conçu pour limiter la surface d'exposition réseau.",
  },
  {
    title: "Microservice d'Identité Sécurisé",
    summary:
      "Système de gestion des accès et des identités basé sur des jetons JWT, avec contrôle d'accès strict basé sur les rôles (RBAC).",
    stack: ["JWT", "RBAC", "API sécurisée"],
    securityFocus: "Principe du moindre privilège appliqué à chaque rôle.",
  },
  {
    title: "Plateforme de Gestion Académique Full-Stack",
    summary:
      "Application web modulaire intégrant de fortes contraintes de sécurité (OWASP), isolation des données et protection des privilèges utilisateurs.",
    stack: ["Full-Stack", "OWASP", "Isolation des données"],
    securityFocus: "Conçue selon les principes de l'OWASP Top 10.",
  },
  {
    title: "Réseau Sécurisé Virtuel — Hackathon Spring 2023",
    summary:
      "Conception intégrale d'un réseau sécurisé virtuel incluant VPN, Firewall et DMZ, en équipe (« Heavy Hats »), lors du Hackathon Spring 2023 à Rostov-sur-le-Don.",
    stack: ["VPN", "Firewall", "DMZ"],
    securityFocus: "Architecture réseau segmentée par zones de confiance.",
  },
];

export const labs = [
  { name: "Hack The Box", note: "Entraînement offensif continu" },
  { name: "TryHackMe", note: "Labs guidés & CTF" },
  { name: "Environnements de lab personnels", note: "Réseaux virtualisés" },
];

export const skills = {
  "Administration Système": ["Linux (Ubuntu, CentOS)", "Windows Server", "Active Directory", "Virtualisation"],
  "Réseaux & Sécurité": ["Cisco (Packet Tracer, Config)", "Wireshark", "TCP/IP", "VPN", "Firewalling", "Audit"],
  "Développement": ["Python (Scripting & Auto)", "C#", "Java", "Bash", "SQL"],
  "DevOps & Outils": ["Docker", "Git (GitHub/GitLab)", "CI/CD basics"],
};
