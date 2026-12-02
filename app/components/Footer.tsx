import { ArrowUp } from "lucide-react";
import { PROFILE } from "../data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#09090B]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-xs text-neutral-500 sm:flex-row sm:px-6 lg:px-8 dark:text-neutral-400">
        <p className="font-mono">
          © {year} {PROFILE.name} — Tous droits réservés.
        </p>
        <a
          href="#"
          className="inline-flex items-center gap-1.5 font-mono transition-colors hover:text-neutral-900 dark:hover:text-neutral-100"
        >
          <span>Haut de page</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
