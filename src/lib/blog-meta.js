import { sectorBySlug } from './sectors.js';

/* Titoli delle pagine elenco del blog (indice e categorie). Stanno qui perché
   li usano due parti che devono restare allineate: la build, che li scrive nel
   <title> prerenderizzato, e il filtro lato client dell'indice, che cambia
   categoria senza ricaricare e deve aggiornare il titolo della scheda. */
export const BLOG_INDEX_TITLE = 'Blog Rush AI | Centralizzazione dati e AI per le PMI';

export function blogListTitle(sector) {
  return sector ? `${sectorBySlug(sector).label} | Blog Rush AI` : BLOG_INDEX_TITLE;
}
