import { act, fireEvent, render, screen } from '@testing-library/react';
import Projects from '../Projects';

vi.mock('../projectsData', () => {
  const project = (name: string, technologies: string[], skills: string[]) => ({
    name, technologies, skills, company: 'Co', description: 'd', longDescription: `About ${name}`, picture: '/x.jpg', link: null,
  });
  return {
    default: [
      project('Web One', ['React', 'Python'], ['Web Development']),
      project('ML Two', ['Python', 'SQL'], ['Data Science']),
      project('Stats Three', ['R'], ['Data Analysis']),
    ],
  };
});

const at = (search: string) => window.history.replaceState(null, '', `/${search}`);
const chip = (name: string, row = 0) => screen.getAllByRole('button', { name: new RegExp(`^${name} \\(`) })[row];
const cards = () => screen.queryAllByRole('article').map((a) => a.querySelector('h3')!.textContent);
const modalTitle = () => screen.queryByRole('dialog')?.querySelector('h2')!.textContent;

beforeEach(() => {
  localStorage.clear();
  at('');
});
afterEach(() => vi.restoreAllMocks());

describe('filters', () => {
  test('default to All', () => {
    render(<Projects />);
    expect(chip('All', 0)).toHaveAttribute('aria-pressed', 'true');
    expect(chip('All', 1)).toHaveAttribute('aria-pressed', 'true');
    expect(cards()).toEqual(['Web One', 'ML Two', 'Stats Three']);
  });

  test('combine, and update each other\'s counts', () => {
    render(<Projects />);
    expect(chip('Python')).toHaveTextContent('(2)');
    fireEvent.click(chip('ML'));
    expect(chip('Python')).toHaveTextContent('(1)');
    fireEvent.click(chip('Python'));
    expect(cards()).toEqual(['ML Two']);
  });

  test('sync to the URL and localStorage, keeping the hash, until cleared', () => {
    at('#Projects');
    render(<Projects />);
    fireEvent.click(chip('Web'));
    fireEvent.click(chip('React'));
    expect(window.location.search).toBe('?cat=Web&tech=React');
    expect(window.location.hash).toBe('#Projects');
    expect(localStorage.getItem('kv.projects.activeGroup')).toBe('Web');

    fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }));
    expect(window.location.search).toBe('');
    expect(cards()).toHaveLength(3);
    expect(screen.queryByRole('button', { name: 'Clear filters' })).not.toBeInTheDocument();
  });

  test('load from localStorage, with the URL taking priority', () => {
    localStorage.setItem('kv.projects.activeGroup', 'ML');
    localStorage.setItem('kv.projects.activeTech', 'Python');
    at('?cat=Web');
    render(<Projects />);
    expect(chip('Web')).toHaveAttribute('aria-pressed', 'true');
    expect(chip('Python')).toHaveAttribute('aria-pressed', 'true');
  });

  test('ignore unknown values', () => {
    at('?cat=Nope&tech=Databricks');
    render(<Projects />);
    expect(cards()).toHaveLength(3);
    expect(window.location.search).toBe('');
  });

  test('follow back/forward', () => {
    render(<Projects />);
    act(() => {
      at('?cat=Analytics');
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
    expect(cards()).toEqual(['Stats Three']);
  });

  test('work when storage is blocked', () => {
    const blocked = () => { throw new Error('blocked'); };
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked);
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked);
    render(<Projects />);
    fireEvent.click(chip('Web'));
    expect(cards()).toEqual(['Web One']);
  });
});

describe('modal', () => {
  test('opens from a card and stays closed after Close', () => {
    render(<Projects />);
    fireEvent.click(screen.getByRole('button', { name: 'Web One' }));
    expect(modalTitle()).toBe('Web One');
    expect(window.location.search).toBe('?project=web-one');

    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(window.location.search).toBe('');
  });

  test('opens from a deep link and wraps with the arrow keys', () => {
    at('?project=ml-two');
    render(<Projects />);
    expect(modalTitle()).toBe('ML Two');
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(modalTitle()).toBe('Stats Three');
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(modalTitle()).toBe('Web One');
    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    expect(window.location.search).toBe('?project=stats-three');
  });
});
