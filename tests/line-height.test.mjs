import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

// Selettori di titoli/intestazioni: usano un'interlinea più stretta (1.2) per
// un aspetto più compatto. Tutto il resto del testo (corpo, didascalie,
// elenchi, intro) resta a 1.5. Confrontare dopo aver normalizzato gli spazi,
// perché nel file i selettori multi-riga (es. "h1,\nh2,\nh3,\nh4") vanno a capo.
const TITLE_SELECTORS = new Set(
  [
    'h1, h2, h3, h4',
    '.t-hero',
    '.t-sec',
    '.t-card',
    '.card-deco__t',
    '.blog-article__title',
    '.article-concept figcaption',
    '.blog-article__body .article-cta h3',
    '.blog-marquee__title',
    '.blog-index__item-title',
    '.hero__title',
    'body.risto-orange-page .hero__title',
    '.dash__greet-title',
    '.sol-card__t',
    '.tl-item__t',
    '.faq-item__q',
    '.prezzi2__step-t',
    '.wiz__q',
    '.rh-fx-tile__t',
    '.rh-fx-modal__head strong',
    '.onb__t',
    '.lg-main h1',
    'h1',
    '.T',
  ].map(normalizeSelector)
);

function normalizeSelector(selector) {
  return selector.replace(/\s+/g, ' ').trim();
}

function selectorBeforeBrace(source, braceIndex) {
  const prevClose = source.lastIndexOf('}', braceIndex - 1);
  const start = prevClose === -1 ? 0 : prevClose + 1;
  return normalizeSelector(
    source.slice(start, braceIndex).replace(/\/\*[\s\S]*?\*\//g, '')
  );
}

test('site typography uses a tighter line height only on title/heading selectors', async () => {
  const files = [
    'src/styles/global.css',
    'src/styles/effects.css',
    'public/legal.css',
    'public/404.html',
    'public/video-ristorazione.html',
    'public/cookie-consent.js',
  ];

  for (const file of files) {
    const source = await readFile(new URL(`../${file}`, import.meta.url), 'utf8');
    for (const match of source.matchAll(/line-height\s*:\s*([^;}]+)/g)) {
      const value = match[1].trim();
      const braceIndex = source.lastIndexOf('{', match.index);
      const selector = braceIndex === -1 ? '' : selectorBeforeBrace(source, braceIndex);
      const isTitle = TITLE_SELECTORS.has(selector);
      const expected = isTitle ? '1.2' : '1.5';
      assert.equal(value, expected, `${file}: "${selector}" → ${match[0]}`);
    }
  }
});
