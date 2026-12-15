/* Script inline da mettere in fondo al <body> di ogni pagina costruita.

   Perche' inline e perche' li': disegna il viaggio della copertina
   dall'anteprima cliccata al suo posto nell'articolo, e deve averlo
   scritto PRIMA che il browser disegni la pagina per la prima volta. Uno
   script classico dentro l'HTML viene eseguito mentre la pagina si legge,
   quindi e' sempre in tempo; il JS del sito (type="module") no, perche'
   il browser puo' disegnare senza aspettarlo. In fondo al body perche'
   serve misurare la copertina, che a quel punto c'e' gia'.

   Niente evento pagereveal: non tutti i browser ce l'hanno (Safari lo ha
   aggiunto tardi) e dove manca la copertina volerebbe in linea retta.
   Qui si riscrivono direttamente i fotogrammi dell'animazione, che e' una
   cosa che tutti i browser con le View Transition sanno leggere.

   Il viaggio ha tre tempi:
     1. dall'anteprima al centro dello schermo, ingrandendosi;
     2. una pausa breve al centro, perche' si veda;
     3. dal centro al suo posto nella pagina.
   L'ultimo fotogramma non e' scritto apposta: senza valori il browser usa
   quelli veri della copertina, quindi l'atterraggio e' esatto al pixel
   qualunque cosa abbia calcolato questo script.

   Da dove parte lo ha scritto in sessionStorage la pagina precedente
   (src/lib/cover-transition.js). */
const SOURCE = `(function () {
  var KEY = 'rush-cover-from';
  var from = null;
  try {
    var raw = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    from = raw ? JSON.parse(raw) : null;
  } catch (e) {}
  if (!from || !from.w || !from.h) return;
  if (!document.startViewTransition) return;
  try {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  } catch (e) {}

  var cover = document.querySelector('[data-cover-vt]');
  if (!cover) return;
  var to = cover.getBoundingClientRect();
  if (!to.width || !to.height) return;

  var vw = document.documentElement.clientWidth;
  var vh = document.documentElement.clientHeight;

  var ratio = to.width / to.height;
  var cw = Math.min(vw * 0.9, Math.max(to.width, from.w) * 1.25);
  var ch = cw / ratio;
  if (ch > vh * 0.8) {
    ch = vh * 0.8;
    cw = ch * ratio;
  }
  cw = Math.round(cw);
  ch = Math.round(ch);
  var cx = Math.round((vw - cw) / 2);
  var cy = Math.round((vh - ch) / 2);

  var box = function (x, y, w, h, ease) {
    return 'transform:translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px);width:' + Math.round(w) + 'px;height:' + Math.round(h) + 'px;animation-timing-function:' + ease;
  };
  var style = document.createElement('style');
  style.setAttribute('data-rush-cover-fly', '');
  style.textContent =
    '@keyframes rush-cover-fly{' +
      '0%{' + box(from.x, from.y, from.w, from.h, 'cubic-bezier(.2,.8,.2,1)') + '}' +
      '44%{' + box(cx, cy, cw, ch, 'linear') + '}' +
      '56%{' + box(cx, cy, cw, ch, 'cubic-bezier(.6,0,.3,1)') + '}' +
    '}' +
    '::view-transition-group(blog-cover){animation:rush-cover-fly 720ms both;z-index:2}' +
    '::view-transition-image-pair(blog-cover){animation:none}';
  document.head.appendChild(style);
  window.__rushCoverFly = performance.now();
})();`;

export const COVER_DETOUR_TAG = `<script data-rush-cover-fly>${SOURCE}</script>`;
