export interface Project {
  id: string;
  title: string;
  category: "Site Vitrine" | "Applications Web" | "Design Systems" | "Outils";
  year: string;
  image?: string;
  summary: string;
  problem: string;
  solution: string;
  impact: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company?: string;
  location: string;
  description: string;
  highlights: string[];
}

export interface StackCategory {
  title: string;
  description: string;
  items: { name: string; context: string }[];
}

export const PROFILE = {
  name: "REBATI ABD",
  handle: "REBATI ABD",
  role: "Développeur Web Full-Stack & AI",
  location: "Algérie — Remote",
  availability: "Disponible pour de nouveaux projets",
  email: "rebatiabderrahmane@gmail.com",
  whatsapp: {
    phone: "213555344665",
    message: "Bonjour REBATI ABD, je vous contacte depuis votre portfolio au sujet d'un projet.",
  },
  headline:
    "Je conçois et développe des applications web rapides, accessibles et maintenables.",
  subheadline:
    "Spécialisé en React, TypeScript et architecture front-end. J'aide les équipes produit à transformer des besoins complexes en interfaces claires, mesurables et durables.",
  socials: [
    { label: "GitHub", href: "https://github.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "X / Twitter", href: "https://x.com" },
  ],
};

export const PROJECTS: Project[] = [
  {
    id: "neqqua",
    title: "Neqqua Nettoyage",
    category: "Site Vitrine",
    year: "2026",
    image: "/projects/neqqua.png",
    summary:
      "Site vitrine et réservation en ligne pour une entreprise de nettoyage à domicile en Essonne (91).",
    problem:
      "Présenter clairement les prestations et formules tarifaires tout en facilitant la prise de rendez-vous et la demande de devis sur mobile comme sur ordinateur.",
    solution:
      "Conception d'un site moderne avec hero vidéo plein écran, carte Google Maps interactive par commune, sélection dynamique de créneaux via API et contact direct WhatsApp.",
    impact: [
      "Site en ligne en production sur neqqua.fr",
      "Zone d'intervention interactive (26 communes de l'Essonne) et créneaux dynamiques",
      "Parcours de conversion multicanal (formulaire de devis, appel direct, WhatsApp)",
    ],
    stack: ["React", "Vite", "Tailwind CSS", "API Créneaux", "Google Maps", "Stripe"],
    liveUrl: "https://neqqua.fr",
  },
];

export const STACK_CATEGORIES: StackCategory[] = [
  {
    title: "Front-end & UI",
    description:
      "Interfaces réactives, typées et accessibles, pensées pour durer.",
    items: [
      { name: "React 19 / Next.js", context: "Architecture composants & SSR" },
      { name: "TypeScript", context: "Typage strict de bout en bout" },
      { name: "Tailwind CSS", context: "Design systems & tokens sémantiques" },
      { name: "Accessibilité (WCAG)", context: "Navigation clavier & lecteurs d'écran" },
    ],
  },
  {
    title: "Back-end & Données",
    description:
      "APIs robustes, schémas relationnels propres et gestion d'état serveur.",
    items: [
      { name: "Node.js / Express", context: "Services REST & webhooks" },
      { name: "PostgreSQL", context: "Modélisation & requêtes optimisées" },
      { name: "TanStack Query", context: "Cache, synchronisation & optimistic UI" },
      { name: "REST & GraphQL", context: "Contrats d'API & validation Zod" },
    ],
  },
  {
    title: "Qualité & Outils",
    description:
      "Automatisation, mesure de performance et déploiement continu.",
    items: [
      { name: "Vite / Vitest", context: "Builds rapides & tests unitaires" },
      { name: "Playwright", context: "Tests end-to-end critiques" },
      { name: "GitHub Actions", context: "CI/CD & contrôles qualité" },
      { name: "Figma", context: "Collaboration design & handoff précis" },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: "2026 — Présent",
    role: "Développeur Web Full-Stack & IA",
    company: "Indépendant",
    location: "Algérie / Remote",
    description:
      "Intégration d'APIs et de workflows d'intelligence artificielle au sein d'applications web modernes pour accélérer la livraison et enrichir l'expérience utilisateur.",
    highlights: [
      "Intégration d'APIs IA (Gemini, OpenAI) et automatisations dans des apps React & Node.js",
      "Développement assisté par l'IA : prototypage rapide, revue de code et finition UI/UX",
    ],
  },
  {
    period: "2025 — Présent",
    role: "Développeur Web Full-Stack",
    company: "Indépendant",
    location: "Algérie / Remote",
    description:
      "Développement et intégration d'applications web avec un focus sur la performance, l'ergonomie et la qualité du code.",
    highlights: [
      "Architecture front-end moderne avec React, TypeScript et Tailwind CSS",
      "Intégration d'interfaces responsives adaptées mobile et desktop",
    ],
  },
  {
    period: "2025 — Présent",
    role: "Développeur Web & Créateur de contenu",
    company: "Indépendant",
    location: "Algérie / Remote",
    description:
      "Création d'interfaces sur mesure, de prototypes produits et partage de projets et de bonnes pratiques autour du développement web.",
    highlights: [
      "Prototypage et intégration d'interfaces modernes orientées produit",
      "Veille continue sur React, TypeScript, design systems et outils IA",
    ],
  },
];
