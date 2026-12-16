import { useEffect } from 'react';

/* ------------------------------------------------------------
   Puntini che scorrono lungo un tracciato SVG, senza SMIL.

   Perché esiste questo file: dentro un SVG i puntini si muovevano
   con <animateMotion> (SMIL). SMIL è l'unica animazione che il
   browser non riesce a delegare alla scheda grafica: a ogni
   fotogramma ricalcola il layout dell'INTERO SVG, anche quando
   l'SVG è fuori dallo schermo. Misurato: sulle due sezioni
   interessate costava 1239ms di CPU ogni due secondi, 717ms una
   volta riscritto così.

   Come funziona adesso: ogni puntino è un elemento HTML dentro un
   involucro grande quanto la scena. L'involucro si sposta con
   translate3d in percentuale, e le percentuali si misurano sulla
   sua stessa dimensione, cioè sulla scena: siccome la scena ha la
   stessa proporzione del viewBox, le percentuali combaciano con le
   coordinate SVG a qualsiasi larghezza. Niente layout, solo
   composizione.

   I fotogrammi non sono scritti a mano: li campiona questa funzione
   leggendo il <path> vero con getPointAtLength. Così il percorso
   resta scritto in un posto solo e i puntini non possono sfasarsi
   dalle linee.
   ------------------------------------------------------------ */

export const PASSI_PUNTINO = 40;

/**
 * @param ref      riferimento al contenitore degli involucri (.<qualcosa>__dots)
 * @param puntini  [{ path: id del <path>, x0, y0 }] - x0/y0 = partenza, in unità viewBox
 * @param opzioni  { w, h: dimensioni del viewBox; prefisso: nome dei keyframes; attiva }
 */
export function usePuntiniSuTracciato(ref, puntini, { w, h, prefisso, attiva = true }) {
  useEffect(() => {
    if (!attiva) return undefined;
    const root = ref.current;
    if (!root) return undefined;

    const involucri = root.querySelectorAll('[data-dot-wrap]');
    const regole = [];

    puntini.forEach((p, i) => {
      const path = document.getElementById(p.path);
      const wrap = involucri[i];
      if (!path || !wrap || typeof path.getTotalLength !== 'function') return;

      const len = path.getTotalLength();
      if (!len) return;

      const fotogrammi = [];
      for (let s = 0; s <= PASSI_PUNTINO; s += 1) {
        const pt = path.getPointAtLength((len * s) / PASSI_PUNTINO);
        const dx = ((pt.x - p.x0) / w) * 100;
        const dy = ((pt.y - p.y0) / h) * 100;
        const t = ((s / PASSI_PUNTINO) * 100).toFixed(2);
        fotogrammi.push(
          `${t}%{opacity:1;transform:translate3d(${dx.toFixed(3)}%,${dy.toFixed(3)}%,0)}`,
        );
      }

      const nome = `${prefisso}${i}`;
      regole.push(`@keyframes ${nome}{${fotogrammi.join('')}}`);
      wrap.style.animationName = nome;
    });

    if (!regole.length) return undefined;

    const tag = document.createElement('style');
    tag.setAttribute('data-path-dots', prefisso);
    tag.textContent = regole.join('');
    document.head.appendChild(tag);
    return () => tag.remove();
  }, [ref, puntini, w, h, prefisso, attiva]);
}
