/* Lato pagina di partenza della transizione della copertina.

   Quando si clicca l'anteprima di un articolo, qui si fanno due cose:
   1. si marca QUALE immagine deve continuare nella pagina dopo, perché il
      nome della transizione dev'essere unico nella pagina e di copertine,
      tra card e testata, ce n'è più d'una;
   2. si scrive in sessionStorage dov'era e quanto era grande, perché la
      pagina di arrivo possa disegnare il viaggio (anteprima -> centro
      dello schermo ingrandita -> posto nell'articolo).

   Il viaggio vero lo scrive scripts/cover-detour-inline.mjs, inserito
   nell'HTML in fase di build: deve essere già pronto prima che il browser
   disegni la pagina di arrivo, e questo file (che è dentro il bundle)
   arriverebbe troppo tardi. In sviluppo quello script non c'è, quindi si
   vede il ripiego scritto in CSS: percorso dritto, ingrandimento piccolo.

   In più si chiede al browser di scaricare l'articolo in anticipo, così
   al clic non c'è l'attesa di rete a schermo fermo.

   Dove le View Transition non ci sono (oggi Firefox) non si aggancia
   niente e la navigazione resta quella di sempre. */
const ATTR = 'data-cover-vt';
const FROM_KEY = 'rush-cover-from';

function rememberOrigin(cover) {
  try {
    const r = cover.getBoundingClientRect();
    sessionStorage.setItem(
      FROM_KEY,
      JSON.stringify({ x: r.left, y: r.top, w: r.width, h: r.height })
    );
  } catch {
    /* finestra anonima o storage pieno: si perde solo il giro dal centro,
       la copertina viaggia lo stesso */
  }
}

/* Scarica l'articolo quando il mouse passa sul link (da telefono: appena
   il dito tocca). Al clic la pagina c'è già e la transizione parte
   subito, invece di aspettare la rete a schermo fermo. */
function prefetchArticles() {
  if (!HTMLScriptElement.supports?.('speculationrules')) return;
  const rules = document.createElement('script');
  rules.type = 'speculationrules';
  rules.textContent = JSON.stringify({
    prefetch: [{ where: { href_matches: '/blog/*' }, eagerness: 'moderate' }],
  });
  document.head.append(rules);
}

export function setupCoverTransition() {
  if (!document.startViewTransition) return;

  prefetchArticles();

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
      rememberOrigin(cover);
    },
    true
  );
}
