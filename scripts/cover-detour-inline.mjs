/* Script inline da mettere in fondo al <body> di ogni pagina costruita.
   Disegna il viaggio della copertina dall'anteprima cliccata al suo posto
   nell'articolo: anteprima -> centro dello schermo ingrandito -> pausa
   breve -> posto nell'articolo.

   Perche' inline e perche' li': deve essere scritto PRIMA che il browser
   disegni la pagina per la prima volta. Uno script classico dentro l'HTML
   viene eseguito mentre la pagina si legge, quindi e' sempre in tempo; il
   JS del sito (type="module") no, perche' il browser puo' disegnare senza
   aspettarlo. In fondo al body perche' serve misurare la copertina, che a
   quel punto c'e' gia'.

   Perche' si anima SOLO transform. Lasciato a se', il browser fa viaggiare
   la copertina cambiandole larghezza e altezza a ogni fotogramma: e' un
   ricalcolo di impaginazione e un ridisegno ogni volta, sul thread
   principale, e su un computer occupato salta meta' dei fotogrammi.
   Spostare e ingrandire con transform invece lo fa la scheda grafica, che
   lavora per conto suo: resta fluido anche mentre il processore e' preso.

   Il problema di animare solo transform e' che l'anteprima e la copertina
   hanno proporzioni diverse (16/9 contro quasi 2:1), e un ingrandimento
   diverso in larghezza e altezza schiaccerebbe la foto. Si risolve con due
   scale che si annullano: il riquadro esterno prende quella schiacciata,
   la foto dentro prende l'opposto. Risultato: riquadro della forma giusta,
   foto mai deformata, e intanto si vede una fetta piu' stretta o piu'
   larga dell'immagine, che e' esattamente quello che fa il ritaglio.

   L'ultimo fotogramma non e' scritto apposta: senza valori il browser usa
   quelli veri della copertina, quindi l'atterraggio e' esatto al pixel.

   Sui dispositivi dichiaratamente deboli (pochi core o poca memoria) il
   viaggio dura meno: stessa strada, meno tempo in cui un'eventuale
   incertezza si puo' notare. */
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
  var cx = (vw - cw) / 2;
  var cy = (vh - ch) / 2;

  var n = function (v) { return Math.round(v * 1000) / 1000; };
  var outer = function (x, y, w, h, ease) {
    return 'transform:translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px) scale(' +
      n(w / to.width) + ',' + n(h / to.height) + ');animation-timing-function:' + ease;
  };
  var inner = function (w, h, ease) {
    var sx = w / to.width, sy = h / to.height;
    return 'transform:scale(' + n(Math.max(1, sy / sx)) + ',' + n(Math.max(1, sx / sy)) +
      ');animation-timing-function:' + ease;
  };

  var slow = false;
  try {
    slow = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
  } catch (e) {}
  var ms = slow ? 520 : 720;

  var OUT = 'cubic-bezier(.2,.8,.2,1)';
  var IN = 'cubic-bezier(.6,0,.3,1)';
  var style = document.createElement('style');
  style.setAttribute('data-rush-cover-fly', '');
  style.textContent =
    '@keyframes rush-cover-fly{' +
      '0%{' + outer(from.x, from.y, from.w, from.h, OUT) + '}' +
      '44%{' + outer(cx, cy, cw, ch, 'linear') + '}' +
      '56%{' + outer(cx, cy, cw, ch, IN) + '}' +
    '}' +
    '@keyframes rush-cover-keep{' +
      '0%{' + inner(from.w, from.h, OUT) + '}' +
      '44%{' + inner(cw, ch, 'linear') + '}' +
      '56%{' + inner(cw, ch, IN) + '}' +
    '}' +
    '::view-transition-group(blog-cover){' +
      'animation:rush-cover-fly ' + ms + 'ms both;transform-origin:0 0;' +
      'overflow:clip;border-radius:var(--r-card);z-index:2}' +
    '::view-transition-image-pair(blog-cover){' +
      'animation:rush-cover-keep ' + ms + 'ms both;border-radius:0;overflow:visible}';
  document.head.appendChild(style);
  window.__rushCoverFly = performance.now();
  window.__rushCoverFlyMs = ms;
})();`;

export const COVER_DETOUR_TAG = `<script data-rush-cover-fly>${SOURCE}</script>`;
