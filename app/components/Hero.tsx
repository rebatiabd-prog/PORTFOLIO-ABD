import { ArrowDown } from "lucide-react";
import { PROFILE } from "../data/portfolio";

export function Hero() {
  return (
    <section className="relative -mt-[4.5rem] flex min-h-svh flex-col justify-between overflow-hidden bg-gradient-to-b from-neutral-900/60 via-neutral-950 to-neutral-950 pt-[4.5rem]">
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
      <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-4 pt-8 font-mono text-xs uppercase tracking-widest text-neutral-500 sm:px-6 lg:px-8 dark:text-neutral-400">
        <span>{PROFILE.role}</span>
        <span>{new Date().getFullYear()}</span>
      </div>

      {/* Centre : Typographie WOW */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-12 text-center sm:px-6 lg:px-8">
        <div className="relative inline-flex flex-col items-center">
          <div className="overflow-hidden">
            <h1 className="animate-text-reveal font-display text-5xl font-extrabold uppercase tracking-tight text-neutral-900 sm:text-7xl md:text-8xl lg:text-9xl dark:text-neutral-50">
              PORTFOLIO
            </h1>
          </div>
          <div className="-mt-3 overflow-hidden sm:-mt-5">
            <p
              style={{ animationDelay: "150ms" }}
              className="animate-text-reveal font-serif text-4xl italic tracking-wide text-neutral-300 sm:text-6xl md:text-7xl"
            >
              {PROFILE.name}
            </p>
          </div>
        </div>

        <div
          style={{ animationDelay: "300ms" }}
          className="animate-fade-up mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a href="#projets" className="btn-shimmer">
            Voir les projets
          </a>
          <a href="#contact" className="btn-shimmer-secondary">
            Me contacter
          </a>
        </div>
      </div>

      {/* Barre inférieure discrète */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-end px-4 pb-8 font-mono text-xs text-neutral-500 sm:px-6 lg:px-8 dark:text-neutral-400">
        <a
          href="#projets"
          className="inline-flex items-center gap-1.5 transition-colors hover:text-neutral-900 dark:hover:text-neutral-100"
        >
          <span>Scroll</span>
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
