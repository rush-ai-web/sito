import { SECTORS } from '../src/lib/sectors.js';

export const MAX_ARTICLE_TITLE_LENGTH = 57;

export function validateFinalArticleCta(source, label = 'articolo') {
  if (!/<!--\s*rush:cta:\d+\s*-->\s*$/.test(source)) {
    throw new Error(`${label}: una CTA deve essere l'ultimo blocco del corpo dell'articolo`);
  }
}

export function validateArticleMetadata(data, label = 'articolo') {
  if (typeof data.title !== 'string' || !data.title.trim()
    || [...data.title].length > MAX_ARTICLE_TITLE_LENGTH) {
    throw new Error(`${label}: titolo obbligatorio, massimo ${MAX_ARTICLE_TITLE_LENGTH} caratteri, spazi inclusi`);
  }
  if (!SECTORS.some(category => category.slug === data.sector)) {
    throw new Error(`${label}: scegliere una categoria pertinente e valida; vietata la categoria "generale"`);
  }
}

export function validateArticleCopy(source, label = 'articolo') {
  if (/[\u2013\u2014]/u.test(source)) {
    throw new Error(`${label}: vietato il trattino lungo (U+2013/U+2014); usare punto, virgola o due punti`);
  }
}

// "Servono 4 cose" deve essere seguito da un elenco numerato di 4 voci: in una
// frase di seguito il lettore ne conta facilmente di meno.
const COUNT_ANNOUNCEMENT = /\b(?:servono|bastano|segna|prepara|controlla|ecco|vediamo)\b[^.?!:\n]{0,40}?\b([2-9])\s+(?:cose|passi|modi|mosse|numeri|dati|informazioni|controlli|verifiche|criteri|motivi|ambiti|domande|passaggi|regole|opzioni|strumenti)\b/i;

export function validateCountedLists(markdown, label = 'articolo') {
  const blocks = markdown.split(/\n\s*\n/).map((block) => block.trim()).filter(Boolean);
  blocks.forEach((block, index) => {
    if (/^(?:<|#|\||\d+\. )/.test(block)) return;
    const count = block.match(COUNT_ANNOUNCEMENT)?.[1];
    if (!count) return;
    const items = blocks[index + 1]?.match(/^\d+\. /gm)?.length || 0;
    if (items !== Number(count)) {
      throw new Error(`${label}: annunciate ${count} voci ma l'elenco numerato che segue ne ha ${items} ("${block.slice(0, 70)}")`);
    }
  });
}

// La foto accanto e' alta circa 280px: un testo piu' corto lascia un buco.
// Una voce di elenco va a capo presto, quindi vale 6 parole in piu'.
export const MIN_SPLIT_TEXT_WEIGHT = 70;

export function validateSplitTextLength(html, label = 'articolo') {
  for (const block of articleBlocks(html).filter((item) => item.kind === 'split')) {
    const text = block.source.split(/class="blog-split__media"/)[0];
    const words = text.replace(/<[^>]*>/g, ' ').split(/\s+/).filter(Boolean).length - 1;
    const weight = words + 6 * (text.match(/<li\b/g)?.length || 0);
    if (weight < MIN_SPLIT_TEXT_WEIGHT) {
      throw new Error(`${label}: testo troppo corto accanto alla foto (${weight}, minimo ${MIN_SPLIT_TEXT_WEIGHT}): allungare il paragrafo per non lasciare spazio vuoto`);
    }
  }
}

// Inspect complete top-level blocks, so nested paragraphs inside a split
// cannot accidentally count as editorial separation between two visuals.
export function articleBlocks(html) {
  const blocks = [];
  const voidTags = new Set(['img', 'br', 'hr', 'input', 'source', 'wbr', 'area', 'base', 'col', 'embed', 'link', 'meta', 'param', 'track']);
  let depth = 0;
  let start = 0;
  for (const match of html.matchAll(/<!--[\s\S]*?-->|<\/?([a-z][\w-]*)\b[^>]*>/gi)) {
    if (!match[1]) continue;
    const tag = match[1].toLowerCase();
    const close = match[0].startsWith('</');
    if (!close && depth === 0) start = match.index;
    if (!voidTags.has(tag) && !match[0].endsWith('/>')) depth += close ? -1 : 1;
    if (depth === 0) {
      const source = html.slice(start, match.index + match[0].length);
      const opening = source.match(/^<[^>]+>/)?.[0] || '';
      const kind = /class="[^"]*\bblog-split\b/.test(opening) ? 'split'
        : /class="[^"]*\bblog-widemedia\b/.test(opening) ? 'wide'
        : /class="[^"]*\barticle-concept\b/.test(opening) ? 'concept' : tag;
      blocks.push({ kind, source });
    }
  }
  return blocks;
}

export function validateArticleLayout(html, headings, label = 'articolo') {
  const fail = (message) => { throw new Error(`${label}: ${message} (vedi content/BLOG-STYLE.md)`); };
  headings.forEach((heading, index) => {
    if (!heading.text.startsWith(`${index + 1}. `)) fail('numerare gli H2 in ordine, a partire da 1');
  });
  let splitIndex = 0;
  let previousVisual = null;
  let paragraphs = 0;
  for (const block of articleBlocks(html)) {
    if (block.kind === 'p' && block.source.replace(/<[^>]*>/g, '').trim().length >= 40) paragraphs += 1;
    if (!['split', 'wide', 'concept'].includes(block.kind)) continue;
    if (block.kind === 'split') {
      const reverse = /class="[^"]*\bblog-split--reverse\b/.test(block.source.match(/^<[^>]+>/)[0]);
      if (reverse !== (splitIndex % 2 === 1)) fail('alternare testo/foto e foto/testo, iniziando con testo a sinistra');
      if (block.source.indexOf('blog-split__text') > block.source.indexOf('blog-split__media')) fail('nel markup split, scrivere sempre testo prima di media; il reverse è gestito dal CSS');
      splitIndex += 1;
    }
    if (previousVisual && paragraphs < 2) fail(`separare ${previousVisual} e ${block.kind} con almeno due paragrafi editoriali pertinenti`);
    previousVisual = block.kind;
    paragraphs = 0;
  }
}
