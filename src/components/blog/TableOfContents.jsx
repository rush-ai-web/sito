import { useEffect, useRef, useState } from 'react';

/* Indice laterale con scrollspy: tiene uno stato cumulativo di quali H2
   sono nella fascia "attiva" (vicino al top del viewport, sotto la navbar
   fissa) perché IntersectionObserver passa solo gli elementi il cui stato
   è CAMBIATO da un callback all'altro, non l'intera lista osservata. */
export default function TableOfContents({ headings }) {
  const [activeId, setActiveId] = useState(headings[0]?.id ?? null);
  const visibleRef = useRef(new Map());

  useEffect(() => {
    const elements = headings.map((h) => document.getElementById(h.id)).filter(Boolean);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => visibleRef.current.set(entry.target.id, entry.isIntersecting));
        const firstVisible = headings.find((h) => visibleRef.current.get(h.id));
        if (firstVisible) setActiveId(firstVisible.id);
      },
      { rootMargin: '-96px 0px -70% 0px', threshold: 0 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headings]);

  return (
    <nav className="blog-article__toc-aside" aria-label="Indice dell'articolo">
      <p className="blog-article__side-label">In questo articolo</p>
      <ul>
        {headings.map((h) => (
          <li key={h.id}>
            <a href={`#${h.id}`} className={h.id === activeId ? 'is-active' : ''}>
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
