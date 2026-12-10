import { Clock, Calendar, ArrowRight } from 'lucide-react';

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
}

function Card({ post, hidden, keyPrefix }) {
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

/* Anteprima degli altri articoli come marquee orizzontale: da desktop
   scorre da sola a ciclo continuo (bordi sfumati via mask-image) e si
   ferma in hover; il mazzo di card compare due volte di fila nello stesso
   track, così l'animazione (-50% di traslazione) riparte senza scatti.
   La seconda metà è marcata aria-hidden e esclusa dal tab, perché agli
   occhi di chi naviga è lo stesso contenuto ripetuto. Da mobile
   l'animazione è disattivata via CSS e il track diventa uno scroll
   orizzontale normale: lì la metà duplicata resta nascosta (display:none),
   non serve per lo scroll reale dell'utente. */
export default function RelatedMarquee({ posts }) {
  if (!posts || posts.length === 0) return null;
  const minCards = 6;
  const repeats = Math.max(1, Math.ceil(minCards / posts.length));
  const items = Array.from({ length: repeats }, () => posts).flat();

  return (
    <section className="blog-marquee" aria-labelledby="blog-more-title">
      <div className="wrap blog-marquee__head">
        <h2 id="blog-more-title" className="t-sec blog-marquee__title-main">Potrebbe interessarti anche</h2>
      </div>
      <div className="blog-marquee__viewport">
        <div className="blog-marquee__track">
          {items.map((post, i) => (
            <Card key={`a-${post.slug}-${i}`} post={post} />
          ))}
          {items.map((post, i) => (
            <Card key={`b-${post.slug}-${i}`} post={post} hidden />
          ))}
        </div>
      </div>
    </section>
  );
}
