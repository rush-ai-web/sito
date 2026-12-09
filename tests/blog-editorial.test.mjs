import test from 'node:test';
import assert from 'node:assert/strict';
import { readAllPosts } from '../scripts/blog-data.mjs';

test('published articles include contextual CTA placements and concept diagrams', async () => {
  const posts = await readAllPosts();
  assert.ok(posts.length > 0);
  for (const post of posts) {
    assert.ok(post.intro.length > 0 && post.intro.length <= 160, post.slug);
    assert.ok(post.ctas.length >= 2, post.slug);
    const parts = post.bodyHtml.split(/<!-- rush:cta:(\d+) -->/);
    const used = parts.filter((_, index) => index % 2 === 1).map(Number);
    assert.deepEqual(used, post.ctas.map((_, index) => index), post.slug);
    assert.ok(parts.filter((_, index) => index % 2 === 0).every((part) =>
      (part.match(/<div\b/g) || []).length === (part.match(/<\/div>/g) || []).length), 'CTA must be between complete blocks');
    assert.match(post.bodyHtml, /<figure class="article-concept"/);
    assert.doesNotMatch(post.bodyHtml, /blog-stats/);
    assert.equal(new Set(post.headings.map((h) => h.id)).size, post.headings.length);
  }
});
