import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, FolderOpen, X } from "lucide-react";
import { PROJECTS, type Project } from "../data/portfolio";
import { RevealHeading } from "./RevealHeading";

const CATEGORIES = ["Tous", "Site Vitrine", "Applications Web", "Design Systems", "Outils"] as const;

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>("Tous");
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const filteredProjects =
    selectedCategory === "Tous"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  const openModal = (project: Project) => {
    triggerRef.current = document.activeElement as HTMLElement | null;
    setActiveProject(project);
  };

  const closeModal = () => {
    setActiveProject(null);
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    if (activeProject) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
      requestAnimationFrame(() => {
        closeButtonRef.current?.focus();
      });
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeProject]);

  return (
    <section id="projets" className="scroll-mt-24 bg-[#141416]">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <RevealHeading>Projets</RevealHeading>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrer les projets">
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    isActive
                      ? "bg-neutral-100 text-neutral-900"
                      : "border border-neutral-800 bg-neutral-900 text-neutral-400 hover:bg-neutral-800 hover:text-neutral-200"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="mt-12 flex flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-800 bg-neutral-900/40 px-6 py-16 text-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-800 bg-neutral-900 text-neutral-400">
              <FolderOpen className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="mt-4 text-sm font-medium text-neutral-200">
              Projets à venir dans « {selectedCategory} »
            </p>
            <p className="mt-1.5 max-w-sm text-xs text-neutral-400">
              De nouvelles réalisations dans cette catégorie seront publiées prochainement.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory("Tous")}
              className="btn-shimmer-secondary mt-5 px-4! py-1.5! text-xs!"
            >
              Voir tous les projets
            </button>
          </div>
        ) : (
          <div
            className={`mt-12 grid gap-5 ${
              filteredProjects.length === 1
                ? "max-w-md grid-cols-1"
                : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
            }`}
          >
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                onClick={() => openModal(project)}
                className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/60 transition-all duration-300 hover:border-neutral-600 hover:bg-neutral-900"
              >
                {project.image && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-neutral-800 bg-neutral-950">
                    <img
                      src={project.image}
                      alt={`Aperçu du site ${project.title}`}
                      width={1280}
                      height={800}
                      loading="lazy"
                      className="h-full w-full origin-left scale-[1.03] object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.07]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-neutral-900/80 via-neutral-900/20 to-transparent"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-xs text-neutral-400">
                        {project.category}
                      </span>
                      <span className="font-mono text-xs text-neutral-400">
                        {project.year}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-neutral-100 transition-colors group-hover:text-white sm:text-xl">
                      {project.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-neutral-400">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-neutral-800/80 pt-4">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openModal(project);
                      }}
                      className="btn-shimmer-secondary gap-1.5 px-3.5! py-1.5! text-xs! focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <span>Voir le projet</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Ouvrir ${project.title} dans un nouvel onglet`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-800 bg-neutral-950 text-neutral-400 transition-colors hover:border-neutral-600 hover:text-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={closeModal}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-neutral-800 bg-neutral-900 p-6 shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-neutral-400">
                  {activeProject.category} · {activeProject.year}
                </p>
                <h3
                  id="modal-title"
                  className="mt-1 text-xl font-semibold text-neutral-50 sm:text-2xl"
                >
                  {activeProject.title}
                </h3>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeModal}
                aria-label="Fermer la fenêtre"
                className="rounded-full p-1.5 text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {activeProject.image && (
              <div className="mt-5 overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950">
                <img
                  src={activeProject.image}
                  alt={`Capture d'écran de ${activeProject.title}`}
                  width={1280}
                  height={800}
                  className="aspect-[16/10] w-full origin-left scale-[1.02] object-cover object-top"
                />
              </div>
            )}

            <div className="mt-6 space-y-5 text-sm leading-relaxed">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-neutral-400">
                  Problématique
                </h4>
                <p className="mt-1.5 text-neutral-300">
                  {activeProject.problem}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-neutral-400">
                  Solution technique
                </h4>
                <p className="mt-1.5 text-neutral-300">
                  {activeProject.solution}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-neutral-400">
                  Impact mesuré
                </h4>
                <ul className="mt-2 space-y-1.5">
                  {activeProject.impact.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-neutral-300">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-neutral-400">
                  Stack utilisée
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-neutral-800 px-3 py-1 font-mono text-xs text-neutral-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {(activeProject.liveUrl || activeProject.repoUrl) && (
              <div className="mt-8 flex flex-wrap gap-3 border-t border-neutral-800 pt-5">
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-shimmer gap-1.5 px-4! py-2! text-xs!"
                  >
                    <span>Voir le site</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                {activeProject.repoUrl && (
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-shimmer-secondary gap-1.5 px-4! py-2! text-xs!"
                  >
                    <span>Code source</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
