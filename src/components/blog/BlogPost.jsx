import { useRef } from 'react';
import BlogChrome from './BlogChrome';
import ReadingProgress from './ReadingProgress';
import { sectorBySlug } from '../../lib/sectors';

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

export default function BlogPost({ post }) {
  const sector = sectorBySlug(post.sector);
  const Icon = sector.icon;
  const bodyRef = useRef(null);
  const hasToc = post.headings && post.headings.length >= 2;
  const hasRelated = post.related && post.related.length > 0;
  const hasPager = post.prev || post.next;

  return (
    <BlogChrome>
      <ReadingProgress targetRef={bodyRef} />
      <article className="blog-article">
        <div className="wrap blog-article__header fx-spot fx-accent-glow">
          <nav className="blog-breadcrumb" aria-label="Posizione nel sito">
            <a href="/">Rush AI</a>
            <span aria-hidden="true">/</span>
            <a href="/blog/">Blog</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{post.title}</span>
          </nav>
          <a className="chip chip--surface blog-article__sector" href={`/blog/categoria/${sector.slug}/`}>
            <Icon size={14} strokeWidth={2} />
            {sector.label}
          </a>
          <h1 className="blog-article__title">{post.title}</h1>
          <p className="blog-article__meta">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {post.readingMinutes ? <> · {post.readingMinutes} min di lettura</> : null}
          </p>
        </div>

        {hasToc ? (
          <details className="wrap blog-article__toc">
            <summary>In questo articolo</summary>
            <ul>
              {post.headings.map((h) => (
                <li key={h.id}>
                  <a href={`#${h.id}`}>{h.text}</a>
                </li>
              ))}
            </ul>
          </details>
        ) : null}

        <div className="wrap blog-article__body" ref={bodyRef} dangerouslySetInnerHTML={{ __html: post.bodyHtml }} />

        <div className="wrap blog-article__cta">
          <a className="btn btn--primary btn--hero" href="/#contatti">
            Parliamo della tua attività
          </a>
        </div>

        {hasRelated ? (
          <div className="wrap blog-article__related">
            <p className="blog-article__related-label">Continua a leggere</p>
            <div className="blog-article__related-list">
              {post.related.map((r) => (
                <PostLink key={r.slug} post={r} />
              ))}
            </div>
          </div>
        ) : null}

        {hasPager ? (
          <nav className="wrap blog-article__pager" aria-label="Articoli della stessa serie">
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
      </article>
    </BlogChrome>
  );
}
