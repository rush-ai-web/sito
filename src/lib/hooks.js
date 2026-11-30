import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';
import { useMediaQuery, useReducedMotion } from './preferences';
import { warmupScroll } from './warmup';
import { EASE_MODAL } from './motion';
import { watchMobileKeyboard } from './mobileKeyboard';
import { onPrerenderReleased, releasePrerender } from './boot';
import { watchSceneEntrances } from './sceneMotion';

/* The page is immediately usable. Let the browser prioritize visible assets
   instead of eagerly decoding logos and images belonging to other sections. */
export function useAppReady() {
  useEffect(warmupScroll, []);
  useEffect(watchMobileKeyboard, []);
  useEffect(releasePrerender, []);
  return true;
}

/* ---------- Viewport: mobile vs desktop ---------- */
export function useIsMobile(query = '(max-width: 760px)') {
  return useMediaQuery(query);
}

/* Native wheel/touch scrolling; smooth scrolling only for navigation links. */
export function useSmoothScroll(enabled = true) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!enabled) return undefined;
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest('a[href^="#"]');
      if (!a || a.hasAttribute('download') || (a.target && a.target !== '_self')) return;
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.getElementById(decodeURIComponent(id.slice(1)));
      if (!target) return;
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 96, behavior: reduce ? 'instant' : 'smooth' });
      if (history.replaceState) history.replaceState(null, '', id);
    };
    document.addEventListener('click', onClick);

    return () => {
      document.removeEventListener('click', onClick);
    };
  }, [enabled, reduce]);
}

