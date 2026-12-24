/** Highlight the project under the mouse. Browsers only update :hover once scrolling stops, so :hover alone lags behind. */
let mouse: { x: number; y: number } | undefined;
let lit: Element | null | undefined;

function update() {
  const row = mouse && document.elementFromPoint(mouse.x, mouse.y)?.closest('.band');
  if (row === lit) return;
  lit?.classList.remove('lit');
  row?.classList.add('lit');
  lit = row;
}

document.addEventListener('pointermove', ({ pointerType, clientX, clientY }) => {
  mouse = pointerType === 'mouse' ? { x: clientX, y: clientY } : undefined;
  update();
});
document.documentElement.addEventListener('pointerleave', () => {
  mouse = undefined;
  update();
});
document.addEventListener('scroll', update, { passive: true });
