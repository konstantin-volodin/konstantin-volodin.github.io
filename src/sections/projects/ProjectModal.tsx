import { useEffect, useRef } from 'react';
import type { Project } from '../../shared/types';

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <>
      <dt className="text-sm font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-300">{label}</dt>
      <dd className="break-words text-base leading-[1.8] text-slate-800 dark:text-slate-200">{value}</dd>
    </>
  );
}

/** Native modal: the browser handles Escape, focus trapping and stacking. Any click dismisses it. */
export default function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current!;
    if (!dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="project-modal-title"
      onClose={onClose}
      onClick={() => ref.current!.close()}
      className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-5xl overflow-y-auto bg-white text-content shadow-lift backdrop:bg-black/50 backdrop:backdrop-blur-[6px] motion-safe:animate-modal-in dark:border dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
    >
      <h2 id="project-modal-title" className="pb-4 pl-6 pr-12 pt-5 text-xl font-semibold leading-tight dark:text-slate-100">
        {project.name}
      </h2>
      <button
        aria-label="Close"
        className="absolute right-2 top-2 cursor-pointer rounded p-2 text-slate-500 transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 dark:hover:bg-slate-700"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>

      <div className="px-5 py-6 md:px-10 md:py-10">
        <dl className="mb-7 grid grid-cols-1 items-start gap-y-3 md:grid-cols-[160px_1fr] md:gap-x-6">
          <Detail label="Company" value={project.company} />
          <Detail label="Tech" value={project.technologies.join(', ')} />
          <Detail label="Skills" value={project.skills.join(', ')} />
        </dl>

        <hr className="mb-6 border-line" />

        <p className="whitespace-pre-wrap text-base leading-[1.9] text-slate-700 dark:text-slate-200">
          {project.longDescription}
        </p>

        <div className="mt-7 border border-slate-200 bg-slate-50 p-2 md:p-3 dark:border-slate-600 dark:bg-slate-700">
          <img
            src={project.picture}
            alt={`${project.name} preview`}
            className="h-auto max-h-40 w-full object-cover md:max-h-[180px]"
          />
        </div>
      </div>
    </dialog>
  );
}
