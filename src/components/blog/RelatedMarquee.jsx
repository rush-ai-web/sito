import { Clock, Calendar, ArrowRight } from 'lucide-react';

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
}

function Card({ post }) {
  return (
    <a className="blog-marquee__card" href={`/blog/${post.slug}`}>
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

/* Anteprima degli altri articoli: una riga sola con gli articoli che
   esistono davvero, senza mazzo duplicato né loop infinito (si vedevano
   gli stessi titoli più volte di fila). Le card restano centrate sotto al
   titolo finché ci stanno, poi la riga scorre a mano. */
export default function RelatedMarquee({ posts }) {
  if (!posts || posts.length === 0) return null;

  return (
    <section className="blog-marquee" aria-labelledby="blog-more-title">
      <div className="wrap blog-marquee__head">
        <h2 id="blog-more-title" className="t-sec blog-marquee__title-main">Potrebbe interessarti anche</h2>
      </div>
      <div className="blog-marquee__viewport">
        <div className="blog-marquee__track">
          {posts.map((post) => (
            <Card key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
