import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('site typography uses the same line height across page styles', async () => {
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
      assert.equal(match[1].trim(), '1.5', `${file}: ${match[0]}`);
    }
  }
});
