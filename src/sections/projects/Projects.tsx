import { useEffect, useState } from 'react';
import Container from '../../components/Container';
import type { Project } from '../../shared/types';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import projectsData from './projectsData';

const GROUPS: Record<string, (p: Project) => boolean> = {
  All: () => true,
  Web: (p) => p.skills.includes('Web Development') || usesAny(p, ['React', 'Django']),
  ML: (p) => p.skills.includes('Data Science') || usesAny(p, ['PyTorch', 'Statsforecast']),
  Optimization: (p) => p.skills.some((s) => s.toLowerCase().includes('optimiz')) || usesAny(p, ['Gurobi']),
  Analytics: (p) => p.skills.some((s) => ['Data Analysis', 'Visualization', 'Dashboarding'].includes(s)),
  Cloud: (p) => p.skills.includes('Cloud Providers') || usesAny(p, ['GCP', 'AWS']),
};
const GROUP_NAMES = Object.keys(GROUPS);
const TECH_NAMES = ['All', 'Python', 'R', 'SQL', 'React'];

const GROUP_KEY = 'kv.projects.activeGroup';
const TECH_KEY = 'kv.projects.activeTech';

function usesAny(project: Project, techs: string[]) {
  return project.technologies.some((t) => techs.includes(t));
}

const filterProjects = (group: string, tech: string) =>
  projectsData.filter((p) => GROUPS[group](p) && (tech === 'All' || p.technologies.includes(tech)));

const slugify = (name: string) => name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

const getParam = (key: string) => new URL(window.location.href).searchParams.get(key);

/** The URL wins over localStorage; unknown values fall back to 'All'. */
function initialFilter(param: string, storageKey: string, allowed: string[]) {
  const fromUrl = getParam(param);
  if (fromUrl && allowed.includes(fromUrl)) return fromUrl;
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved && allowed.includes(saved)) return saved;
  } catch {} // storage can be blocked
  return 'All';
}

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {} // storage can be blocked
}

function setProjectParam(slug: string | null, method: 'pushState' | 'replaceState') {
  const url = new URL(window.location.href);
  if (slug) url.searchParams.set('project', slug);
  else url.searchParams.delete('project');
  window.history[method](window.history.state, '', url);
}

interface FilterRowProps {
  label: string;
  options: string[];
  active: string;
  count: (option: string) => number;
  onSelect: (option: string) => void;
  children?: React.ReactNode;
}

function FilterRow({ label, options, active, count, onSelect, children }: FilterRowProps) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm font-semibold text-slate-700 dark:text-slate-300">{label}:</span>
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onSelect(option)}
          aria-pressed={option === active}
          className={
            'rounded-full border px-3 py-1.5 text-sm font-medium tracking-wide transition-all duration-150 ' +
            'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 ' +
            (option === active
              ? 'border-brand-500 bg-brand-500 text-white dark:border-brand-500 dark:bg-brand-600 dark:hover:border-brand-400'
              : 'border-slate-200 bg-slate-100 text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-slate-600')
          }
        >
          {option} <span className="ml-1 text-xs opacity-75">({count(option)})</span>
        </button>
      ))}
      {children}
    </div>
  );
}

export default function Projects() {
  const [group, setGroup] = useState(() => initialFilter('cat', GROUP_KEY, GROUP_NAMES));
  const [tech, setTech] = useState(() => initialFilter('tech', TECH_KEY, TECH_NAMES));
  const [openSlug, setOpenSlug] = useState(() => getParam('project'));

  const items = filterProjects(group, tech);
  const openProject = projectsData.find((p) => slugify(p.name) === openSlug);

  // Mirror filters to the URL and localStorage
  useEffect(() => {
    save(GROUP_KEY, group);
    save(TECH_KEY, tech);
    const url = new URL(window.location.href);
    for (const [key, value] of [['cat', group], ['tech', tech]]) {
      if (value === 'All') url.searchParams.delete(key);
      else url.searchParams.set(key, value);
    }
    window.history.replaceState(window.history.state, '', url);
  }, [group, tech]);

  // Follow browser back/forward
  useEffect(() => {
    const onPop = () => {
      const cat = getParam('cat');
      const urlTech = getParam('tech');
      setGroup(cat && GROUP_NAMES.includes(cat) ? cat : 'All');
      setTech(urlTech && TECH_NAMES.includes(urlTech) ? urlTech : 'All');
      setOpenSlug(getParam('project'));
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const open = (slug: string) => {
    setProjectParam(slug, 'pushState');
    setOpenSlug(slug);
  };

  const close = () => {
    setProjectParam(null, 'replaceState');
    setOpenSlug(null);
  };

  // Arrow keys step through the visible projects while the modal is open
  useEffect(() => {
    if (!openSlug) return;
    const onKey = (e: KeyboardEvent) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      const slugs = items.map((p) => slugify(p.name));
      const index = slugs.indexOf(openSlug);
      if (!step || index === -1) return;
      e.preventDefault();
      open(slugs[(index + step + slugs.length) % slugs.length]);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openSlug, items]);

  return (
    <section id="Projects" className="border-t border-line-subtle">
      <Container className="py-16 md:py-24">
        <h2 className="mb-6 text-3xl font-semibold tracking-[-0.25px] text-content md:text-4xl">Projects</h2>

        <FilterRow
          label="Focus"
          options={GROUP_NAMES}
          active={group}
          count={(option) => filterProjects(option, tech).length}
          onSelect={setGroup}
        />
        <FilterRow
          label="Technology"
          options={TECH_NAMES}
          active={tech}
          count={(option) => filterProjects(group, option).length}
          onSelect={setTech}
        >
          {(group !== 'All' || tech !== 'All') && (
            <button
              onClick={() => { setGroup('All'); setTech('All'); }}
              className="px-2 py-1 text-sm text-slate-700 transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-200 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Clear filters
            </button>
          )}
        </FilterRow>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-16">
          {items.map((project) => (
            <ProjectCard key={project.name} project={project} onOpen={() => open(slugify(project.name))} />
          ))}
        </div>
      </Container>

      {openProject && <ProjectModal key={openSlug} project={openProject} onClose={close} />}
    </section>
  );
}
