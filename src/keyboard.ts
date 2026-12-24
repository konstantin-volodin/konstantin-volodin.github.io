/**
 * Keyboard navigation.
 * Home: up/down (or k/j) move between projects, Enter opens one.
 * Project: left/right (or h/l) go to the previous/next project, Escape goes back to the list.
 */
const rows = [...document.querySelectorAll<HTMLAnchorElement>('.band')];

function focusRow(row?: HTMLElement | null) {
  row?.focus({ preventScroll: true });
  row?.scrollIntoView({ block: 'nearest' });
}

function moveFocus(step: 1 | -1) {
  const current = rows.indexOf(document.activeElement as HTMLAnchorElement);
  const firstVisible = rows.find((row) => row.getBoundingClientRect().top >= 0);
  focusRow(current < 0 ? firstVisible : rows[current + step]);
}

function follow(rel: string) {
  const link = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (link) location.assign(link.href);
}

const ACTIONS: Record<string, () => void> = rows.length
  ? { ArrowDown: () => moveFocus(1), j: () => moveFocus(1), ArrowUp: () => moveFocus(-1), k: () => moveFocus(-1) }
  : {
      ArrowLeft: () => follow('prev'),
      h: () => follow('prev'),
      ArrowRight: () => follow('next'),
      l: () => follow('next'),
      Escape: () => follow('up'),
    };

document.addEventListener('keydown', (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
  const action = ACTIONS[event.key];
  if (!action) return;
  event.preventDefault();
  action();
});

// Coming back from a project (/#project), carry on from its row.
if (location.hash) focusRow(document.getElementById(location.hash.slice(1)));
