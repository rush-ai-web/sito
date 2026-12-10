export function getResultsFrame(phase, count, reducedMotion = false) {
  const step = Math.floor(phase / 2);
  const active = step % count;
  // The lower pair sits higher on the circle, so its arcs are not all equal.
  const stops = count === 5 ? [0, 20, 35, 65, 80, 100] : Array.from({ length: count + 1 }, (_, index) => (index / count) * 100);
  return {
    active,
    progress: reducedMotion ? 100 : stops[active + (phase % 2)],
    states: Array.from({ length: count }, (_, index) => {
      if (reducedMotion || index < active || (index === active && phase % 2 === 1)) return 'done';
      return index === active ? 'loading' : 'pending';
    }),
  };
}
