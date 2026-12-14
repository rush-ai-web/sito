/* Transizione della copertina tra la card di un articolo e l'articolo.
   È la stessa immagine nei due posti, quindi invece di uno stacco secco
   la si lascia scorrere al suo posto nella testata.

   Il lavoro lo fanno le View Transition cross-document (vedi la regola
   @view-transition in global.css): qui serve solo marcare QUALE immagine
   deve continuare nella pagina dopo, perché il nome della transizione
   dev'essere unico in tutta la pagina e di copertine, tra card e testata,
   ce n'è più d'una. Dove le View Transition non ci sono (oggi Firefox)
   non si aggancia niente e la navigazione resta quella di sempre. */
const ATTR = 'data-cover-vt';

export function setupCoverTransition() {
  if (!document.startViewTransition) return;

  document.addEventListener(
    'click',
    (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const link = event.target.closest?.('a[href^="/blog/"]');
      const cover = link?.querySelector('img');
      if (!cover) return;

      for (const marked of document.querySelectorAll(`[${ATTR}]`)) {
        marked.removeAttribute(ATTR);
      }
      cover.setAttribute(ATTR, '');
    },
    true
  );
}
