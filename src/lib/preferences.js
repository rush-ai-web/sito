import { startTransition, useEffect, useState, useSyncExternalStore } from 'react';
import { isHydrating } from './boot';

const stores = new Map();
const serverSnapshot = () => false;

function getStore(query) {
  let store = stores.get(query);
  if (!store) {
    let media;
    const listeners = new Set();
    const getMedia = () => media ||= window.matchMedia(query);
    const notify = () => listeners.forEach(listener => listener());
    store = {
      getSnapshot: () => getMedia().matches,
      subscribe(listener) {
        const mq = getMedia();
        if (!listeners.size) {
          if (mq.addEventListener) mq.addEventListener('change', notify);
          else mq.addListener(notify);
        }
        listeners.add(listener);
        return () => {
          listeners.delete(listener);
          if (!listeners.size) {
            if (mq.removeEventListener) mq.removeEventListener('change', notify);
            else mq.removeListener(notify);
          }
        };
      },
    };
    stores.set(query, store);
  }
  return store;
}

export function useMediaQuery(query) {
  const store = getStore(query);
  // Hydration starts with the server value, then follows the real preference.
  // Otherwise conditional SVG/letter markup differs and React rebuilds it all.
  return useSyncExternalStore(store.subscribe, store.getSnapshot, serverSnapshot);
}

/* Come useMediaQuery, ma il passaggio dal valore del prerender (false) a
   quello reale avviene in una transition: React lo rende a blocchi brevi
   cedendo il thread, invece di ri-renderizzare in un unico task sincrono
   tutte le varianti mobile e ogni Item della pagina subito dopo
   l'idratazione. I componenti montati dopo l'idratazione partono già dal
   valore reale, senza passare dalla variante sbagliata. */
export function useDeferredMediaQuery(query) {
  const store = getStore(query);
  const [matches, setMatches] = useState(() =>
    typeof window === 'undefined' || isHydrating() ? false : store.getSnapshot());
  useEffect(() => {
    const sync = () => {
      const next = store.getSnapshot();
      startTransition(() => setMatches(next));
    };
    sync();
    return store.subscribe(sync);
  }, [store]);
  return matches;
}

export const useReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)');
