import { EXPERIENCES, STACK_CATEGORIES } from "../data/portfolio";
import { RevealHeading } from "./RevealHeading";

export function StackAndExperience() {
  return (
    <>
      <section id="stack" className="scroll-mt-24 bg-[#09090B]">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <RevealHeading>Stack &amp; Savoir-faire</RevealHeading>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {STACK_CATEGORIES.map((category) => (
              <div
                key={category.title}
                className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6 transition-colors duration-300 hover:border-neutral-700 hover:bg-neutral-900"
              >
                <h3 className="text-base font-semibold text-neutral-100">
                  {category.title}
                </h3>
                <p className="mt-1.5 text-sm text-neutral-400">
                  {category.description}
                </p>

                <ul className="mt-6 space-y-3 border-t border-neutral-800/80 pt-5">
                  {category.items.map((item) => (
                    <li key={item.name}>
                      <div className="text-sm font-medium text-neutral-100">
                        {item.name}
                      </div>
                      <div className="text-xs text-neutral-400">
                        {item.context}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="scroll-mt-24 bg-[#111215]">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <RevealHeading>Expérience professionnelle</RevealHeading>

          <div className="mt-12 divide-y divide-neutral-200 border-t border-b border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
            {EXPERIENCES.map((exp) => (
              <div
                key={`${exp.role}-${exp.period}`}
                className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8"
              >
                <div className="md:col-span-4">
                  <p className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                    {exp.period}
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-neutral-900 dark:text-neutral-100">
                    {exp.role}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    {exp.company ? `${exp.company} · ${exp.location}` : exp.location}
                  </p>
                </div>

                <div className="md:col-span-8">
                  <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                    {exp.description}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {exp.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-xs text-neutral-600 dark:text-neutral-400"
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-600" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
