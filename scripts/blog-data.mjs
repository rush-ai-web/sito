import { readdir, readFile } from 'node:fs/promises';
import matter from 'gray-matter';
import { Marked } from 'marked';
import { validateArticleCopy, validateArticleLayout, validateCountedLists, validateArticleMetadata, validateFinalArticleCta, validateSplitTextLength } from './article-rules.mjs';
import { imageSize } from './image-size.mjs';

const CONTENT_DIR = 'content/blog';

function wordCount(markdown) {
  return markdown.trim().split(/\s+/).filter(Boolean).length;
}

function decodeEntities(str) {
  return str
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"');
}

function slugify(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

/* Istanza di marked dedicata per ogni post (non quella globale condivisa):
   readAllPosts fa il parsing in parallelo con Promise.all, e un renderer
   con stato (slug già usati, indice) condiviso tra post diversi darebbe
   id duplicati o persi per via della concorrenza. Aggiunge l'id agli H2
   (serve all'indice cliccabile) e raccoglie {id, text} per ciascuno. */
export function parseMarkdown(content) {
  const headings = [];
  const seen = new Map();
  const marked = new Marked({
    renderer: {
      heading(token) {
        const html = this.parser.parseInline(token.tokens);
        const text = decodeEntities(html.replace(/<[^>]+>/g, ''));
        // Keep existing deep links when editorial numbering is added.
        let id = slugify(text.replace(/^\d+\.\s+/, '')) || 'sezione';
        const count = seen.get(id) || 0;
        seen.set(id, count + 1);
        if (count > 0) id = `${id}-${count + 1}`;
        if (token.depth === 2) headings.push({ id, text, children: [] });
        if (token.depth === 3 && headings.length) headings.at(-1).children.push({ id, text });
        return `<h${token.depth} id="${id}">${html}</h${token.depth}>\n`;
      },
    },
  });
  let bodyHtml = marked.parse(content);
  // Il primo paragrafo è sempre la risposta diretta (struttura "answer-first"
  // imposta dal brief SEO): lo marchiamo per uno stile da richiamo ("in breve"),
  // senza duplicarne il contenuto altrove nella pagina.
  bodyHtml = bodyHtml.replace('<p>', '<p class="blog-article__lead">');
  // Le tabelle di confronto possono avere più colonne di quante ne entrino
  // a 680px: un wrapper scrollabile evita che il testo si comprima parola
  // per parola sui telefoni stretti, senza toccare la tabella in sé.
  bodyHtml = bodyHtml.replace(
    /<table>[\s\S]*?<\/table>/g,
    (table) => `<div class="blog-article__table-wrap">${table}</div>`
  );
  return { bodyHtml, headings };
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
      validateArticleCopy(raw, file);
      const { data, content } = matter(raw);
      if (!data.title || !data.date) {
        throw new Error(`content/blog/${file}: servono "title" e "date" nel frontmatter`);
      }
      validateArticleMetadata(data, file);
      const placements = [...content.matchAll(/<!-- rush:cta:(\d+) -->/g)];
      if (!data.intro || !Array.isArray(data.ctas) || data.ctas.length < 2
        || data.ctas.some((cta, index) => !cta.question || !cta.text
          || placements.filter((match) => Number(match[1]) === index).length !== 1)
        || placements.some((match) => !data.ctas[Number(match[1])])) {
        throw new Error(`content/blog/${file}: servono intro, almeno due CTA con question/text e un marker rush:cta per ciascuna`);
      }
      const { bodyHtml, headings } = parseMarkdown(content);
      validateFinalArticleCta(content, file);
      validateCountedLists(content, file);
      validateArticleLayout(bodyHtml, headings, file);
      validateSplitTextLength(bodyHtml, file);
      const words = wordCount(content);
      /* Dimensioni vere della copertina: finiscono su width/height del tag
         <img>, cosi' il riquadro e' noto prima che la foto si carichi. */
      const cover = await imageSize(data.image || null);
      return {
        slug,
        sourcePath: `${CONTENT_DIR}/${file}`,
        title: data.title,
        excerpt: data.excerpt || '',
        intro: data.intro || data.excerpt || '',
        ctas: data.ctas || [],
        date: data.date,
        dateModified: data.dateModified || data.date,
        sector: data.sector,
        cluster: data.cluster || null,
        keyword: data.keyword || '',
        image: data.image || null,
        imageAlt: data.imageAlt || '',
        imageCredit: data.imageCredit || null,
        imageCreditUrl: data.imageCreditUrl || null,
        imageLicense: data.imageLicense || 'CC BY 2.0',
        imageWidth: cover?.width || null,
        imageHeight: cover?.height || null,
        bodyHtml,
        headings,
        wordCount: words,
        readingMinutes: Math.max(1, Math.round(words / 200)),
      };
    })
  );

  posts.sort((a, b) => (a.date < b.date ? 1 : -1));

  const toLink = (p) => ({ slug: p.slug, title: p.title, sector: p.sector });
  const toCard = (p) => ({
    slug: p.slug,
    title: p.title,
    image: p.image,
    imageAlt: p.imageAlt || p.title,
    date: p.date,
    readingMinutes: p.readingMinutes,
  });
  for (const post of posts) {
    const sameCluster = post.cluster
      ? posts.filter((p) => p.slug !== post.slug && p.cluster === post.cluster)
      : [];
    const pool = sameCluster.length > 0 ? sameCluster : posts.filter((p) => p.slug !== post.slug && p.sector === post.sector);
    post.related = pool.slice(0, 3).map(toLink);
    // posts sono già ordinati per data decrescente: i primi 3 esclusi il
    // post stesso sono semplicemente i più recenti, indipendentemente da
    // cluster/settore (usato dalla sidebar "Articoli recenti").
    post.recent = posts.filter((p) => p.slug !== post.slug).slice(0, 3).map(toLink);
    // Tutti gli altri post (più recenti prima), con i dati per le card
    // dell'anteprima a scorrimento in fondo all'articolo.
    post.others = posts.filter((p) => p.slug !== post.slug).map(toCard);

    if (sameCluster.length > 0) {
      const ordered = [...sameCluster, post].sort((a, b) => (a.date < b.date ? -1 : 1));
      const i = ordered.findIndex((p) => p.slug === post.slug);
      post.prev = i > 0 ? toLink(ordered[i - 1]) : null;
      post.next = i < ordered.length - 1 ? toLink(ordered[i + 1]) : null;
    } else {
      post.prev = null;
      post.next = null;
    }
  }

  cache = posts;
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
