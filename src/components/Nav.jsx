import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue } from 'framer-motion';
import { watchNavWidth, watchActiveSection } from '../lib/scrollControls';
import { ArrowRight, Menu, UtensilsCrossed, X } from 'lucide-react';
import { EASE_MODAL } from '../lib/motion';

/* variante ristorazione: stesso lockup, logo con R arancione al posto
   del blu. */
const LOGO_SETS = {
  default: {
    dark: {
      src: './rush-logo-dark.png',
      srcSet: './rush-logo-dark-192.png 192w, ./rush-logo-dark-320.png 320w, ./rush-logo-dark.png 800w',
    },
    light: {
      src: './rush-logo.png',
      srcSet: './rush-logo-192.png 192w, ./rush-logo-320.png 320w, ./rush-logo.png 800w',
    },
  },
  ristorazione: {
    dark: {
      src: './rush-logo-orange-dark.webp',
      srcSet: './rush-logo-orange-dark-192.webp 192w, ./rush-logo-orange-dark-320.webp 320w, ./rush-logo-orange-dark.webp 800w',
    },
    light: {
      src: './rush-logo-orange.webp',
      srcSet: './rush-logo-orange-192.webp 192w, ./rush-logo-orange-320.webp 320w, ./rush-logo-orange.webp 800w',
    },
  },
};

function LogoMark({ variant = 'default' }) {
  const set = LOGO_SETS[variant] || LOGO_SETS.default;
  const alt = variant === 'ristorazione' ? 'Rush Ristorazione' : 'Rush';
  return (
    <span className={`nav__logo-wrap${variant === 'ristorazione' ? ' nav__logo-wrap--ristorazione' : ''}`}>
      <img
        src={set.dark.src}
        srcSet={set.dark.srcSet}
        sizes={set.dark.srcSet ? '(max-width: 980px) 76px, 96px' : undefined}
        alt={alt}
        width="800"
        height="200"
        loading="eager"
        className="nav__logo-img nav__logo-img--on-dark"
      />
      <img
        src={set.light.src}
        srcSet={set.light.srcSet}
        sizes={set.light.srcSet ? '(max-width: 980px) 76px, 96px' : undefined}
        alt={alt}
        aria-hidden="true"
        width="800"
        height="200"
        loading="eager"
        className="nav__logo-img nav__logo-img--on-light"
      />
      {variant === 'ristorazione' ? (
        <span className="risto-brand-icon risto-brand-icon--nav" aria-hidden="true">
          <UtensilsCrossed size={15} strokeWidth={2.2} />
        </span>
      ) : null}
    </span>
  );
}

const LINKS = [
  ['Come funziona', '#soluzione'],
  ['Metodo', '#metodo'],
  ['Prezzi', '#prezzi'],
  ['FAQ', '#faq'],
  ['Blog', '/blog/'],
];

function ContactLink({ className = '', onClick, label = 'Parliamone', href = '#contatti' }) {
  return (
    <a className={`btn btn--accent btn--hero nav__cta ${className}`} href={href} onClick={onClick}>
      {label}
      <span className="btn__badge">
        <ArrowRight size={14} strokeWidth={2.4} />
      </span>
    </a>
  );
}

export default function Nav({ logoVariant = 'default', links = LINKS, contactLabel = 'Parliamone', homeHref = '#home', contactHref = '#contatti' }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  /* wide at the top (almost full screen), shrinks to a compact pill on scroll */
  const navW = useMotionValue(1160);
  useEffect(() => watchNavWidth(width => navW.set(width)), [navW]);

  const [activeHref, setActiveHref] = useState(null);
  useEffect(() => {
    const ids = links.map(([, href]) => href.replace('#', ''));
    return watchActiveSection(ids, id => setActiveHref(id ? `#${id}` : null));
  }, [links]);

  useEffect(() => {
    const closeWithKeyboard = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    const closeOnDesktop = () => {
      if (window.innerWidth > 980) setMobileOpen(false);
    };

    window.addEventListener('keydown', closeWithKeyboard);
    window.addEventListener('resize', closeOnDesktop);
    document.documentElement.classList.toggle('nav-menu-open', mobileOpen);

    return () => {
      window.removeEventListener('keydown', closeWithKeyboard);
      window.removeEventListener('resize', closeOnDesktop);
      document.documentElement.classList.remove('nav-menu-open');
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);
  return (
    <motion.header
      className={`nav enter${mobileOpen ? ' is-open' : ''}`}
      style={{ width: navW, '--enter-y': '-70px', '--enter-dur': '0.7s', '--enter-delay': '0.1s' }}
    >
      <div className="nav__pill">
        <a className="nav__brand" href={homeHref} rel="home" aria-label="Rush, torna all'inizio" onClick={closeMobile}>
          <LogoMark variant={logoVariant} />
        </a>

        <nav className="nav__links" aria-label="Navigazione principale">
          {links.map(([label, href]) => (
            <a
              key={href}
              className={`nav__link${href === activeHref ? ' is-active' : ''}`}
              href={href}
            >
              {label}
            </a>
          ))}
        </nav>

        <ContactLink label={contactLabel} href={contactHref} />

        <button
          type="button"
          className="nav__menu-toggle"
          aria-expanded={mobileOpen}
          aria-controls="nav-mobile-menu"
          aria-label={mobileOpen ? 'Chiudi il menu' : 'Apri il menu'}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X size={22} strokeWidth={1.8} /> : <Menu size={24} strokeWidth={1.8} />}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {mobileOpen ? (
          <motion.nav
            id="nav-mobile-menu"
            className="nav__mobile-panel"
            aria-label="Navigazione mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.34, ease: EASE_MODAL }}
          >
            <div className="nav__mobile-inner">
              {links.map(([label, href], index) => (
                <motion.a
                  key={href}
                  className="nav__mobile-link"
                  href={href}
                  onClick={closeMobile}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.09 + index * 0.055, ease: EASE_MODAL }}
                >
                  {label}
                </motion.a>
              ))}
              <ContactLink className="nav__mobile-cta" onClick={closeMobile} label={contactLabel} href={contactHref} />
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
