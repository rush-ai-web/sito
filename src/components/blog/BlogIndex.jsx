import BlogChrome from './BlogChrome';
import { SECTORS, sectorBySlug } from '../../lib/sectors';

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
        <nav className="blog-breadcrumb" aria-label="Posizione nel sito">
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

        <h1 className="blog-index__title">{title}</h1>

        <div className="blog-index__filters" role="navigation" aria-label="Filtra per categoria">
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
          {posts.map((post) => {
            return (
              <li key={post.slug} className="blog-index__item">
                <a href={`/blog/${post.slug}`} className="blog-index__link">
                  <div className="blog-index__visual">
                    {post.image ? (
                      <div className="blog-index__cover">
                        <img src={post.image} alt={post.imageAlt || post.title} loading="lazy" />
                      </div>
                    ) : null}
                    <time className="blog-index__item-date" dateTime={post.date}>
                      {formatDate(post.date)}
                    </time>
                  </div>
                  <div className="blog-index__body">
                    <h2 className="blog-index__item-title">{post.title}</h2>
                    <p className="blog-index__item-excerpt">{post.excerpt}</p>
                    <span className="blog-index__item-cta">
                      Leggi l'articolo <span aria-hidden="true">→</span>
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
