import test from 'node:test';
import { headlineLines } from '../src/lib/headline-lines.js';
import assert from 'node:assert/strict';
import { readAllPosts, parseMarkdown } from '../scripts/blog-data.mjs';
import { validateArticleCopy, validateArticleLayout, validateCountedLists, validateArticleMetadata, validateFinalArticleCta, validateSplitTextLength } from '../scripts/article-rules.mjs';

test('articles end with a CTA, including after any publication notes', () => {
  assert.doesNotThrow(() => validateFinalArticleCta('Testo.\n\n*Nota sulle immagini.*\n\n<!-- rush:cta:1 -->\n'));
  assert.throws(() => validateFinalArticleCta('Testo.\n\n<!-- rush:cta:1 -->\n\nAltro testo.'), /ultimo blocco/);
  assert.throws(() => validateFinalArticleCta('Solo testo.'), /ultimo blocco/);
});

test('an announced count is followed by a numbered list with that many items', () => {
  assert.doesNotThrow(() => validateCountedLists('Servono 2 cose:\n\n1. Uno.\n2. Due.\n'));
  assert.throws(() => validateCountedLists('Servono 4 cose. Conta e ricorda. Avvisa. Richiama.'), /annunciate 4/);
  assert.throws(() => validateCountedLists('Segna 3 cose: orari, preavviso e telefono.'), /annunciate 3/);
  assert.throws(() => validateCountedLists('Bastano 3 cose:\n\n1. Uno.\n2. Due.\n'), /ne ha 2/);
});

test('each sentence of a title or intro gets its own desktop line', () => {
  assert.deepEqual(headlineLines('Primo punto. Secondo? Terzo: quarto.'), ['Primo punto.', ' Secondo?', ' Terzo:', ' quarto.']);
  assert.deepEqual(headlineLines('Alle 10:30 costa 1.320 euro su rush-ai.it'), ['Alle 10:30 costa 1.320 euro su rush-ai.it']);
});

test('text beside a photo must be long enough to fill its height', () => {
  const split = (words) => `<div class="blog-split"><div class="blog-split__text"><p>${'parola '.repeat(words)}</p></div><div class="blog-split__media"><img src="a.jpg"></div></div>`;
  assert.doesNotThrow(() => validateSplitTextLength(split(75)));
  assert.throws(() => validateSplitTextLength(split(40)), /troppo corto/);
});

test('article title limit accepts the reference title and rejects one additional character', () => {
  const data = { title: 'Alternative a Excel per la tua PMI: 3 opzioni a confronto', sector: 'gestione-aziendale' };
  assert.doesNotThrow(() => validateArticleMetadata(data));
  assert.throws(() => validateArticleMetadata({ ...data, title: data.title + '!' }), /massimo 57/);
  assert.throws(() => validateArticleMetadata({ ...data, title: '   ' }), /titolo obbligatorio/);
});

test('articles require a specific known category, with no general or implicit category', () => {
  const title = 'Controllare le scorte';
  for (const sector of ['generale', undefined, 'categoria-inesistente']) {
    assert.throws(() => validateArticleMetadata({ title, sector }), /categoria pertinente/);
  }
  assert.doesNotThrow(() => validateArticleMetadata({ title, sector: 'ristorazione' }));
});

test('published articles include contextual CTA placements and concept diagrams', async () => {
  const posts = await readAllPosts();
  assert.ok(posts.length > 0);
  for (const post of posts) {
    assert.ok(post.readingMinutes >= 7 && post.readingMinutes <= 10, `${post.slug}: lettura da 7 a 10 minuti`);
    assert.ok(post.intro.length > 0 && post.intro.length <= 160, post.slug);
    assert.ok(post.ctas.length >= 2, post.slug);
    assert.match(post.bodyHtml.trimEnd(), /<!-- rush:cta:\d+ -->$/, post.slug);
    const parts = post.bodyHtml.split(/<!-- rush:cta:(\d+) -->/);
    const used = parts.filter((_, index) => index % 2 === 1).map(Number);
    assert.deepEqual(used, post.ctas.map((_, index) => index), post.slug);
    assert.ok(parts.filter((_, index) => index % 2 === 0).every((part) =>
      (part.match(/<div\b/g) || []).length === (part.match(/<\/div>/g) || []).length), 'CTA must be between complete blocks');
    assert.match(post.bodyHtml, /<figure class="article-concept(?:\s|")/);
    assert.doesNotMatch(post.bodyHtml, /blog-stats/);
    assert.equal(new Set(post.headings.map((h) => h.id)).size, post.headings.length);
  }
});

test('editorial punctuation excludes long dashes in copy and frontmatter', () => {
  assert.throws(() => validateArticleCopy('Testo \u2014 inciso.'), /trattino lungo/);
  assert.throws(() => validateArticleCopy('intro: "Testo \u2013 inciso"'), /trattino lungo/);
  assert.doesNotThrow(() => validateArticleCopy('Testo. Una frase successiva.'));
});

test('TOC preserves H2/H3 hierarchy, duplicate anchors and existing numbered deep links', () => {
  const parsed = parseMarkdown('## 1. Scegliere\n\n### Il processo\n\nTesto.\n\n### Il processo\n\nAltro.\n\n## 2. Confrontare\n\nTesto.');
  assert.deepEqual(parsed.headings, [
    { id: 'scegliere', text: '1. Scegliere', children: [
      { id: 'il-processo', text: 'Il processo' },
      { id: 'il-processo-2', text: 'Il processo' },
    ] },
    { id: 'confrontare', text: '2. Confrontare', children: [] },
  ]);
  assert.match(parsed.bodyHtml, /<h3 id="il-processo-2">/);
});

test('layout rules reject reversed opening splits, crowded visuals and unnumbered H2s', () => {
  const normal = '<div class="blog-split"><div class="blog-split__text"><p>Il testo interno non separa i blocchi visivi tra loro.</p></div><div class="blog-split__media"><img src="test.jpg"></div></div>';
  const reverse = normal.replace('class="blog-split"', 'class="blog-split blog-split--reverse"');
  const wide = '<div class="blog-widemedia"><img src="test.jpg"></div>';
  const concept = '<figure class="article-concept"><figcaption>Un concetto da spiegare.</figcaption></figure>';
  const prose = '<p>Un paragrafo editoriale abbastanza lungo da spiegare un concetto reale e separare i blocchi.</p>';
  const headings = [{ text: '1. Scegliere' }];
  assert.throws(() => validateArticleLayout(reverse, headings), /alternare/);
  assert.throws(() => validateArticleLayout(normal + wide, headings), /separare/);
  assert.throws(() => validateArticleLayout(concept + prose + normal, headings), /separare/);
  assert.throws(() => validateArticleLayout(wide + normal, headings), /separare/);
  assert.throws(() => validateArticleLayout(normal + prose.repeat(2) + normal, headings), /alternare/);
  assert.throws(() => validateArticleLayout(prose, [{ text: 'Scegliere' }]), /numerare/);
  assert.doesNotThrow(() => validateArticleLayout(normal + prose.repeat(2) + reverse + prose.repeat(2) + concept + prose.repeat(2) + wide, headings));
});
