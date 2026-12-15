import { useEffect, useRef, useState } from 'react';
import { Clock, Calendar } from 'lucide-react';
import ArticleCta from './ArticleCta';
import ArticleHeadlineText from './ArticleHeadlineText';
import BlogChrome from './BlogChrome';
import ReadingProgress from './ReadingProgress';
import TableOfContents from './TableOfContents';
import ShareLinks from './ShareLinks';
import RelatedMarquee from './RelatedMarquee';
import { sectorBySlug } from '../../lib/sectors';

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function BlogPost({ post }) {
  const sector = sectorBySlug(post.sector);
  const bodyRef = useRef(null);
  const readingRef = useRef(null);
  const endRef = useRef(null);
  const [railsVisible, setRailsVisible] = useState(true);
  const hasToc = post.headings && post.headings.length >= 2;
  const hasPager = post.prev || post.next;
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://rush-ai.it';
  const shareUrl = `${origin}/blog/${post.slug}`;

  useEffect(() => {
    const reading = readingRef.current;
    const end = endRef.current;
    if (!reading || !end) return;
    const sync = () => setRailsVisible(end.getBoundingClientRect().top > window.innerHeight);
    // Observing both the long reading area and its end also catches instant
    // jumps straight to the footer, which can skip a small sentinel entirely.
    const observer = new IntersectionObserver(sync);
    observer.observe(reading);
    observer.observe(end);
    window.addEventListener('resize', sync);
    sync();
    return () => { observer.disconnect(); window.removeEventListener('resize', sync); };
  }, [post.slug]);

  return (
    <BlogChrome>
      <ReadingProgress targetRef={bodyRef} />
      <div className="blog-article__share-rail" data-reading-active={railsVisible} aria-label="Condividi l'articolo">
        <ShareLinks url={shareUrl} title={post.title} className="blog-article__share--vertical" />
      </div>
      <article className="blog-article" data-reading-active={railsVisible}>
        <div className="wrap blog-article__grid" ref={readingRef}>
          <div className="blog-article__headrow">
            <nav className="blog-breadcrumb blog-breadcrumb--sm" aria-label="Posizione nel sito">
              <a href="/">Rush AI</a>
              <span aria-hidden="true">/</span>
              <a href="/blog/">Blog</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{post.title}</span>
            </nav>
            <h1 className="blog-article__title"><ArticleHeadlineText>{post.title}</ArticleHeadlineText></h1>

            <div className="blog-article__pills">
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

            <p className="blog-article__intro"><ArticleHeadlineText>{post.intro || post.excerpt}</ArticleHeadlineText></p>

            {post.image ? (
              <div className="blog-article__cover">
                {/* data-cover-vt: è questa la copertina che "continua"
                    dalla card dell'articolo (vedi lib/cover-transition.js).
                    width/height sono quelli veri del file: il browser
                    riserva lo spazio giusto prima di scaricare la foto. */}
                <img
                  src={post.image}
                  alt={post.imageAlt || post.title}
                  width={post.imageWidth || undefined}
                  height={post.imageHeight || undefined}
                  loading="eager"
                  data-cover-vt=""
                />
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
                    {' '}· {post.imageLicense}
                  </p>
                ) : null}
              </div>
            ) : null}

            <ShareLinks url={shareUrl} title={post.title} className="blog-article__share--inline" />
          </div>

          <div className="blog-article__body-row">
            {hasToc ? <TableOfContents headings={post.headings} /> : null}

            <div className="blog-article__main">
              <div className="blog-article__body" ref={bodyRef}>
                {post.bodyHtml.split(/<!-- rush:cta:(\d+) -->/).map((part, index) => {
                  if (index % 2 === 0) return <div key={index} dangerouslySetInnerHTML={{ __html: part }} />;
                  const cta = post.ctas?.[Number(part)];
                  return cta ? <ArticleCta key={index} {...cta} sector={post.sector} /> : null;
                })}
              </div>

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
              <div className="blog-article__share-end" role="group" aria-labelledby="article-share-label">
                <p id="article-share-label">Condividi questo articolo:</p>
                <ShareLinks url={shareUrl} title={post.title} className="blog-article__share--bottom" />
              </div>
            </div>
          </div>
        </div>
        <div className="blog-article__end" ref={endRef} aria-hidden="true" />
        <RelatedMarquee posts={post.others} />
      </article>
    </BlogChrome>
  );
}
