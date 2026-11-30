import { createServer } from 'vite';
import { readFile, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { resolve, dirname, extname } from 'node:path';
import { execFileSync } from 'node:child_process';
import { PurgeCSS } from 'purgecss';
import { versionLogoUrls } from './static-assets.mjs';

// lastmod reale dal commit più recente che ha toccato il file; un file non
// ancora committato (es. appena creato) usa la data di oggi come fallback.
function lastCommitDate(path) {
  try {
    const iso = execFileSync('git', ['log', '-1', '--format=%cI', '--', path], { encoding: 'utf8' }).trim();
    if (iso) return iso.slice(0, 10);
  } catch {}
  return new Date().toISOString().slice(0, 10);
}

async function writeSitemap() {
  const urls = [
    { loc: 'https://rush-ai.it/', path: 'index.html' },
    { loc: 'https://rush-ai.it/ristorazione', path: 'ristorazione.html' },
    { loc: 'https://rush-ai.it/privacy.html', path: 'public/privacy.html' },
    { loc: 'https://rush-ai.it/termini.html', path: 'public/termini.html' },
    { loc: 'https://rush-ai.it/cookie-policy.html', path: 'public/cookie-policy.html' },
  ];
  const body = urls
    .map(({ loc, path }) => `  <url><loc>${loc}</loc><lastmod>${lastCommitDate(path)}</lastmod></url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
  await writeFile('public/sitemap.xml', xml);
  await writeFile('docs/sitemap.xml', xml);
}

// Include every reachable component, not just the initial HTML: modal, menu,
// theme, form steps and responsive variants must keep their styles as well.
async function pageSources(entry, seen = new Set()) {
  const file = resolve(entry);
  if (seen.has(file)) return [];
  seen.add(file);
  const raw = await readFile(file, 'utf8');
  const sources = [{ raw, extension: 'jsx' }];
  for (const [, specifier] of raw.matchAll(/(?:from\s*|import\s*\()\s*['"](\.[^'"]+)['"]/g)) {
    let dependency = resolve(dirname(file), specifier);
    if (!extname(dependency)) {
      for (const extension of ['.jsx', '.js']) {
        try { await readFile(dependency + extension); dependency += extension; break; } catch {}
      }
    }
    if (/\.[cm]?jsx?$/.test(dependency)) sources.push(...await pageSources(dependency, seen));
  }
  return sources;
}

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
try {
  const { render } = await server.ssrLoadModule('/src/render.jsx');
  for (const [file, restaurant] of [['index.html', false], ['ristorazione.html', true]]) {
    const { html, schema } = render(restaurant);
    assert.equal((html.match(/<h1\b/g) || []).length, 1, 'Exactly one H1 required');
    const headings = [...html.matchAll(/<h([1-6])\b/g)].map((match) => Number(match[1]));
    for (let index = 1; index < headings.length; index += 1) {
      assert(headings[index] <= headings[index - 1] + 1, `Heading level skipped: H${headings[index - 1]} to H${headings[index]}`);
    }
    for (const [image] of html.matchAll(/<img\b[^>]*>/g)) {
      assert(/\balt="[^"]+"/.test(image), `Image without descriptive alt text: ${image}`);
    }
    const main = html.match(/<main>([\s\S]*?)<\/main>/)?.[1] || '';
    const words = main.replace(/<[^>]*>/g, ' ').trim().split(/\s+/).length;
    assert(words >= 300, 'At least 300 words must be in the initial HTML');
    const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]));
    for (const [, id] of main.matchAll(/href="#([^"]+)"/g)) assert(ids.has(id), `Broken anchor: ${id}`);
    assert(main.includes('aria-label="Categorie FAQ"'));
    assert(!main.includes('Dati e AI: riferimenti per approfondire'));
    const path = `docs/${file}`;
    let document = await readFile(path, 'utf8');
    const title = document.match(/<title>([^<]+)<\/title>/)?.[1];
    assert(title && title.length >= 50 && title.length <= 60, 'Title length');
    const description = document.match(/name="description"\s+content="([^"]+)"/)?.[1];
    assert(description && description.length >= 50 && description.length <= 135, 'Description length');
    assert(document.includes('<meta name="robots" content="index, follow" />'), 'Indexable robots directive');
    assert(document.includes('hreflang="it-IT"'), 'Italian hreflang');
    assert(document.includes('hreflang="x-default"'), 'Default hreflang');
    document = document.replace('<div id="root"></div>', `<div id="root" data-prerender>${html}</div>`);
    const css = document.match(/<style data-rush-critical>([\s\S]*?)<\/style>/)?.[1];
    assert(css, 'Critical CSS must exist before page-specific pruning');
    const content = await pageSources(restaurant ? 'src/AppRisto.jsx' : 'src/App.jsx');
    content.push({ raw: document.replace(/<style\b[^>]*>[\s\S]*?<\/style>/g, ''), extension: 'html' });
    const [purged] = await new PurgeCSS().purge({
      content, css: [{ raw: css }],
      // Preserve animations/tokens and classes assembled from runtime values.
      keyframes: false, fontFace: false, variables: false,
      safelist: {
        standard: [/^is-/, /^tl-item--/, /^rh-stock__(dot|tag)--/, /^rh-quad__c--/, /^(rh-chat|chat-panel)__msg--/, 'page-hidden', 'nav-menu-open', 'mobile-keyboard-open'],
        greedy: [/data-/, /aria-/],
      },
    });
    document = document.replace(css, purged.css);
    console.log(`${file} CSS: ${css.length} -> ${purged.css.length} bytes`);
    document = document.replace('</head>', `<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script><style>#root[data-prerender] [style*="opacity:0"]{opacity:1!important}#root[data-prerender] [style*="transform:"]{transform:none!important}.faq-sec .t-body a{text-decoration:underline;text-underline-offset:3px}.faq-item summary h3{font-size:inherit;margin:0}</style></head>`);
    await writeFile(path, versionLogoUrls(document));
    console.log(`Prerendered ${file}: ${html.length} characters`);
  }
  await writeSitemap();
  console.log('Sitemap regenerated with real lastmod dates');
} finally { await server.close(); }
