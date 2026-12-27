import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import BlogChrome from './BlogChrome';
import { SECTORS, sectorBySlug } from '../../lib/sectors';
import { blogListTitle } from '../../lib/blog-meta.js';
import { ArrowRight, Calendar } from 'lucide-react';
import ArticleHeadlineText from './ArticleHeadlineText';

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
}

const BASE = 'https://rush-ai.it';
const pathFor = (slug) => (slug ? `/blog/categoria/${slug}/` : '/blog/');
const sectorFromPath = (path) => path.match(/^\/blog\/categoria\/([^/]+)\/?$/)?.[1] || null;

/* Stesso ritmo delle entrate del sito (vedi .enter in global.css): partenza
   decisa, arrivo morbido, nessun rimbalzo. */
const GLIDE = { duration: 0.46, ease: [0.16, 1, 0.3, 1] };
const FADE = { duration: 0.26, ease: [0.16, 1, 0.3, 1] };
const PILL = { type: 'spring', stiffness: 430, damping: 40, mass: 0.9 };

/* Usato sia per /blog/ (activeSector assente) sia per
   /blog/categoria/<settore>/ (activeSector impostato). In entrambi i casi
   arrivano TUTTI i post: il filtro avviene qui, così cliccare una categoria
   non ricarica la pagina. Al primo render il filtro vale activeSector, quindi
   l'HTML prerenderizzato di ogni pagina categoria resta identico a prima. */
