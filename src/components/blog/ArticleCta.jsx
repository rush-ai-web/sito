import { ArrowRight } from 'lucide-react';
import { useAnimationActivity } from '../../lib/hooks';

export default function ArticleCta({ question, text }) {
  const [ref, active] = useAnimationActivity();
  return (
    <aside ref={ref} data-motion-active={active} className="article-cta" aria-label={question}>
      <div className="article-cta__mark" aria-hidden="true">
        <img className="article-cta__logo-light" src="/rush-mark-on-dark.png" alt="Marchio Rush bianco con accento blu" width="48" height="48" />
        <img className="article-cta__logo-dark" src="/rush-mark.png" alt="Marchio Rush nero con accento blu" width="48" height="48" />
      </div>
      <div className="article-cta__copy">
        <h3>{question}</h3>
        <p>{text}</p>
      </div>
      <a className="btn btn--primary btn--hero" href="/#contatti">
        Parliamone
        <span className="btn__badge"><ArrowRight size={16} strokeWidth={2.2} /></span>
      </a>
    </aside>
  );
}
