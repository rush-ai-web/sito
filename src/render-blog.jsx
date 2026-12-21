import React from 'react';
import { renderToString } from 'react-dom/server';
import BlogApp from './BlogApp';
import { ORGANIZATION, WEBSITE } from './render';
import { sectorBySlug } from './lib/sectors';

const BASE = 'https://rush-ai.it';

function postSchema(post) {
  const url = `${BASE}/blog/${post.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ORGANIZATION,
      WEBSITE,
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        headline: post.title,
        description: post.excerpt,
        image: post.image ? new URL(post.image, BASE).href : `${BASE}/favicon.png`,
        url,
        datePublished: post.date,
        dateModified: post.dateModified || post.date,
        inLanguage: 'it-IT',
        author: { '@id': 'https://rush-ai.it/#organization' },
        publisher: { '@id': 'https://rush-ai.it/#organization' },
        isPartOf: { '@id': 'https://rush-ai.it/#website' },
        keywords: post.keyword,
        wordCount: post.wordCount,
        articleSection: sectorBySlug(post.sector).label,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': url,
          breadcrumb: { '@id': `${url}#breadcrumb` },
          ...(post.related?.length ? { relatedLink: post.related.map((r) => `${BASE}/blog/${r.slug}`) } : {}),
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Rush AI', item: `${BASE}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE}/blog/` },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
        ],
      },
    ],
  };
}

function collectionSchema(posts, sector) {
  const url = sector ? `${BASE}/blog/categoria/${sector}/` : `${BASE}/blog/`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ORGANIZATION,
      WEBSITE,
      {
        '@type': 'CollectionPage',
        '@id': `${url}#collection`,
        url,
        isPartOf: { '@id': 'https://rush-ai.it/#website' },
        about: { '@id': 'https://rush-ai.it/#organization' },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: posts.map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: `${BASE}/blog/${p.slug}`,
            name: p.title,
          })),
        },
      },
    ],
  };
}

export function renderBlog(data) {
  const html = renderToString(React.createElement(BlogApp, { data }));
  // Le pagine elenco ricevono tutti i post (il filtro per categoria avviene
  // nel componente): nello schema va solo quello che la pagina mostra.
  const listed = data.sector ? data.posts.filter((post) => post.sector === data.sector) : data.posts;
  const schema = data.type === 'post' ? postSchema(data.post) : collectionSchema(listed, data.sector);
  return { html, schema };
}
