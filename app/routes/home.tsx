import type { Route } from "./+types/home";
import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { Projects } from "../components/Projects";
import { StackAndExperience } from "../components/StackAndExperience";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";
import { WhatsAppButton } from "../components/WhatsAppButton";
import { PROFILE } from "../data/portfolio";
import {
  buildClientConfirmationHtml,
  buildOwnerEmailHtml,
} from "../utils/emailTemplates";

const ALLOWED_PROJECT_TYPES = new Set([
  "Site vitrine",
  "Landing page",
  "Application Web",
  "E-commerce",
  "Dashboard",
  "Autre",
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function meta({}: Route.MetaArgs) {
  const title = `${PROFILE.name} — ${PROFILE.role}`;
  const description = PROFILE.subheadline;
  const ogImage = `${PROFILE.siteUrl}/og-image.png`;

  return [
    { title },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: PROFILE.siteUrl },
    { property: "og:type", content: "website" },
    { property: "og:locale", content: "fr_FR" },
    { property: "og:url", content: PROFILE.siteUrl },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:site_name", content: PROFILE.name },
    { property: "og:image", content: ogImage },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: title },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: ogImage },
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "Person",
        name: PROFILE.name,
        jobTitle: PROFILE.role,
        url: PROFILE.siteUrl,
        image: ogImage,
        email: `mailto:${PROFILE.email}`,
        sameAs: PROFILE.socials.map((s) => s.href),
      },
    },
  ];
}

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();

  // Honeypot anti-spam : les bots remplissent ce champ caché
  if (String(formData.get("website") || "").trim().length > 0) {
    return { ok: true, clientConfirmationSent: false };
  }

  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const rawType = String(formData.get("projectType") || "Site vitrine").trim();
  const projectType = ALLOWED_PROJECT_TYPES.has(rawType) ? rawType : "Autre";
  const message = String(formData.get("message") || "").trim();

  if (!name || !email || !message) {
    return { ok: false, error: "Veuillez remplir tous les champs requis." };
  }

  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    return { ok: false, error: "Veuillez saisir une adresse email valide." };
  }

  if (name.length > 100 || message.length > 3000) {
    return {
      ok: false,
      error: "Le nom ou le message dépasse la longueur maximale autorisée.",
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { ok: false, error: "Clé API Resend manquante sur le serveur." };
  }

  const fromAddress = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
  const payload = { name, email, projectType, message };

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: `Portfolio REBATI ABD <${fromAddress}>`,
      to: [PROFILE.email],
      reply_to: email,
      subject: `[Portfolio] ${projectType} — ${name}`,
      html: buildOwnerEmailHtml(payload),
      text: `Nom : ${name}\nEmail : ${email}\nType de projet : ${projectType}\n\nMessage :\n${message}`,
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    console.error("[Resend] Owner email failed:", response.status, errText);
    return {
      ok: false,
      error: "Impossible d'envoyer le message pour le moment. Réessayez ou écrivez par email.",
    };
  }

  let clientConfirmationSent = false;
  try {
    const clientRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `REBATI ABD <${fromAddress}>`,
        to: [email],
        reply_to: PROFILE.email,
        subject: `Confirmation de votre message — REBATI ABD`,
        html: buildClientConfirmationHtml(payload),
        text: `Bonjour ${name},\n\nVotre demande (${projectType}) a bien été reçue. Je vous répondrai rapidement.\n\nREBATI ABD`,
      }),
    });

    if (clientRes.ok) {
      clientConfirmationSent = true;
    } else {
      const errText = await clientRes.text().catch(() => "");
      console.warn(
        "[Resend] Client confirmation email skipped/failed:",
        clientRes.status,
        errText
      );
    }
  } catch (err) {
    console.warn("[Resend] Client confirmation error:", err);
  }

  return { ok: true, clientConfirmationSent };
}

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-neutral-100 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-neutral-950"
      >
        Aller au contenu principal
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Projects />
        <StackAndExperience />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
