import { useEffect, useMemo, useState } from 'react';
import { ChevronDown } from 'lucide-react';

/* Update at heading crossings and after scrolling ends, including jumps
   that skip the observation band. No geometry reads on every scroll frame. */
export default function TableOfContents({ headings }) {
  const [activeId, setActiveId] = useState(headings[0]?.id ?? null);
  const [expanded, setExpanded] = useState(new Set());
  const entries = useMemo(() => headings.flatMap((h) => [h, ...(h.children || [])]), [headings]);

  useEffect(() => {
    const elements = entries.map((h) => document.getElementById(h.id)).filter(Boolean);
    if (elements.length === 0) return;

    const syncActive = () => {
      let current = elements[0];
      for (const element of elements) {
        if (element.getBoundingClientRect().top > 120) break;
        current = element;
      }
      setActiveId(current.id);
    };
    const observer = new IntersectionObserver(syncActive, { rootMargin: '-96px 0px -70% 0px', threshold: 0 });
    elements.forEach((el) => observer.observe(el));
    let timer;
    const settle = () => { clearTimeout(timer); timer = setTimeout(syncActive, 120); };
    const supportsScrollEnd = 'onscrollend' in window;
    const event = supportsScrollEnd ? 'scrollend' : 'scroll';
    const listener = supportsScrollEnd ? syncActive : settle;
    window.addEventListener(event, listener, { passive: true });
    syncActive();
    return () => {
      observer.disconnect();
      window.removeEventListener(event, listener);
      clearTimeout(timer);
    };
  }, [entries]);

  useEffect(() => {
    const parent = headings.find((h) => h.children?.some((child) => child.id === activeId));
    if (parent) setExpanded((previous) => previous.has(parent.id) ? previous : new Set([...previous, parent.id]));
  }, [activeId, headings]);

  return (
    <nav className="blog-article__toc-aside" aria-label="Indice dell'articolo">
      <p className="blog-article__side-label">In questo articolo</p>
      <ul>
        {headings.map((h) => (
          <li key={h.id} className="blog-article__toc-entry">
            <a href={`#${h.id}`} className={h.id === activeId ? 'is-active' : ''} aria-current={h.id === activeId ? 'location' : undefined}>
              {h.text}
            </a>
            {h.children?.length ? (
              <details open={expanded.has(h.id)} onToggle={(event) => {
                const open = event.currentTarget.open;
                setExpanded((previous) => {
                  if (previous.has(h.id) === open) return previous;
                  const next = new Set(previous);
                  if (open) next.add(h.id); else next.delete(h.id);
                  return next;
                });
              }}>
                <summary title={`Sottosezioni: ${h.text}`}>
                  <span className="sr-only">Sottosezioni: {h.text}</span>
                  <ChevronDown size={16} aria-hidden="true" />
                </summary>
                <ul>
                  {h.children.map((child) => (
                    <li key={child.id}>
                      <a href={`#${child.id}`} className={child.id === activeId ? 'is-active' : ''} aria-current={child.id === activeId ? 'location' : undefined}>{child.text}</a>
                    </li>
                  ))}
                </ul>
              </details>
            ) : null}
          </li>
        ))}
      </ul>
    </nav>
  );
}
