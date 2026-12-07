import { useRef } from 'react';
import { Sparkles, Clock, Calendar, ArrowDown } from 'lucide-react';
import BlogChrome from './BlogChrome';
import ReadingProgress from './ReadingProgress';
import TableOfContents from './TableOfContents';
import ShareLinks from './ShareLinks';
import { sectorBySlug, SECTORS } from '../../lib/sectors';

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
}

function PostLink({ post }) {
  const sector = sectorBySlug(post.sector);
  return (
    <a className="blog-article__related-link" href={`/blog/${post.slug}`}>
      <span className="chip chip--surface blog-article__related-sector">{sector.label}</span>
      <span className="blog-article__related-title">{post.title}</span>
    </a>
  );
}

function RecentPostCard({ post }) {
  return (
    <a className="blog-article__recent-link" href={`/blog/${post.slug}`}>
      <span className="blog-article__recent-date">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
      </span>
      <span className="blog-article__recent-title">{post.title}</span>
    </a>
  );
}

export default function BlogPost({ post }) {
  const sector = sectorBySlug(post.sector);
  const bodyRef = useRef(null);
  const hasToc = post.headings && post.headings.length >= 2;
  const hasRelated = post.related && post.related.length > 0;
  const hasPager = post.prev || post.next;
  const hasRecent = post.recent && post.recent.length > 0;
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://rush-ai.it';

  return (
    <BlogChrome>
      <ReadingProgress targetRef={bodyRef} />
      <article className="blog-article">
        <div className="wrap blog-article__grid">
          <div className="blog-article__headrow fx-spot fx-accent-glow">
            <nav className="blog-breadcrumb blog-breadcrumb--sm" aria-label="Posizione nel sito">
              <a href="/">Rush AI</a>
              <span aria-hidden="true">/</span>
              <a href="/blog/">Blog</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{post.title}</span>
            </nav>
            <h1 className="blog-article__title">{post.title}</h1>

            <div className="blog-article__pills">
              <span className="chip chip--surface">
                <Sparkles size={14} strokeWidth={2} />
                Rush AI
              </span>
              <a className="chip chip--surface" href={`/blog/categoria/${sector.slug}/`}>
                {sector.label}
              </a>
              {post.readingMinutes ? (
                <span className="chip chip--surface">
                  <Clock size={14} strokeWidth={2} />
                  {post.readingMinutes} min di lettura
                </span>
              ) : null}
              <span className="chip chip--surface">
                <Calendar size={14} strokeWidth={2} />
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </span>
            </div>

            {post.image ? (
              <div className="blog-article__cover">
                <img src={post.image} alt={post.imageAlt || post.title} loading="eager" />
                {post.imageCredit ? (
                  <p className="blog-article__cover-credit">
                    Foto:{' '}
                    {post.imageCreditUrl ? (
                      <a href={post.imageCreditUrl} target="_blank" rel="noopener noreferrer">
                        {post.imageCredit}
                      </a>
                    ) : (
                      post.imageCredit
                    )}
                    {' '}· CC BY 2.0
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>

          {hasToc ? <TableOfContents headings={post.headings} /> : null}

          <div className="blog-article__main">
            <div className="blog-article__body" ref={bodyRef} dangerouslySetInnerHTML={{ __html: post.bodyHtml }} />

            <div className="blog-article__cta">
              <p className="blog-article__cta-title">Vuoi smettere di rincorrere i dati sparsi tra Excel e gestionali?</p>
              <p className="blog-article__cta-text">Rush AI collega gli strumenti che usi già e ti dà le risposte in un posto solo.</p>
              <a className="btn btn--primary btn--hero" href="/#contatti">
                Parliamo della tua attività
                <span className="btn__badge">
                  <ArrowDown size={16} strokeWidth={2.2} />
                </span>
              </a>
            </div>

            {hasRelated ? (
              <div className="blog-article__related">
                <p className="blog-article__side-label">Continua a leggere</p>
                <div className="blog-article__related-list">
                  {post.related.map((r) => (
                    <PostLink key={r.slug} post={r} />
                  ))}
                </div>
              </div>
            ) : null}

            {hasPager ? (
              <nav className="blog-article__pager" aria-label="Articoli della stessa serie">
                {post.prev ? (
                  <a className="blog-article__pager-link blog-article__pager-link--prev" href={`/blog/${post.prev.slug}`}>
                    <span className="blog-article__pager-dir">Precedente</span>
                    <span className="blog-article__pager-title">{post.prev.title}</span>
                  </a>
                ) : (
                  <span />
                )}
                {post.next ? (
                  <a className="blog-article__pager-link blog-article__pager-link--next" href={`/blog/${post.next.slug}`}>
                    <span className="blog-article__pager-dir">Successivo</span>
                    <span className="blog-article__pager-title">{post.next.title}</span>
                  </a>
                ) : (
                  <span />
                )}
              </nav>
            ) : null}
          </div>

          <aside className="blog-article__side">
            <div className="blog-article__side-card">
              <div className="blog-article__side-block">
                <p className="blog-article__side-label">Condividi l'articolo</p>
                <ShareLinks url={`${origin}/blog/${post.slug}`} title={post.title} />
              </div>

              {hasRecent ? (
                <div className="blog-article__side-block">
                  <p className="blog-article__side-label">Articoli recenti</p>
                  <div className="blog-article__recent-list">
                    {post.recent.map((r) => (
                      <RecentPostCard key={r.slug} post={r} />
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="blog-article__side-block">
                <p className="blog-article__side-label">Categorie</p>
                <div className="blog-article__side-categories">
                  {SECTORS.map((s) => (
                    <a key={s.slug} className="chip chip--surface" href={`/blog/categoria/${s.slug}/`}>
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </article>
    </BlogChrome>
  );
}