/* Demo loops run near the viewport, never in a background tab. */
export function useAnimationActivity({ pauseDuringEntrance = false } = {}) {
  const ref = useRef(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    let nearby = false;
    let released = false;
    let idle = true;
    const update = () => setActive(nearby && released && idle && !document.hidden);
    const stopScene = pauseDuringEntrance ? watchSceneEntrances(node, value => {
      idle = value;
      update();
    }) : undefined;
    const observer = new IntersectionObserver(([entry]) => {
      nearby = entry.isIntersecting;
      update();
    }, { rootMargin: '120px 0px' });
    observer.observe(node);
    const stopWaiting = onPrerenderReleased(() => {
      released = true;
      update();
    });
    document.addEventListener('visibilitychange', update);
    return () => {
      stopWaiting();
      stopScene?.();
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, [pauseDuringEntrance]);
  return [ref, active];
}

// CSS/SMIL-only scenes need no React state at all for their entrance gate.
export function useSceneEntrancePause() {
  const ref = useRef(null);
  useEffect(() => {
    if (ref.current) return watchSceneEntrances(ref.current);
  }, []);
  return ref;
}

/* ---------- Tema: light di default, dark alla pari ---------- */
export function useTheme() {
  /* tema del sistema (impostazione del dispositivo/browser) */
  const systemTheme = () =>
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';

  /* Lo script inline nel <head> ha già scritto data-theme prima del primo
     paint. React parte da 'light' come l'HTML prerenderizzato (idratazione
     coerente) e poi legge quel valore, senza riscrivere l'attributo: ogni
     scrittura su <html> ricalcola lo stile dell'intera pagina. */
  const [theme, setTheme] = useState('light');

  const applyTheme = (next) => {
    const root = document.documentElement;
    if (root.getAttribute('data-theme') !== next) root.setAttribute('data-theme', next);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'dark' ? '#17171A' : '#FAFAF9');
    setTheme(next);
  };

  const isomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
  isomorphicLayoutEffect(() => {
    const current = document.documentElement.getAttribute('data-theme');
    if (current === 'light' || current === 'dark') {
      setTheme(current);
      return;
    }
    let saved = null;
    try { saved = window.localStorage.getItem('rush-theme'); } catch { /* storage bloccato */ }
    applyTheme(saved === 'light' || saved === 'dark' ? saved : systemTheme());
  }, []);

  /* finché l'utente NON ha scelto a mano, il sito segue in tempo reale le
     impostazioni del dispositivo (chiaro/scuro) */
  useEffect(() => {
    let saved = null;
    try { saved = localStorage.getItem('rush-theme'); } catch { /* storage bloccato */ }
    if (saved === 'light' || saved === 'dark') return undefined;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => applyTheme(mq.matches ? 'dark' : 'light');
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    /* scelta manuale: da ora in poi vince sulle impostazioni del sistema */
    try { localStorage.setItem('rush-theme', next); } catch { /* storage bloccato */ }
    applyTheme(next);
  };

  return [theme, toggle];
}

/* ---------- Numeri in formato italiano ----------
   Scritto a mano invece di Intl: le versioni di ICU di Node (prerender) e
   dei browser non concordano sulle migliaia a 4 cifre ("1240" / "1.240"),
   e un testo diverso fa fallire l'idratazione dell'intera pagina. */
export const fmt = (n, dec = 0) => {
  const [int, frac] = Math.abs(n).toFixed(dec).split('.');
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${n < 0 && Number(n.toFixed(dec)) !== 0 ? '-' : ''}${grouped}${frac ? `,${frac}` : ''}`;
};

/* ---------- Conteggio animato - signature move ----------
   Parte quando il numero entra in viewport, si ferma sul valore
   finale. Con prefers-reduced-motion mostra subito il valore. */
export function useCountUp(target, { dec = 0, duration = 1.5 } = {}) {
  const ref = useRef(null);
  const numberRef = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.35 });
  const reduce = useReducedMotion();
  // Keep the server's final value for hydration and accessibility fallback.
  // Only the dedicated number span changes while counting, not the whole
  // KPI/Entrance subtree. Rounded duplicate frames need no DOM write.
  const text = fmt(target, dec);

  (typeof window === 'undefined' ? useEffect : useLayoutEffect)(() => {
    if (numberRef.current) numberRef.current.textContent = reduce ? text : fmt(0, dec);
  }, [target, dec, reduce]);

  useEffect(() => {
    const node = numberRef.current;
    if (!node || !seen || reduce) return;
    let previous = node.textContent;
    const controls = animate(0, target, {
      duration,
      ease: EASE_MODAL,
      onUpdate: (v) => {
        const next = fmt(v, dec);
        if (next !== previous) { node.textContent = next; previous = next; }
      },
    });
    return () => controls.stop();
  }, [seen, target, dec, duration, reduce]);

  return [ref, text, numberRef];
}

/* ---------- Tono della fascia sotto la navbar ----------
   La pillola è sempre l'inverso della fascia che sta attraversando:
   scura sulle sezioni chiare, chiara su quelle scure. */
export function useNavTone() {
  const [tone, setTone] = useState('light');

  useEffect(() => {
    const probe = () => {
      const y = 46; // centro verticale della pillola
      const bands = document.querySelectorAll('[data-tone]');
      let current = 'light';
      bands.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= y && r.bottom > y) current = el.getAttribute('data-tone');
      });
      setTone(current);
    };
    probe();
    window.addEventListener('scroll', probe, { passive: true });
    window.addEventListener('resize', probe);
    return () => {
      window.removeEventListener('scroll', probe);
      window.removeEventListener('resize', probe);
    };
  }, []);

  return tone;
}

/* ---------- ⌘K ---------- */
export function useHotkey(handler) {
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        handler(true);
      }
      if (e.key === 'Escape') handler(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handler]);
}

/* ---------- Flusso documenti in diretta ----------
   Un ciclo continuo: ogni pochi secondi entra una riga nuova in
   cima e l'ultima esce. Serve a far vedere, senza dirlo, che il
   sistema registra da solo mentre guardi. */
const FORNITORI = [
  { chi: 'Distillerie Rossi', tipo: 'SDI', importo: '892' },
  { chi: 'Caseificio Marche', tipo: 'SDI', importo: '340' },
  { chi: 'Frutta & Co', tipo: 'FOTO', importo: '127' },
  { chi: 'Forno Adriatico', tipo: 'SDI', importo: '215' },
  { chi: 'Cantina Verdi', tipo: 'SDI', importo: '564' },
  { chi: 'Ittica Adriatica', tipo: 'FOTO', importo: '298' },
];

export function useLiveFeed(size = 3, ms = 2600) {
  const reduce = useReducedMotion();
  const [start, setStart] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setStart((i) => (i + 1) % FORNITORI.length), ms);
    return () => clearInterval(id);
  }, [reduce, ms]);

  return Array.from({ length: size }, (_, k) => {
    const f = FORNITORI[(start + k) % FORNITORI.length];
    return { ...f, id: `${f.chi}-${Math.floor((start + k) / FORNITORI.length)}` };
  });
}
