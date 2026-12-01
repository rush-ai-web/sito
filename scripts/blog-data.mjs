import { readdir, readFile } from 'node:fs/promises';
import matter from 'gray-matter';
import { marked } from 'marked';

const CONTENT_DIR = 'content/blog';

function readingMinutes(markdown) {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

let cache = null;

/* Legge e fa il parsing di tutti i post in content/blog/*.md. Risultato
   cachato nel processo di build (lo stesso script Node lancia più script,
   ma dentro un'unica esecuzione il contenuto non cambia). */
export async function readAllPosts() {
  if (cache) return cache;
  let files = [];
  try {
    files = (await readdir(CONTENT_DIR)).filter((f) => f.endsWith('.md'));
  } catch {
    cache = [];
    return cache;
  }

  const posts = await Promise.all(
    files.map(async (file) => {
      const slug = file.replace(/\.md$/, '');
      const raw = await readFile(`${CONTENT_DIR}/${file}`, 'utf8');
      const { data, content } = matter(raw);
      if (!data.title || !data.date) {
        throw new Error(`content/blog/${file}: servono "title" e "date" nel frontmatter`);
      }
      return {
        slug,
        sourcePath: `${CONTENT_DIR}/${file}`,
        title: data.title,
        excerpt: data.excerpt || '',
        date: data.date,
        dateModified: data.dateModified || data.date,
        sector: data.sector || 'generale',
        cluster: data.cluster || null,
        keyword: data.keyword || '',
        bodyHtml: marked.parse(content),
        readingMinutes: readingMinutes(content),
      };
    })
  );

  cache = posts.sort((a, b) => (a.date < b.date ? 1 : -1));
  return cache;
}

export async function listBlogSitemapEntries() {
  const posts = await readAllPosts();
  if (posts.length === 0) return [];

  const sectorsUsed = [...new Set(posts.map((p) => p.sector))];
  return [
    { loc: 'https://rush-ai.it/blog/', path: null },
    ...sectorsUsed.map((sector) => ({ loc: `https://rush-ai.it/blog/categoria/${sector}/`, path: null })),
    ...posts.map((p) => ({ loc: `https://rush-ai.it/blog/${p.slug}`, path: p.sourcePath })),
  ];
}
