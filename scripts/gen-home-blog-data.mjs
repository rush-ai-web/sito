import { mkdir, writeFile } from 'node:fs/promises';
import { readAllPosts } from './blog-data.mjs';

/* Dati statici per il carosello blog in home: generati prima della build
   (vedi gli script "predev"/"prebuild" in package.json) così il componente
   React li importa come JSON puro, senza portare gray-matter/marked nel
   bundle del browser né fare fetch a runtime (la prerender deve vedere i
   post già nell'HTML iniziale). */
const posts = await readAllPosts();
const cards = posts.slice(0, 6).map((p) => ({
  slug: p.slug,
  title: p.title,
  image: p.image,
  imageAlt: p.imageAlt || p.title,
  date: p.date,
  readingMinutes: p.readingMinutes,
}));

await mkdir('src/data', { recursive: true });
await writeFile('src/data/recent-posts.json', `${JSON.stringify(cards, null, 2)}\n`);
