import { useEffect, useRef } from 'react';

/* Barra di avanzamento lettura: riflette lo scroll dentro al corpo
   dell'articolo (targetRef), non dell'intera pagina (header/CTA/correlati
   esclusi). Puro DOM, nessuna libreria di animazione: non c'è un loop da
   bloccare in idratazione, solo una larghezza che segue lo scroll reale. */
export default function ReadingProgress({ targetRef }) {
  const barRef = useRef(null);

  useEffect(() => {
    const target = targetRef.current;
    const bar = barRef.current;
    if (!target || !bar) return;

    let ticking = false;
    function update() {
      ticking = false;
      const rect = target.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const pct = total > 0 ? Math.min(100, Math.max(0, (-rect.top / total) * 100)) : 0;
      bar.style.width = `${pct}%`;
    }
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [targetRef]);

  return (
    <div className="blog-article__progress" aria-hidden="true">
      <div className="blog-article__progress-bar" ref={barRef} />
    </div>
  );
}
