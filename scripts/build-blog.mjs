import { createServer } from 'vite';
import { mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import { PurgeCSS } from 'purgecss';
import { pageSources } from './page-sources.mjs';
import { readAllPosts } from './blog-data.mjs';
import { versionLogoUrls } from './static-assets.mjs';
import { SECTORS } from '../src/lib/sectors.js';
import { blogListTitle } from '../src/lib/blog-meta.js';
import { COVER_DETOUR_TAG } from './cover-detour-inline.mjs';

const TEMPLATE_PATH = 'docs/blog.html';
const BASE = 'https://rush-ai.it';

function absolutizePaths(html) {
  // blog.html è compilato al livello di docs/, ma le pagine finali vivono a
  // profondità diverse (docs/blog/*.html, docs/blog/categoria/<s>/index.html):
  // percorsi assoluti funzionano a qualunque profondità. Il plugin Vite che
  // normalmente assegna l'hash ai loghi gira solo in `vite build`, non nel
  // dev server SSR usato qui: versionLogoUrls() lo fa a mano, PRIMA di
  // assolutizzare (cerca ancora il placeholder "./rush-logo...png").
  return html
    .replace(/="\.\//g, '="/')
    .replace(/,\s*\.\//g, ', /')
    .replace(/url\(\.\/assets\//g, 'url(/assets/');
}

function setMeta(html, { title, description, canonical, image }) {
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`);
  html = html.replace(/name="description"\s+content="[^"]*"/, `name="description" content="${description}"`);
  html = html.replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${canonical}" />`);
  html = html.replace(/<link rel="alternate" hreflang="it-IT" href="[^"]*" \/>/, `<link rel="alternate" hreflang="it-IT" href="${canonical}" />`);
  html = html.replace(/<link rel="alternate" hreflang="x-default" href="[^"]*" \/>/, `<link rel="alternate" hreflang="x-default" href="${canonical}" />`);
  html = html.replace(/property="og:title" content="[^"]*"/, `property="og:title" content="${title}"`);
  html = html.replace(/property="og:description"\s+content="[^"]*"/, `property="og:description" content="${description}"`);
  html = html.replace(/property="og:url" content="[^"]*"/, `property="og:url" content="${canonical}"`);
  html = html.replace(/name="twitter:title" content="[^"]*"/, `name="twitter:title" content="${title}"`);
  html = html.replace(/name="twitter:description"\s+content="[^"]*"/, `name="twitter:description" content="${description}"`);
  if (image) {
    html = html.replace(/property="og:type" content="[^"]*"/, 'property="og:type" content="article"');
    html = html.replace(/name="twitter:card" content="[^"]*"/, 'name="twitter:card" content="summary_large_image"');
    const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
    const url = escape(image.url);
    const alt = escape(image.alt);
    const extension = new URL(image.url).pathname.split('.').at(-1).toLowerCase();
    const type = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', avif: 'image/avif' }[extension];
    html = html.replace(/property="og:image" content="[^"]*"/, `property="og:image" content="${url}"`);
    html = html.replace(/property="og:image:secure_url" content="[^"]*"/, `property="og:image:secure_url" content="${url}"`);
    html = html.replace(/property="og:image:alt" content="[^"]*"/, `property="og:image:alt" content="${alt}"`);
    html = html.replace(/name="twitter:image" content="[^"]*"/, `name="twitter:image" content="${url}"`);
    html = html.replace(/name="twitter:image:alt" content="[^"]*"/, `name="twitter:image:alt" content="${alt}"`);
    // The template's logo dimensions do not describe an article cover.
    html = html.replace(/\s*<meta property="og:image:(?:width|height)"[^>]*\/>/g, '');
    html = type
      ? html.replace(/property="og:image:type" content="[^"]*"/, `property="og:image:type" content="${type}"`)
      : html.replace(/\s*<meta property="og:image:type"[^>]*\/>/g, '');
  }
  if (title.length < 50 || title.length > 60) console.warn(`[blog] titolo fuori dal range 50-60 (${title.length}): "${title}"`);
  if (description.length < 50 || description.length > 135) console.warn(`[blog] description fuori dal range 50-135 (${description.length}): "${description}"`);
  return html;
}

async function renderPage({ data, title, description, canonical, image, outPath, server }) {
  const { renderBlog } = await server.ssrLoadModule('/src/render-blog.jsx');
  const { html, schema } = renderBlog(data);

  if ((html.match(/<h1\b/g) || []).length !== 1) throw new Error(`${outPath}: serve esattamente un H1`);
  for (const [image] of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt="[^"]+"/.test(image)) throw new Error(`${outPath}: immagine senza alt descrittivo: ${image}`);
  }

  let document = await readFile(TEMPLATE_PATH, 'utf8');
  document = setMeta(document, { title, description, canonical, image });
  document = document.replace('<div id="root"></div>', `<div id="root" data-prerender>${html}</div>`);
  // L'hash dei loghi va assegnato (sul placeholder "/nome.ext" assoluto)
  // prima di assolutizzare gli altri percorsi, altrimenti non trova più
  // la stringa che cerca.
  document = versionLogoUrls(document);
  document = absolutizePaths(document);

  const dataScript = `<script>window.__RUSH_BLOG__ = ${JSON.stringify(data).replaceAll('<', '\\u003c')};</script>`;
  document = document.replace('<script type="module"', `${dataScript}\n    <script type="module"`);

  const css = document.match(/<style data-rush-critical>([\s\S]*?)<\/style>/)?.[1];
  if (!css) throw new Error(`${outPath}: CSS critico assente prima del pruning`);
  const content = await pageSources('src/BlogApp.jsx');
  content.push({ raw: document.replace(/<style\b[^>]*>[\s\S]*?<\/style>/g, ''), extension: 'html' });
  const [purged] = await new PurgeCSS().purge({
    content, css: [{ raw: css }],
    keyframes: false, fontFace: false, variables: false,
    safelist: { standard: [/^is-/, 'page-hidden', 'nav-menu-open', 'mobile-keyboard-open'], greedy: [/data-/, /aria-/] },
  });
  document = document.replace(css, purged.css);
  document = document.replace('</head>', `<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script></head>`);
  // La copertina e' la prima cosa che si vede ed e' anche il punto di
  // arrivo del volo dall'anteprima: va chiesta subito, non quando il
  // browser arriva a leggere il tag <img> in fondo all'HTML.
  const cover = data.type === 'post' ? data.post?.image : null;
  if (cover) {
    document = document.replace('</head>', `<link rel="preload" as="image" href="${cover}" fetchpriority="high"></head>`);
  }
  // Il viaggio della copertina va scritto prima del primo disegno
  // della pagina: script classico, in fondo al body (vedi il file).
  document = document.replace('</body>', `${COVER_DETOUR_TAG}</body>`);

  await mkdir(outPath.includes('/') ? outPath.slice(0, outPath.lastIndexOf('/')) : '.', { recursive: true });
  await writeFile(outPath, document);
  console.log(`Blog: ${outPath} (${html.length} caratteri, CSS ${css.length} -> ${purged.css.length} byte)`);
}

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
try {
  const posts = await readAllPosts();
  if (posts.length === 0) {
    console.log('Nessun post in content/blog/: salto la build del blog.');
  } else {
    const sectorsUsed = SECTORS.filter((s) => posts.some((p) => p.sector === s.slug));

    for (const post of posts) {
      await renderPage({
        data: { type: 'post', post },
        title: post.title.length <= 60 ? post.title : `${post.title.slice(0, 57)}...`,
        description: post.excerpt,
        canonical: `${BASE}/blog/${post.slug}`,
        image: post.image ? { url: new URL(post.image, BASE).href, alt: post.imageAlt || post.title } : null,
        outPath: `docs/blog/${post.slug}.html`,
        server,
      });
    }

    await renderPage({
      data: { type: 'index', posts, sectorSlugs: sectorsUsed.map((sector) => sector.slug) },
      title: blogListTitle(null),
      description: 'Guide pratiche su centralizzazione dati, automazione e AI per le PMI italiane, con un verticale dedicato alla ristorazione.',
      canonical: `${BASE}/blog/`,
      outPath: 'docs/blog/index.html',
      server,
    });

    // Le pagine categoria ricevono tutti i post, come l'indice: il filtro vive
    // nel componente, così cliccare una categoria la mostra senza ricaricare.
    // Il primo render usa comunque `sector`, quindi l'HTML prerenderizzato di
    // ogni pagina categoria contiene solo i suoi articoli.
    for (const sector of sectorsUsed) {
      await renderPage({
        data: { type: 'category', posts, sector: sector.slug, sectorSlugs: sectorsUsed.map((item) => item.slug) },
        title: blogListTitle(sector.slug),
        description: `Articoli del blog Rush AI sul settore ${sector.label.toLowerCase()}.`,
        canonical: `${BASE}/blog/categoria/${sector.slug}/`,
        outPath: `docs/blog/categoria/${sector.slug}/index.html`,
        server,
      });
    }
  }

  await rm(TEMPLATE_PATH, { force: true });
} finally {
  await server.close();
}
