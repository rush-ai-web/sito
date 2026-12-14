import { ArrowRight, Clock, Calendar } from 'lucide-react';
import { useThemeValue } from '../lib/hooks';
import recentPosts from '../data/recent-posts.json';

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
}

function Card({ post, hidden }) {
  return (
    <a
      className="blog-marquee__card"
      href={`/blog/${post.slug}`}
      tabIndex={hidden ? -1 : 0}
      aria-hidden={hidden || undefined}
      data-marquee-dup={hidden ? 'true' : undefined}
    >
      <div className="blog-marquee__cover">
        {post.image ? <img src={post.image} alt={post.imageAlt || post.title} loading="lazy" /> : null}
      </div>
      <div className="blog-marquee__body">
        <p className="blog-marquee__title">{post.title}</p>
        <div className="blog-marquee__meta">
          {post.readingMinutes ? (
            <span>
              <Clock size={13} strokeWidth={2} />
              {post.readingMinutes} min
            </span>
          ) : null}
          <span>
            <Calendar size={13} strokeWidth={2} />
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </span>
        </div>
        <span className="blog-marquee__cta">
          Leggi l'articolo
          <ArrowRight size={14} strokeWidth={2.2} />
        </span>
      </div>
    </a>
  );
}

/* Stesso linguaggio visivo del carosello "Potrebbe interessarti anche" del
   blog (stesse classi .blog-marquee__*, stesso loop CSS a due copie del
   mazzo), ma con testata a bordo sezione come il nastro dei settori:
   titolo a sx e CTA a dx dentro .wrap, poi il track fuori da .wrap per
   scorrere a piena larghezza. Pausa in hover/focus e disattivazione sotto
   gli 860px sono gestite in CSS, non qui (vedi .home-blog__track in
   global.css), esattamente come in RelatedMarquee. */
export default function BlogPreview() {
  const theme = useThemeValue();

  if (!recentPosts || recentPosts.length === 0) return null;
  const minCards = 6;
  const repeats = Math.max(1, Math.ceil(minCards / recentPosts.length));
  const items = Array.from({ length: repeats }, () => recentPosts).flat();

  return (
    <section data-tone={theme === 'dark' ? 'dark' : 'light'} className="section section--blog-home">
      <div className="wrap">
        <div className="home-blog__head">
          <h2 className="t-sec">Dal blog di Rush</h2>
          <a className="btn btn--primary btn--hero home-blog__cta" href="/blog/">
            Scopri il blog
            <span className="btn__badge" aria-hidden="true">
              <ArrowRight size={18} strokeWidth={2} />
            </span>
          </a>
        </div>
      </div>

      <div className="home-blog__viewport">
        <div className="home-blog__track">
          {items.map((post, i) => (
            <Card key={`a-${post.slug}-${i}`} post={post} />
          ))}
          {items.map((post, i) => (
            <Card key={`b-${post.slug}-${i}`} post={post} hidden />
          ))}
        </div>
      </div>

      {/* Stessa CTA dell'header, spostata qui sotto: a mobile l'header mostra
          solo il titolo centrato e questa versione prende il suo posto sotto
          al carosello (vedi la regola mobile in global.css che le nasconde
          a vicenda). */}
      <div className="wrap home-blog__cta-row home-blog__cta-row--mobile">
        <a className="btn btn--primary btn--hero home-blog__cta" href="/blog/">
          Scopri il blog
          <span className="btn__badge" aria-hidden="true">
            <ArrowRight size={18} strokeWidth={2} />
          </span>
        </a>
      </div>
    </section>
  );
}
