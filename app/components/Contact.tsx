import { useState } from "react";
import { useFetcher } from "react-router";
import { ArrowUpRight, Check, Copy, Send } from "lucide-react";
import { PROFILE } from "../data/portfolio";
import { RevealHeading } from "./RevealHeading";

const PROJECT_TYPES = [
  "Site vitrine",
  "Landing page",
  "Application Web",
  "E-commerce",
  "Dashboard",
  "Autre",
] as const;

function SocialIcon({ label }: { label: string }) {
  const lower = label.toLowerCase();

  if (lower.includes("github")) {
    return (
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    );
  }

  if (lower.includes("linkedin")) {
    return (
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    );
  }

  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [projectType, setProjectType] = useState<(typeof PROJECT_TYPES)[number]>("Site vitrine");
  const [formKey, setFormKey] = useState(0);
  const [dismissedSuccess, setDismissedSuccess] = useState(false);
  const fetcher = useFetcher<{ ok: boolean; error?: string }>();

  const isSubmitting = fetcher.state !== "idle";
  const isSuccess = fetcher.data?.ok === true && !dismissedSuccess;
  const errorMessage = fetcher.data?.ok === false ? fetcher.data.error : null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback silencieux si le presse-papier est bloqué
    }
  };

  return (
    <div className="bg-[#111215]">
      <section id="contact" className="scroll-mt-24 rounded-t-3xl border-t border-neutral-800 bg-[#09090B]">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <RevealHeading className="text-[clamp(1.5rem,7vw,2.25rem)]! md:text-[clamp(1.45rem,3.3vw,2.45rem)]!">
              Discutons
              <br />
              de votre
              <br />
              projet
            </RevealHeading>

            <div className="mt-8 space-y-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-neutral-400">
                  Email direct
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="break-all font-mono text-sm font-medium text-neutral-100 underline decoration-neutral-700 underline-offset-4 transition-colors hover:decoration-neutral-300"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-live="polite"
                    className="inline-flex items-center gap-1.5 rounded-full border border-neutral-800 bg-neutral-900 px-3 py-1 font-mono text-xs text-neutral-300 transition-colors hover:border-neutral-700 hover:bg-neutral-800 hover:text-white"
                  >
                    {copied ? (
                      <>
                        <span>Copié</span>
                        <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        <span>Copier</span>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <p className="font-mono text-xs uppercase tracking-wider text-neutral-400">
                  Réseaux
                </p>
                <div className="mt-2 flex flex-wrap gap-4">
                  {PROFILE.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-neutral-300 transition-colors hover:text-white"
                    >
                      <SocialIcon label={social.label} />
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-neutral-500" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6 sm:p-8">
              {isSuccess ? (
                <div role="status" aria-live="polite" className="py-8 text-center">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-emerald-950 text-emerald-400">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-neutral-100">
                    Message envoyé
                  </h3>
                  <p className="mt-2 text-sm text-neutral-400">
                    Merci pour votre message, je vous répondrai rapidement à l&apos;adresse indiquée.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setDismissedSuccess(true);
                      setFormKey((prev) => prev + 1);
                    }}
                    className="btn-shimmer-secondary mt-6 px-4! py-2! text-xs!"
                  >
                    Envoyer un autre message
                  </button>
                </div>
              ) : (
                <fetcher.Form
                  key={formKey}
                  method="post"
                  onSubmit={() => setDismissedSuccess(false)}
                  className="space-y-5"
                >
                  <input type="hidden" name="projectType" value={projectType} />
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />
                  {errorMessage && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-900/60 bg-red-950/40 px-4 py-2.5 text-xs text-red-300"
                    >
                      {errorMessage}
                    </div>
                  )}
                  <div>
                    <span className="block text-xs font-medium text-neutral-300">
                      Type de projet
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {PROJECT_TYPES.map((type) => {
                        const active = projectType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setProjectType(type)}
                            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                              active
                                ? "bg-neutral-100 text-neutral-950"
                                : "border border-neutral-800 bg-neutral-950/60 text-neutral-400 hover:border-neutral-700 hover:text-neutral-200"
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-medium text-neutral-300"
                      >
                        Nom complet
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        maxLength={100}
                        autoComplete="name"
                        placeholder="Votre nom"
                        className="mt-1.5 w-full rounded-xl border border-neutral-800 bg-neutral-950/80 px-3.5 py-2.5 text-sm text-neutral-100 placeholder:text-neutral-600 transition-colors focus:border-neutral-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-medium text-neutral-300"
                      >
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        maxLength={254}
                        autoComplete="email"
                        placeholder="vous@exemple.com"
                        className="mt-1.5 w-full rounded-xl border border-neutral-800 bg-neutral-950/80 px-3.5 py-2.5 text-sm text-neutral-100 placeholder:text-neutral-600 transition-colors focus:border-neutral-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-medium text-neutral-300"
                    >
                      Votre besoin
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      maxLength={3000}
                      placeholder="Décrivez brièvement votre projet, vos objectifs et votre calendrier..."
                      className="mt-1.5 w-full rounded-xl border border-neutral-800 bg-neutral-950/80 px-3.5 py-2.5 text-sm text-neutral-100 placeholder:text-neutral-600 transition-colors focus:border-neutral-500 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-shimmer w-full gap-2 disabled:opacity-60 sm:w-auto"
                  >
                    <span>{isSubmitting ? "Envoi en cours..." : "Envoyer le message"}</span>
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </fetcher.Form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
    </div>
  );
}