export default function BlogIndex({ posts, activeSector, sectorSlugs = [] }) {
  const [active, setActive] = useState(activeSector || null);
  /* La classe .enter anima l'entrata della pagina al primo paint. Dal primo
     clic in poi le card entrano ed escono con Motion: le due animazioni non
     devono sovrapporsi sulla stessa card. */
  const [swapped, setSwapped] = useState(false);
  const reduce = useReducedMotion();

  const usedSectorSlugs = new Set(sectorSlugs.length ? sectorSlugs : posts.map((post) => post.sector));
  const availableSectors = SECTORS.filter((sector) => usedSectorSlugs.has(sector.slug));
  const filters = [{ slug: null, label: 'Tutti' }, ...availableSectors];
  const visible = active ? posts.filter((post) => post.sector === active) : posts;
  const title = active ? `Blog: ${sectorBySlug(active).label}` : 'Blog';

  /* Indietro e avanti del browser: le voci di cronologia scritte dal filtro
     sono nello stesso documento, quindi arriva popstate e non un
     ricaricamento. */
  useEffect(() => {
    const onPop = () => {
      setSwapped(true);
      setActive(sectorFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  /* Barra degli indirizzi, titolo della scheda e canonical seguono il filtro:
     l'indirizzo è quello della pagina categoria vera, già prerenderizzata e
     nella sitemap, così condividerlo apre esattamente la stessa vista. */
  useEffect(() => {
    if (!swapped) return;
    const path = pathFor(active);
    if (window.location.pathname !== path) window.history.pushState({ sector: active }, '', path);
    document.title = blogListTitle(active);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', `${BASE}${path}`);
  }, [active, swapped]);

  const choose = (event, slug) => {
    // Ctrl/cmd/shift o tasto centrale: lasciamo fare al browser, così la
    // categoria si apre comunque in una scheda nuova.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setSwapped(true);
    setActive(slug);
  };

  return (
    <BlogChrome>
      <div className="wrap blog-index">
        <nav className="blog-breadcrumb enter" aria-label="Posizione nel sito" style={{ '--enter-y': '14px', '--enter-dur': '0.62s', '--enter-delay': '0.04s' }}>
          <a href="/">Rush AI</a>
          <span aria-hidden="true">/</span>
          {active ? <a href="/blog/" onClick={(event) => choose(event, null)}>Blog</a> : <span aria-current="page">Blog</span>}
          <AnimatePresence initial={false}>
            {active ? (
              <motion.span
                key={active}
                className="blog-index__crumb-tail"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={reduce ? { duration: 0 } : FADE}
              >
                <span aria-hidden="true">/</span>
                <span aria-current="page">{sectorBySlug(active).label}</span>
              </motion.span>
            ) : null}
          </AnimatePresence>
        </nav>

        <h1 className="blog-index__title enter" style={{ '--enter-y': '18px', '--enter-dur': '0.68s', '--enter-delay': '0.1s' }}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={active || 'tutti'}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={reduce ? { duration: 0 } : { duration: 0.18, ease: 'linear' }}
            >
              {title}
            </motion.span>
          </AnimatePresence>
        </h1>

        <p className="blog-index__intro enter" style={{ '--enter-y': '18px', '--enter-dur': '0.68s', '--enter-delay': '0.16s' }}>
          <ArticleHeadlineText>Guide pratiche per collegare dati, strumenti e attività. Idee concrete per scegliere meglio e lavorare con più controllo.</ArticleHeadlineText>
        </p>

        <div className="blog-index__filters enter" role="navigation" aria-label="Filtra per categoria" style={{ '--enter-y': '14px', '--enter-dur': '0.62s', '--enter-delay': '0.22s' }}>
          {filters.map((filter) => {
            const current = active === filter.slug;
            return (
              <a
                key={filter.slug || 'tutti'}
                className={`chip chip--surface blog-index__filter${current ? ' is-active' : ''}`}
                href={pathFor(filter.slug)}
                aria-current={current ? 'page' : undefined}
                onClick={(event) => choose(event, filter.slug)}
              >
                {/* Una sola pastiglia accento per tutta la barra: con lo stesso
                    layoutId Motion la fa scivolare da una categoria all'altra
                    invece di spegnerla e riaccenderla altrove. Con movimento
                    ridotto resta l'elemento, cambia solo la durata: il markup
                    non deve dipendere da una preferenza che il server non
                    conosce, altrimenti l'idratazione non combacia. */}
                {current ? (
                  <motion.span
                    className="blog-index__filter-fill"
                    layoutId="blog-index-filter"
                    transition={reduce ? { duration: 0 } : PILL}
                  />
                ) : null}
                <span className="blog-index__filter-label">{filter.label}</span>
              </a>
            );
          })}
        </div>

        <ul className="blog-index__list">
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((post, index) => (
              <motion.li
                key={post.slug}
                layout
                className={`blog-index__item${swapped ? '' : ' enter'}`}
                style={swapped ? undefined : { '--enter-y': '28px', '--enter-dur': '0.7s', '--enter-delay': `${0.3 + Math.min(index, 5) * 0.08}s` }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={reduce ? { duration: 0 } : { layout: GLIDE, opacity: { ...FADE, delay: swapped ? Math.min(index, 5) * 0.045 : 0 } }}
              >
                <a href={`/blog/${post.slug}`} className="blog-index__link">
                  <div className="blog-index__visual">
                    {post.image ? (
                      <div className="blog-index__cover">
                        <img src={post.image} alt={post.imageAlt || post.title} loading="lazy" />
                      </div>
                    ) : null}
                    <time className="blog-index__item-date" dateTime={post.date}>
                      <Calendar size={13} strokeWidth={1.8} aria-hidden="true" />
                      {formatDate(post.date)}
                    </time>
                  </div>
                  <div className="blog-index__body">
                    <h2 className="blog-index__item-title">{post.title}</h2>
                    <p className="blog-index__item-excerpt">{post.excerpt}</p>
                    <span className="btn btn--primary btn--hero blog-index__item-cta">
                      Leggi l'articolo
                      <span className="btn__badge">
                        <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
                      </span>
                    </span>
                  </div>
                </a>
              </motion.li>
            ))}
          </AnimatePresence>
          {visible.length === 0 ? <li className="blog-index__empty">Ancora nessun articolo in questa categoria.</li> : null}
        </ul>
      </div>
    </BlogChrome>
  );
}
