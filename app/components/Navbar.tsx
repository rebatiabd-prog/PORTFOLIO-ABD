import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { BrandLockup } from "./BrandLogo";

const NAV_LINKS = [
  { id: "projets", label: "Projets", href: "#projets" },
  { id: "stack", label: "Stack", href: "#stack" },
  { id: "experience", label: "Expérience", href: "#experience" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6 lg:px-8">
      <div
        ref={containerRef}
        className={`mx-auto max-w-4xl border border-neutral-800 bg-neutral-950/90 shadow-sm shadow-neutral-950/50 backdrop-blur-md transition-[border-radius,background-color] duration-300 ease-out ${
          menuOpen ? "rounded-[24px] bg-neutral-950/95" : "rounded-[28px]"
        }`}
      >
        <div className="flex h-14 items-center justify-between gap-3 px-4 sm:px-6">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              setMenuOpen(false);
              setActiveSection("");
              window.scrollTo({ top: 0, behavior: "smooth" });
              if (window.location.hash) {
                window.history.replaceState(null, "", window.location.pathname);
              }
            }}
            aria-label="Revenir en haut — REBATI ABD"
            className="group inline-flex min-w-0 items-center text-neutral-100 transition-opacity hover:opacity-85"
          >
            <BrandLockup className="h-[18px] w-auto sm:h-6" />
          </a>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Navigation principale">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`text-sm font-medium transition-colors ${
                    isActive
                      ? "text-neutral-50"
                      : "text-neutral-400 hover:text-neutral-100"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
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
                aria-controls="mobile-nav"
                aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
                className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-800 text-neutral-300 transition-colors hover:bg-neutral-900 hover:text-neutral-100"
              >
                <Menu
                  className={`h-4 w-4 transition-all duration-300 ease-out ${
                    menuOpen ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
                  }`}
                  aria-hidden="true"
                />
                <X
                  className={`absolute h-4 w-4 transition-all duration-300 ease-out ${
                    menuOpen ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>

        <div
          id="mobile-nav"
          aria-hidden={!menuOpen}
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out md:hidden ${
            menuOpen ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <nav
              className="border-t border-neutral-800/80 px-4 py-3.5"
              aria-label="Navigation mobile"
            >
              <div className="flex flex-col gap-1.5">
                {NAV_LINKS.map((link, index) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      tabIndex={menuOpen ? 0 : -1}
                      onClick={() => setMenuOpen(false)}
                      style={{
                        transitionDelay: menuOpen ? `${index * 40}ms` : "0ms",
                      }}
                      className={`rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-300 ${
                        menuOpen ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
                      } ${
                        isActive
                          ? "bg-neutral-900 text-neutral-50"
                          : "text-neutral-300 hover:bg-neutral-900 hover:text-neutral-100"
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
