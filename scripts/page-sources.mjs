import { readFile } from 'node:fs/promises';
import { resolve, dirname, extname } from 'node:path';

// Include every reachable component, not just the initial HTML: modal, menu,
// theme, form steps and responsive variants must keep their styles as well.
export async function pageSources(entry, seen = new Set()) {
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
