import BlogChrome from './BlogChrome';
import { sectorBySlug } from '../../lib/sectors';

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function BlogPost({ post }) {
  const sector = sectorBySlug(post.sector);
  const Icon = sector.icon;
  return (
    <BlogChrome>
      <article className="blog-article">
        <div className="wrap blog-article__header">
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

        <div className="wrap blog-article__body" dangerouslySetInnerHTML={{ __html: post.bodyHtml }} />

        <div className="wrap blog-article__cta">
          <a className="btn btn--primary btn--hero" href="/#contatti">
            Parliamo della tua attività
          </a>
        </div>
      </article>
    </BlogChrome>
  );
}
