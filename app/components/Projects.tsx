import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Check, X } from "lucide-react";
import { PROJECTS, type Project } from "../data/portfolio";
import { RevealHeading } from "./RevealHeading";

const CATEGORIES = ["Tous", "Site Vitrine", "Applications Web", "Design Systems", "Outils"] as const;

function ProjectPreview({
  category,
  image,
  title,
}: {
  category: Project["category"];
  image?: string;
  title: string;
}) {
  if (image) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-neutral-800 bg-neutral-950">
        <img
          src={image}
          alt={`Aperçu du site ${title}`}
          loading="lazy"
          className="h-full w-full origin-left scale-[1.03] object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.07]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-neutral-900/80 via-neutral-900/20 to-transparent"
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-neutral-800 bg-neutral-950 p-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff14_1px,transparent_1px)] [background-size:16px_16px] opacity-60"
      />
      <div className="relative flex h-full flex-col justify-between transition-transform duration-500 ease-out group-hover:scale-[1.02]">
        <div className="flex items-center justify-between border-b border-neutral-800/80 pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-neutral-700" />
            <span className="h-2 w-2 rounded-full bg-neutral-700" />
            <span className="h-2 w-2 rounded-full bg-neutral-700" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
            {category}
          </span>
        </div>

        {category === "Site Vitrine" && (
          <div className="mt-3 flex flex-1 flex-col justify-between rounded-lg border border-neutral-800 bg-neutral-900/90 p-3">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
              <span className="font-mono text-[10px] text-neutral-300">neqqua.fr</span>
              <span className="rounded-full bg-neutral-800 px-2 py-0.5 font-mono text-[9px] text-neutral-400">
                FR
              </span>
            </div>
            <div className="my-auto space-y-1.5 py-2">
              <div className="h-2.5 w-3/4 rounded bg-neutral-200/80" />
              <div className="h-1.5 w-full rounded bg-neutral-700" />
              <div className="h-1.5 w-5/6 rounded bg-neutral-700" />
            </div>
            <div className="flex items-center gap-2">
              <div className="h-5 w-16 rounded-full bg-neutral-200/80" />
              <div className="h-5 w-14 rounded-full border border-neutral-700" />
            </div>
          </div>
        )}

        {category === "Applications Web" && (
          <div className="mt-3 grid flex-1 grid-cols-3 gap-2">
            <div className="col-span-2 rounded-lg border border-neutral-800 bg-neutral-900/80 p-2.5">
              <div className="h-2 w-16 rounded bg-neutral-400/40" />
              <div className="mt-2.5 flex items-end gap-1.5">
                <div className="h-8 w-full rounded-xs bg-neutral-800" />
                <div className="h-12 w-full rounded-xs bg-neutral-600/50" />
                <div className="h-6 w-full rounded-xs bg-neutral-800" />
                <div className="h-14 w-full rounded-xs bg-neutral-300/60" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex-1 rounded-lg border border-neutral-800 bg-neutral-900/80 p-2">
                <div className="h-1.5 w-8 rounded bg-neutral-700" />
                <div className="mt-2 h-3 w-10 rounded bg-emerald-500/30" />
              </div>
              <div className="flex-1 rounded-lg border border-neutral-800 bg-neutral-900/80 p-2">
                <div className="h-1.5 w-8 rounded bg-neutral-700" />
                <div className="mt-2 h-3 w-12 rounded bg-neutral-800" />
              </div>
            </div>
          </div>
        )}

        {category === "Design Systems" && (
          <div className="mt-3 flex flex-1 flex-col justify-center gap-2.5">
            <div className="flex items-center gap-2">
              <div className="h-7 w-20 rounded-full bg-neutral-200/80" />
              <div className="h-7 w-20 rounded-full border border-neutral-700 bg-neutral-900" />
              <div className="h-7 w-7 rounded-full border border-neutral-800 bg-neutral-900" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="h-12 rounded-lg border border-neutral-800 bg-neutral-900/80" />
              <div className="h-12 rounded-lg border border-neutral-500/40 bg-neutral-800/40" />
              <div className="h-12 rounded-lg border border-neutral-800 bg-neutral-900/80" />
            </div>
          </div>
        )}

        {category === "Outils" && (
          <div className="mt-3 flex-1 rounded-lg border border-neutral-800 bg-neutral-900/80 p-3 font-mono text-[10px] text-neutral-400">
            <div className="text-neutral-200">$ pulse deploy --prod</div>
            <div className="mt-1.5 flex items-center gap-1 text-neutral-500">
              <Check className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>Build completed in 1.2s</span>
            </div>
            <div className="mt-1 flex items-center gap-1 text-emerald-400">
              <Check className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>Core Web Vitals: 98/100</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>("Tous");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filteredProjects =
    selectedCategory === "Tous"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    if (activeProject) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeProject]);

  return (
    <section id="projets" className="bg-[#141416]">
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
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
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

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => setActiveProject(project)}
              className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/60 transition-all duration-300 hover:border-neutral-600 hover:bg-neutral-900"
            >
              <ProjectPreview
                category={project.category}
                image={project.image}
                title={project.title}
              />

              <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-xs text-neutral-400">
                        {project.category}
                      </span>
                      <span className="font-mono text-xs text-neutral-500">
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
                    <span className="btn-shimmer-secondary gap-1.5 px-3.5! py-1.5! text-xs!">
                      <span>Voir le projet</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Ouvrir ${project.title} dans un nouvel onglet`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-800 bg-neutral-950 text-neutral-400 transition-colors hover:border-neutral-600 hover:text-neutral-100"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
          ))}
        </div>
      </div>

      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={() => setActiveProject(null)}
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
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Fermer la fenêtre"
                className="rounded-full p-1.5 text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-neutral-100"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {activeProject.image && (
              <div className="mt-5 overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950">
                <img
                  src={activeProject.image}
                  alt={`Capture d'écran de ${activeProject.title}`}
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
