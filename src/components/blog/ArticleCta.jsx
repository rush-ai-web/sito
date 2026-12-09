import { ArrowUpRight } from 'lucide-react';

export default function ArticleCta({ question, text }) {
  return (
    <aside className="article-cta" aria-label={question}>
      <div className="article-cta__mark" aria-hidden="true">
        <img src="/rush-mark-on-dark.png" alt="Marchio Rush" width="48" height="48" />
      </div>
      <div className="article-cta__copy">
        <h3>{question}</h3>
        <p>{text}</p>
      </div>
      <a className="btn btn--primary" href="/#contatti">
        Parliamone
        <span className="btn__badge"><ArrowUpRight size={16} strokeWidth={2.2} /></span>
      </a>
    </aside>
  );
}
