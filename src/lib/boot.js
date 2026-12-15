import { startTransition } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { MotionGlobalConfig } from 'framer-motion';
import { setupCoverTransition } from './cover-transition';

/* La build prerenderizza la pagina dentro #root. Idratarla riusa quel DOM
   invece di distruggerlo e ricostruirlo: niente ricalcolo di stile e layout
   su tutta la pagina proprio mentre il JS arriva al primo accesso.

   Se il visitatore ha già visto l'HTML statico (primo paint avvenuto prima
   del JS, tipico senza cache) le animazioni d'entrata già a schermo non
   ripartono da zero: si chiudono subito sul loro stato finale. Con la cache
   il JS arriva prima del paint e l'entrata si vede come sempre.

   L'idratazione parte in una transition: React la spezza in blocchi brevi
   e cede il thread al browser tra l'uno e l'altro, invece di occuparlo per
   centinaia di millisecondi mentre la pagina è già visibile. */
let released = true;
const releaseListeners = new Set();

/* Mentre la copertina vola dall'anteprima al suo posto nell'articolo, il
   thread principale deve restare libero: l'animazione cambia posizione e
   dimensione della foto a ogni fotogramma, e se React sta idratando la
   pagina nello stesso istante si vedono gli scatti. L'idratazione aspetta
   la fine del volo, o il primo tocco se il visitatore non vuole aspettare.
   Il momento di partenza e la durata li segna lo script inline che disegna
   il volo (scripts/cover-detour-inline.mjs); se non c'è, non si aspetta
   niente. La durata non è fissa: sui dispositivi deboli il volo è più
   corto, e l'attesa si accorcia con lui. */
const COVER_FLY_FALLBACK_MS = 760;

function afterCoverFly() {
  const started = window.__rushCoverFly;
  if (typeof started !== 'number') return null;
  const total = window.__rushCoverFlyMs || COVER_FLY_FALLBACK_MS;
  const left = total + 40 - (performance.now() - started);
  if (left <= 0) return null;

  return new Promise((resolve) => {
    let timer;
    const done = () => {
      clearTimeout(timer);
      window.removeEventListener('pointerdown', done, true);
      window.removeEventListener('keydown', done, true);
      resolve();
    };
    timer = setTimeout(done, left);
    window.addEventListener('pointerdown', done, true);
    window.addEventListener('keydown', done, true);
  });
}

export function mount(element) {
  setupCoverTransition();
  const root = document.getElementById('root');
  if (!root.hasAttribute('data-prerender')) {
    createRoot(root).render(element);
    return;
  }

  released = false;

  const hydrate = () => {
    const painted = performance.getEntriesByName('first-contentful-paint').length > 0;
    if (painted) MotionGlobalConfig.skipAnimations = true;
    startTransition(() => {
      hydrateRoot(root, element);
    });
  };

  const flying = afterCoverFly();
  if (flying) flying.then(hydrate);
  else hydrate();
}

/* Chiamato dopo il commit dell'idratazione: aspetta che Motion abbia scritto
   gli stati iniziali, poi toglie la rete di sicurezza del prerender. */
export function releasePrerender() {
  let second;
  const first = requestAnimationFrame(() => {
    second = requestAnimationFrame(() => {
      MotionGlobalConfig.skipAnimations = false;
      document.getElementById('root')?.removeAttribute('data-prerender');
      released = true;
      releaseListeners.forEach((listener) => listener());
      releaseListeners.clear();
    });
  });
  return () => {
    cancelAnimationFrame(first);
    cancelAnimationFrame(second);
  };
}

export const isHydrating = () => !released;

/* I loop decorativi partono solo a idratazione conclusa: avviati mentre le
   entrate vengono saltate, Motion li chiuderebbe subito e resterebbero fermi. */
export function onPrerenderReleased(listener) {
  if (released) {
    listener();
    return () => {};
  }
  releaseListeners.add(listener);
  return () => releaseListeners.delete(listener);
}
