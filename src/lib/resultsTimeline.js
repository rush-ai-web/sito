export function getResultsFrame(phase, count, reducedMotion = false) {
  const step = Math.floor(phase / 2);
  const current = step % count;
  const advancing = phase % 2;
  const finished = current === count - 1 && advancing;
  const active = (current + advancing) % count;
  // The lower pair sits higher on the circle, so its arcs are not all equal.
  const stops = count === 5 ? [0, 20, 35, 65, 80, 100] : Array.from({ length: count + 1 }, (_, index) => (index / count) * 100);
  return {
    active,
    progress: reducedMotion ? 100 : stops[current + advancing],
    states: Array.from({ length: count }, (_, index) => {
      if (reducedMotion || finished || index < active) return 'done';
      return index === active ? 'loading' : 'pending';
    }),
  };
}
