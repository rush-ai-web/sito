/* Transizione della copertina tra la card di un articolo e l'articolo.
   È la stessa immagine nei due posti, quindi invece di uno stacco secco
   la si lascia viaggiare al suo posto nella testata.

   Il grosso lo fanno le View Transition cross-document (vedi la regola
   @view-transition in global.css). Qui ci sono tre cose:

   1. marcare QUALE immagine deve continuare nella pagina dopo, perché il
      nome della transizione dev'essere unico in tutta la pagina e di
      copertine, tra card e testata, ce n'è più d'una;
   2. ricordare da dove parte, per far passare la foto dal centro dello
      schermo invece che in linea retta;
   3. chiedere al browser di scaricare in anticipo l'articolo quando il
      mouse si avvicina al link, così al clic non c'è l'attesa che fa
      sembrare la transizione lenta.

   Dove le View Transition non ci sono (oggi Firefox) non si aggancia
   niente e la navigazione resta quella di sempre. */
const ATTR = 'data-cover-vt';
const FROM_KEY = 'rush-cover-from';

/* Deve coincidere con la durata dell'animazione del gruppo in global.css. */
const DURATION = 560;

/* Quanto può occupare la foto quando è al centro: mai tutto lo schermo,
   così non tocca i bordi e non viene tagliata. */
const MAX_WIDTH = 0.86;
const MAX_HEIGHT = 0.74;
const MAX_ZOOM = 1.5;

function rememberOrigin(cover) {
  try {
    const r = cover.getBoundingClientRect();
    sessionStorage.setItem(
      FROM_KEY,
      JSON.stringify({ x: r.left, y: r.top, w: r.width, h: r.height })
    );
  } catch {
    /* finestra anonima o storage pieno: si perde solo il passaggio
       dal centro, la transizione resta quella di base */
  }
}

function takeOrigin() {
  try {
    const raw = sessionStorage.getItem(FROM_KEY);
    sessionStorage.removeItem(FROM_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/* La View Transition porta la copertina dalla card alla testata in linea
   retta. Qui si aggiunge una deviazione: a metà strada la foto si trova
   al centro dello schermo e ingrandita, poi torna esattamente dove deve
   stare. Si anima solo transform, quindi il lavoro resta sulla scheda
   grafica e non fa scattare la pagina mentre si carica. */
function detourThroughCentre(from) {
  const cover = document.querySelector(`[${ATTR}]`);
  if (!cover) return;

  const to = cover.getBoundingClientRect();
  if (!to.width || !to.height || !from.w || !from.h) return;

  const vw = window.innerWidth;
  const vh = window.innerHeight;

  /* dov'è e quanto è grande la copertina a metà viaggio */
  const midW = (from.w + to.width) / 2;
  const midH = (from.h + to.height) / 2;
  const midX = (from.x + from.w / 2 + (to.left + to.width / 2)) / 2;
  const midY = (from.y + from.h / 2 + (to.top + to.height / 2)) / 2;

  const zoom = Math.min(MAX_ZOOM, (vw * MAX_WIDTH) / midW, (vh * MAX_HEIGHT) / midH);
  /* da telefono la copertina è già larga quanto la pagina: ingrandirla
     la taglierebbe ai lati, quindi si lascia stare */
  if (zoom <= 1.02) return;

  const dx = Math.round(vw / 2 - midX);
  const dy = Math.round(vh / 2 - midY);

  try {
    document.documentElement.animate(
      [
        { transform: 'translate(0px, 0px) scale(1)' },
        { transform: `translate(${dx}px, ${dy}px) scale(${zoom.toFixed(3)})`, offset: 0.5 },
        { transform: 'translate(0px, 0px) scale(1)' },
      ],
      {
        duration: DURATION,
        easing: 'linear',
        pseudoElement: '::view-transition-image-pair(blog-cover)',
      }
    );
  } catch {
    /* browser che non sa animare gli pseudo-elementi: resta il piccolo
       ingrandimento scritto in CSS */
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

  window.addEventListener('pagereveal', (event) => {
    if (!event.viewTransition) return;
    const from = takeOrigin();
    if (!from) return;
    event.viewTransition.ready.then(
      () => detourThroughCentre(from),
      () => {}
    );
  });
}
