export function getResultsFrame(phase, count, reducedMotion = false) {
  const step = Math.floor(phase / 2);
  const active = step % count;
  return {
    active,
    progress: reducedMotion ? 100 : ((active + 1) / count) * 100,
    states: Array.from({ length: count }, (_, index) => {
      if (reducedMotion || index < active || (index === active && phase % 2 === 1)) return 'done';
      return index === active ? 'loading' : 'pending';
    }),
  };
}
