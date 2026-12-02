import { ArrowDown } from "lucide-react";
import { PROFILE } from "../data/portfolio";

export function Hero() {
  return (
    <div className="bg-[#141416]">
      <section id="hero" className="relative flex min-h-svh flex-col justify-between overflow-hidden rounded-b-3xl border-b border-neutral-800 bg-gradient-to-b from-neutral-900/60 via-neutral-950 to-neutral-950 pt-20 sm:pt-24">
      {/* Trame de points subtile en arrière-plan */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff14_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_50%,#000_40%,transparent_100%)]"
      />

      {/* Filigrane géant en arrière-plan */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex select-none items-center justify-center overflow-hidden"
      >
        <span className="font-display text-[22vw] font-extrabold uppercase leading-none tracking-tighter text-white/[0.03]">
          PORTFOLIO
        </span>
      </div>

      {/* Barre supérieure (métadonnées aux coins) */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 pt-4 font-mono text-[11px] uppercase tracking-wider text-neutral-400 sm:px-6 sm:pt-6 sm:text-xs sm:tracking-widest lg:px-8">
        <span>{PROFILE.role}</span>
        <span className="shrink-0">{new Date().getFullYear()}</span>
      </div>

      {/* Centre : Typographie WOW fluide sans rognage */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-10 text-center sm:px-6 sm:py-12 lg:px-8">
        <div className="relative flex w-full flex-col items-center">
          <div className="[clip-path:inset(-20%_-20%_0_-20%)]">
            <h1 className="animate-text-reveal whitespace-nowrap font-display text-[clamp(1.45rem,7.2vw,5.75rem)] font-extrabold uppercase leading-[1.05] tracking-tight text-neutral-50">
              PORTFOLIO
            </h1>
          </div>
          <div className="-mt-1.5 pb-1 [clip-path:inset(-20%_-20%_0_-20%)] sm:-mt-3">
            <p
              style={{ animationDelay: "150ms" }}
              className="animate-text-reveal font-serif text-[clamp(1.65rem,7.5vw,4.25rem)] italic leading-[1.1] tracking-wide text-neutral-300"
            >
              {PROFILE.name}
            </p>
          </div>
        </div>

        <div
          style={{ animationDelay: "300ms" }}
          className="animate-fade-up mt-8 flex w-full max-w-xs flex-col items-center justify-center gap-3 sm:mt-10 sm:w-auto sm:max-w-none sm:flex-row sm:gap-4"
        >
          <a href="#projets" className="btn-shimmer w-full sm:w-auto">
            Voir les projets
          </a>
          <a href="#contact" className="btn-shimmer-secondary w-full sm:w-auto">
            Me contacter
          </a>
        </div>
      </div>

      {/* Barre inférieure centrée (dégagée du bouton WhatsApp) */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-center px-4 pb-8 font-mono text-xs text-neutral-400 sm:px-6 lg:px-8">
        <a
          href="#projets"
          className="inline-flex items-center gap-1.5 transition-colors hover:text-neutral-100"
        >
          <span>Scroll</span>
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
    </div>
  );
}
