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
    { name: "twitter:card", content: "summary" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "Person",
        name: PROFILE.name,
        jobTitle: PROFILE.role,
        url: PROFILE.siteUrl,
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
      <Navbar />
      <main>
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
