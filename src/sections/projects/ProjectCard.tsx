import Reveal from '../../components/Reveal';
import type { Project } from '../../shared/types';

export default function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const { name, company, description, picture, technologies, skills } = project;
  const meta = [...new Set([...technologies, ...skills])].slice(0, 3);

  return (
    <Reveal>
      <article
        className="group relative flex h-full min-h-[240px] flex-col overflow-hidden border border-line bg-surface shadow-subtle transition-[box-shadow,border-color,transform,background-color] duration-[250ms] focus-within:ring-2 focus-within:ring-slate-300 hover:border-brand-300 hover:bg-white hover:shadow-lift motion-safe:hover:-translate-y-1 motion-safe:active:-translate-y-0.5 active:shadow-sm md:min-h-[320px] dark:border-slate-700 dark:bg-slate-800 dark:hover:border-slate-600 dark:hover:bg-slate-700"
      >
        <div className="relative h-[110px] shrink-0 bg-slate-100 md:h-[170px]">
          <img
            src={picture}
            alt={`${name} preview`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-[filter,transform] duration-[400ms] motion-safe:group-hover:scale-[1.01]"
          />
          {/* Light glass hover overlay */}
          <div className="pointer-events-none absolute inset-0 bg-black/5 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-40" />
        </div>

        <div className="flex flex-1 flex-col gap-3 px-5 pb-6 pt-4 md:px-6 md:pt-6">
          <span className="w-fit border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-700 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-200">
            {company}
          </span>

          <h3 className="line-clamp-2 text-lg font-semibold leading-[1.25] text-slate-800 transition-colors group-hover:text-slate-900 md:text-xl dark:text-slate-100 dark:group-hover:text-white">
            {/* after:inset-0 stretches the click target over the whole card */}
            <button onClick={onOpen} className="cursor-pointer text-left after:absolute after:inset-0 focus:outline-none">
              {name}
            </button>
          </h3>

          <p className="hidden line-clamp-2 text-sm text-slate-600 md:block dark:text-slate-300">
            {description}
          </p>

          <p className="mt-auto line-clamp-1 pt-1 text-xs text-slate-500 opacity-65 transition-opacity duration-200 group-hover:opacity-100 dark:text-slate-400">
            {meta.join(' • ')}
          </p>
        </div>
      </article>
    </Reveal>
  );
}
