import React from 'react';
import { renderToString, renderToStaticMarkup } from 'react-dom/server';
import App from './App';
import AppRisto from './AppRisto';
import { FAQ_DATA as general } from './components/Faq';
import { FAQ_DATA as restaurantFaq } from './components/ristorazione/FaqRisto';

export const ORGANIZATION = {
  '@type': 'Organization',
  '@id': 'https://rush-ai.it/#organization',
  name: 'Rush',
  alternateName: 'Rush AI',
  url: 'https://rush-ai.it/',
  logo: 'https://rush-ai.it/favicon.png',
  image: 'https://rush-ai.it/favicon.png',
  email: 'info@rush-ai.it',
  description: 'Rush AI è il centralizzatore operativo intelligente che collega strumenti, dati e reparti per le PMI.',
  areaServed: { '@type': 'Country', name: 'Italia' },
  knowsAbout: [
    'Rush AI',
    'Centralizzazione operativa',
    'Automazione dei processi',
    'Intelligenza artificiale',
    'Integrazione dati',
    'Centro operativo intelligente',
  ],
};

export const WEBSITE = {
  '@type': 'WebSite',
  '@id': 'https://rush-ai.it/#website',
  url: 'https://rush-ai.it/',
  name: 'Rush',
  inLanguage: 'it-IT',
  publisher: { '@id': 'https://rush-ai.it/#organization' },
};

const PRICING_OFFERS = [
  {
    '@type': 'Offer',
    name: 'Canone con fatturazione annuale',
    priceCurrency: 'EUR',
    price: '300',
    priceSpecification: { '@type': 'UnitPriceSpecification', price: '300', priceCurrency: 'EUR', unitText: 'MONTH', billingDuration: 'P1M' },
  },
  {
    '@type': 'Offer',
    name: 'Canone con fatturazione trimestrale',
    priceCurrency: 'EUR',
    price: '350',
    priceSpecification: { '@type': 'UnitPriceSpecification', price: '350', priceCurrency: 'EUR', unitText: 'MONTH', billingDuration: 'P1M' },
  },
];

export function render(restaurant) {
  const data = restaurant ? restaurantFaq : general;
  const url = `https://rush-ai.it/${restaurant ? 'ristorazione' : ''}`;
  const dateModified = new Date().toISOString().slice(0, 10);

  const service = restaurant
    ? {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: 'Rush AI Ristorazione',
        alternateName: 'Rush AI per la ristorazione',
        serviceType: 'Centro operativo intelligente per bar e ristoranti',
        description: "Rush AI Ristorazione è il centro operativo intelligente per bar e ristoranti: collega cassa, acquisti, magazzino e personale e aiuta a controllare food cost, fornitori e incassi con il supporto dell'AI.",
        url,
        provider: { '@id': 'https://rush-ai.it/#organization' },
        areaServed: { '@type': 'Country', name: 'Italia' },
        audience: { '@type': 'Audience', audienceType: 'Bar e ristoranti' },
        keywords: 'Rush AI ristorazione, gestionale bar, gestionale ristorante, food cost, cassa ristorante, AI ristorazione',
        offers: PRICING_OFFERS,
      }
    : {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: 'Rush AI - Centralizzazione operativa, automazioni e intelligenza artificiale',
        serviceType: 'Configurazione di centri operativi intelligenti',
        description: 'Rush AI collega strumenti, dati e reparti in un centro operativo configurato sui processi dell’attività, con automazioni e AI integrate.',
        url: 'https://rush-ai.it/#prezzi',
        provider: { '@id': 'https://rush-ai.it/#organization' },
        areaServed: { '@type': 'Country', name: 'Italia' },
        offers: {
          '@type': 'AggregateOffer',
          url: 'https://rush-ai.it/#prezzi',
          priceCurrency: 'EUR',
          lowPrice: '300',
          highPrice: '350',
          offerCount: '2',
          description: 'Canone mensile di partenza con fatturazione annuale; il prezzo varia in base alla complessità e ai moduli scelti.',
        },
      };

  const webpage = {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: restaurant ? 'Rush AI Ristorazione' : 'Rush AI | Il centralizzatore operativo intelligente per PMI',
    description: restaurant
      ? 'Rush AI collega cassa, fatture, magazzino e turni. Controlla food cost, fornitori e incassi del tuo bar o ristorante con l’AI.'
      : 'Rush AI: strumenti, dati e reparti delle PMI in un unico centro operativo, con automazioni e intelligenza artificiale.',
    dateModified,
    inLanguage: 'it-IT',
    isPartOf: { '@id': 'https://rush-ai.it/#website' },
    publisher: { '@id': 'https://rush-ai.it/#organization' },
    about: { '@id': `${url}#service` },
  };

  const graph = [ORGANIZATION, WEBSITE, service, webpage];

  if (restaurant) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Rush AI', item: 'https://rush-ai.it/' },
        { '@type': 'ListItem', position: 2, name: 'Ristorazione', item: url },
      ],
    });
  }

  graph.push({
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: Object.values(data).flat().map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: renderToStaticMarkup(<>{a}</>).replace(/<[^>]+>/g, '') },
    })),
  });

  return {
    html: renderToString(restaurant ? <AppRisto /> : <App />),
    schema: { '@context': 'https://schema.org', '@graph': graph },
  };
}
