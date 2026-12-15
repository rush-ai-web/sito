/* Script inline da mettere nel <head> di ogni pagina costruita.

   Perche' qui e non dentro il bundle: l'evento `pagereveal` scatta appena
   la pagina di arrivo e' pronta a disegnare, cioe' quasi sempre PRIMA che
   il browser abbia finito di scaricare ed eseguire il JS. Un ascoltatore
   registrato dal bundle arriva tardi, la View Transition parte senza di
   lui e la copertina vola in linea retta. Con il prefetch degli articoli
   la pagina arriva ancora prima, quindi il problema peggiora.

   Fa una cosa sola: dare alla copertina una deviazione dal centro dello
   schermo mentre viaggia dalla card alla testata. Da dove parte lo ha
   scritto in sessionStorage la pagina precedente (src/lib/cover-transition.js,
   che tiene la stessa logica come rete di sicurezza in sviluppo, dove
   questo script non c'e'). */
const SOURCE = `(function () {
  if (!('onpagereveal' in window)) return;
  var KEY = 'rush-cover-from';
  addEventListener('pagereveal', function (event) {
    if (!event.viewTransition) return;
    var from = null;
    try {
      var raw = sessionStorage.getItem(KEY);
      sessionStorage.removeItem(KEY);
      from = raw ? JSON.parse(raw) : null;
    } catch (e) {}
    if (!from || !from.w || !from.h) return;
    event.viewTransition.ready.then(function () {
      var cover = document.querySelector('[data-cover-vt]');
      if (!cover) return;
      var to = cover.getBoundingClientRect();
      if (!to.width || !to.height) return;
      var vw = window.innerWidth, vh = window.innerHeight;
      var midW = (from.w + to.width) / 2, midH = (from.h + to.height) / 2;
      var zoom = Math.min(1.5, (vw * 0.86) / midW, (vh * 0.74) / midH);
      if (zoom <= 1.02) return;
      var dx = Math.round(vw / 2 - (from.x + from.w / 2 + to.left + to.width / 2) / 2);
      var dy = Math.round(vh / 2 - (from.y + from.h / 2 + to.top + to.height / 2) / 2);
      try {
        document.documentElement.animate([
          { transform: 'translate(0px, 0px) scale(1)' },
          { transform: 'translate(' + dx + 'px, ' + dy + 'px) scale(' + zoom.toFixed(3) + ')', offset: 0.5 },
          { transform: 'translate(0px, 0px) scale(1)' }
        ], {
          duration: 560,
          easing: 'linear',
          pseudoElement: '::view-transition-image-pair(blog-cover)'
        });
      } catch (e) {}
    }, function () {});
  });
})();`;

export const COVER_DETOUR_TAG = `<script data-rush-cover-detour>${SOURCE}</script>`;
