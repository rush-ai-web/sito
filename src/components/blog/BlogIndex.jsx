import BlogChrome from './BlogChrome';
import { SECTORS, sectorBySlug } from '../../lib/sectors';
import { ArrowRight, Calendar } from 'lucide-react';

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
}

/* Usato sia per /blog/ (activeSector assente, tutti i post) sia per
   /blog/categoria/<settore>/ (activeSector impostato, posts già filtrati). */
export default function BlogIndex({ posts, activeSector, sectorSlugs = [] }) {
  const usedSectorSlugs = new Set(sectorSlugs.length ? sectorSlugs : posts.map((post) => post.sector));
  const availableSectors = SECTORS.filter((sector) => usedSectorSlugs.has(sector.slug));
  const title = activeSector ? `Blog — ${sectorBySlug(activeSector).label}` : 'Blog';
  return (
    <BlogChrome>
      <div className="wrap blog-index">
        <nav className="blog-breadcrumb enter" aria-label="Posizione nel sito" style={{ '--enter-y': '14px', '--enter-dur': '0.62s', '--enter-delay': '0.04s' }}>
          <a href="/">Rush AI</a>
          <span aria-hidden="true">/</span>
          {activeSector ? <a href="/blog/">Blog</a> : <span aria-current="page">Blog</span>}
          {activeSector ? (
            <>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{sectorBySlug(activeSector).label}</span>
            </>
          ) : null}
        </nav>

        <h1 className="blog-index__title enter" style={{ '--enter-y': '18px', '--enter-dur': '0.68s', '--enter-delay': '0.1s' }}>{title}</h1>

        <p className="blog-index__intro enter" style={{ '--enter-y': '18px', '--enter-dur': '0.68s', '--enter-delay': '0.16s' }}>
          Guide pratiche per collegare dati, strumenti e attività. Idee concrete per scegliere meglio e lavorare con più controllo.
        </p>

        <div className="blog-index__filters enter" role="navigation" aria-label="Filtra per categoria" style={{ '--enter-y': '14px', '--enter-dur': '0.62s', '--enter-delay': '0.22s' }}>
          <a className={`chip chip--surface${!activeSector ? ' is-active' : ''}`} href="/blog/">
            Tutti
          </a>
          {availableSectors.map((s) => (
            <a
              key={s.slug}
              className={`chip chip--surface${activeSector === s.slug ? ' is-active' : ''}`}
              href={`/blog/categoria/${s.slug}/`}
            >
              {s.label}
            </a>
          ))}
        </div>

        <ul className="blog-index__list">
          {posts.map((post, index) => {
            return (
              <li
                key={post.slug}
                className="blog-index__item enter"
                style={{ '--enter-y': '28px', '--enter-dur': '0.7s', '--enter-delay': `${0.3 + Math.min(index, 5) * 0.08}s` }}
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
              </li>
            );
          })}
          {posts.length === 0 ? <li className="blog-index__empty">Ancora nessun articolo in questa categoria.</li> : null}
        </ul>
      </div>
    </BlogChrome>
  );
}
