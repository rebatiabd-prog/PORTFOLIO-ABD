import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BrandLockup } from "./BrandLogo";

const NAV_LINKS = [
  { label: "Projets", href: "#projets" },
  { label: "Stack", href: "#stack" },
  { label: "Expérience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 px-4 pt-4 sm:px-6 lg:px-8">
      <div
        className={`mx-auto max-w-4xl border border-neutral-200 bg-neutral-50/90 shadow-sm backdrop-blur-md transition-all dark:border-neutral-800 dark:bg-neutral-950/90 dark:shadow-neutral-950/50 ${
          menuOpen ? "rounded-2xl" : "rounded-full"
        }`}
      >
        <div className="flex h-14 items-center justify-between px-4 sm:px-6">
        <a
          href="#"
          aria-label="Accueil REBATI ABD"
          className="group inline-flex items-center text-neutral-100 transition-opacity hover:opacity-85"
        >
          <BrandLockup className="h-5 w-auto sm:h-6" />
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navigation principale">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="btn-shimmer hidden px-3.5! py-1.5! text-xs! md:inline-flex"
          >
            Me contacter
          </a>

          <div className="md:hidden">
            <button
              type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Ouvrir le menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-neutral-200 text-neutral-700 transition-colors hover:bg-neutral-100 md:hidden dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
            </button>
          </div>
        </div>
        </div>

      {menuOpen && (
        <nav
          className="border-t border-neutral-200 px-4 py-4 md:hidden dark:border-neutral-800"
          aria-label="Navigation mobile"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-900"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
      </div>
    </header>
  );
}
