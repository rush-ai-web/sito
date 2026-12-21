#!/usr/bin/env node
// Notifica IndexNow (Bing, Yandex e gli altri motori che lo supportano — NON
// Google, che non partecipa al protocollo) quando una pagina del blog è
// nuova o è cambiata, così quei motori possono passare a leggerla prima di
// scoprirla da soli dalla sitemap. Per Google la sitemap resta l'unica via:
// non esiste un'API pubblica equivalente, la build la rigenera già da sola
// a ogni pubblicazione (vedi scripts/prerender.mjs).
//
// Uso, dopo aver pubblicato e verificato le pagine dal vivo:
//   node scripts/indexnow.mjs <url-o-percorso> [altro-url...]
//   node scripts/indexnow.mjs --post <slug-articolo>   (aggiunge da solo
//     l'articolo, /blog/, la sua categoria e la home)
//   node scripts/indexnow.mjs --sitemap                (tutte le URL della
//     sitemap: solo per un invio iniziale una tantum, non ripetere a vuoto)
//
// Le URL non cambiate non vanno rinviate ad ogni esecuzione: IndexNow serve
// per segnalare novità, non come un ping periodico.

import { spawnSync } from 'node:child_process';

// Il fetch nativo di Node non legge da solo HTTPS_PROXY: serve avviarlo già
// con NODE_USE_ENV_PROXY=1, e impostarla dopo che il processo è partito non
// basta. Dietro al proxy delle sessioni Claude in cloud (HTTPS_PROXY è
// impostata) il processo si rilancia da solo una volta con quella variabile;
// da un computer senza quel proxy questo blocco non fa nulla.
if (!process.env.NODE_USE_ENV_PROXY && (process.env.HTTPS_PROXY || process.env.https_proxy)) {
  const result = spawnSync(process.execPath, process.argv.slice(1), {
    stdio: 'inherit',
    env: { ...process.env, NODE_USE_ENV_PROXY: '1' },
  });
  process.exit(result.status ?? 1);
}

import { readFile } from 'node:fs/promises';
import { readAllPosts } from './blog-data.mjs';
import { INDEXNOW_KEY, INDEXNOW_KEY_LOCATION } from './indexnow-key.mjs';

const BASE = 'https://rush-ai.it';
const ENDPOINT = 'https://api.indexnow.org/indexnow';

function resolve(url) {
  return new URL(url, BASE).href;
}

async function urlsForPost(slug) {
  const posts = await readAllPosts();
  const post = posts.find((p) => p.slug === slug);
  if (!post) throw new Error(`Nessun articolo con slug "${slug}" in content/blog/`);
  return [
    resolve(`/blog/${post.slug}`),
    resolve('/blog/'),
    resolve(`/blog/categoria/${post.sector}/`),
    resolve('/'),
  ];
}

async function urlsFromSitemap() {
  const xml = await readFile('docs/sitemap.xml', 'utf8');
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

async function main() {
  const args = process.argv.slice(2);
  let urls;
  if (args[0] === '--post') {
    if (!args[1]) throw new Error('Serve lo slug: --post <slug-articolo>');
    urls = await urlsForPost(args[1]);
  } else if (args[0] === '--sitemap') {
    urls = await urlsFromSitemap();
  } else if (args.length) {
    urls = args.map(resolve);
  } else {
    console.error('Uso: node scripts/indexnow.mjs <url...> | --post <slug> | --sitemap');
    process.exitCode = 1;
    return;
  }

  const unique = [...new Set(urls)];
  console.log(`IndexNow: invio ${unique.length} URL a ${ENDPOINT}`);
  unique.forEach((u) => console.log(`  - ${u}`));

  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: 'rush-ai.it',
      key: INDEXNOW_KEY,
      keyLocation: INDEXNOW_KEY_LOCATION,
      urlList: unique,
    }),
  });

  const body = await response.text();
  if (response.status === 200 || response.status === 202) {
    console.log(`IndexNow: accettato (HTTP ${response.status})`);
  } else {
    console.error(`IndexNow: risposta inattesa HTTP ${response.status}${body ? ` — ${body}` : ''}`);
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(`IndexNow: ${error.message}`);
  process.exitCode = 1;
});
