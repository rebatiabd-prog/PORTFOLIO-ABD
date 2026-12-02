# Portfolio — REBATI ABD

Portfolio personnel de **REBATI ABD**, Développeur Web Full-Stack & AI.

- **Site en ligne :** https://portfolio-rebatiabd-abderrahmane-s-projects2.vercel.app
- **Contact :** rebatiabderrahmane@gmail.com

## Stack technique

- **Framework :** React 19 + React Router (SSR)
- **Style :** Tailwind CSS v4
- **Langage :** TypeScript (mode `strict`)
- **Icônes :** Lucide React + monogramme vectoriel sur mesure (`RA | REBATI ABD`)
- **Emails :** API Resend (notification propriétaire + confirmation client HTML)
- **Déploiement :** Vercel (`@vercel/react-router`)

## Structure du projet

```text
app/
├── components/        # Navbar, Hero, Projects, StackAndExperience, Contact, Footer, WhatsAppButton, BrandLogo
├── data/              # portfolio.ts (profil, projets, stack, expériences)
├── routes/            # home.tsx (page principale + action Resend)
└── utils/             # emailTemplates.ts (templates HTML d'emails)
public/
├── brand/             # Déclinaisons SVG du logo (dark, light, transparent, icônes)
├── projects/          # Captures optimisées des projets
├── favicon.svg
├── og-image.png       # Aperçu Open Graph 1200×630
├── robots.txt
└── sitemap.xml
```

## Développement local

```bash
npm install
npm run dev
```

### Variables d'environnement (`.env`)

```env
RESEND_API_KEY=re_xxxxxxxxx
# Optionnel : adresse d'envoi après vérification de domaine sur Resend
RESEND_FROM_EMAIL=contact@tondomaine.com
```

## Vérification & Build

```bash
npm run typecheck
npm run build
```
