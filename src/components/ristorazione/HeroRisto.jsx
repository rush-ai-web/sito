import { ArrowDown, UtensilsCrossed } from 'lucide-react';
import HeroSceneRisto from './HeroSceneRisto';

export default function HeroRisto() {
  return (
    <section id="home" data-tone="light" className="section hero fx-grain">
      <span className="hero__aurora" aria-hidden="true" />

      <div className="wrap hero__wrap">
        <div className="hero__logo-eyebrow hero__logo-eyebrow--risto enter">
          <img
            src="./rush-logo-orange.webp"
            alt="Logo Rush Ristorazione"
            width="800"
            height="200"
            loading="eager"
            className="hero__logo-img hero__logo-img--l"
          />
          <img
            src="./rush-logo-orange-dark.webp"
            alt="Rush Ristorazione"
            aria-hidden="true"
            width="800"
            height="200"
            loading="eager"
            className="hero__logo-img hero__logo-img--d"
          />
          <span className="risto-brand-icon risto-brand-icon--hero" aria-hidden="true">
            <UtensilsCrossed size={19} strokeWidth={2.15} />
          </span>
        </div>

        <h1 className="hero__title enter" style={{ '--enter-delay': '0.06s' }}>
          Rush AI: il centro operativo intelligente per il tuo <span className="hero-accent">bar o ristorante</span>
        </h1>

        <p className="hero__note enter" style={{ '--enter-delay': '0.12s' }}>
          <strong>
            Collega gli strumenti che usi già.{' '}
            <br className="hero-note-mobile-break" />
            Vedi il locale nel suo insieme.
          </strong>{' '}
          <br className="hero-note-break" />
          Rush AI collega cassa, acquisti, magazzino e personale, aiutandoti a controllare costi e
          margini con il supporto dell’intelligenza artificiale. Puoi integrare anche prenotazioni, sito e marketing.
        </p>

        <div className="btn-row hero__cta enter" style={{ '--enter-delay': '0.18s' }}>
          <a className="btn btn--hero btn--accent" href="#contatti">
            Prenota una demo
            <span className="btn__badge">
              <ArrowDown size={16} strokeWidth={2.2} />
            </span>
          </a>
          <a className="btn btn--primary btn--hero" href="#funzioni">
            Scopri tutte le funzioni
            <span className="btn__badge">
              <ArrowDown size={16} strokeWidth={2.2} />
            </span>
          </a>
        </div>
      </div>

      <div
        className="hero__stage enter"
        style={{ '--enter-y': '44px', '--enter-dur': '1s', '--enter-delay': '0.4s' }}
      >
        <span className="hero__beam" aria-hidden="true" />
        <div className="wrap">
          <HeroSceneRisto />
        </div>
      </div>
    </section>
  );
}
