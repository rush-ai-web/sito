import { useEffect } from 'react';
import { releasePrerender } from '../../lib/boot';
import Nav from '../Nav';
import Footer from '../Footer';
import Fab from '../Fab';
import ThemeSwitch from '../ThemeSwitch';

const BLOG_NAV_LINKS = [
  ['Come funziona', '/#soluzione'],
  ['Prezzi', '/#prezzi'],
  ['FAQ', '/#faq'],
  ['Blog', '/blog/'],
];

const BLOG_FOOTER_COLUMNS = [
  [
    'Cosa facciamo',
    [
      ['Centralizzazione operativa', '/#prodotto'],
      ['Automazioni', '/#prodotto'],
    ],
  ],
  [
    'Azienda',
    [
      ['Come lavoriamo', '/#metodo'],
      ['Perché RUSH', '/#confronto'],
    ],
  ],
  [
    'Contatti',
    [
      ['Parliamo della tua attività', '/#contatti'],
      ['info@rush-ai.it', 'mailto:info@rush-ai.it'],
    ],
  ],
];

/* Chrome condivisa da tutte le pagine del blog (post, indice, categoria):
   stessa Nav/Footer del sito principale, con i link riscritti come
   percorsi assoluti perché qui siamo su un documento diverso da index.html. */
export default function BlogChrome({ children }) {
  useEffect(releasePrerender, []);
  return (
    <div className="site-shell is-visible" id="blog-top">
      <Nav links={BLOG_NAV_LINKS} homeHref="/" contactHref="/#contatti" contactLabel="Parliamone" />
      <main className="blog-main">{children}</main>
      <Fab page="blog" />
      <ThemeSwitch />
      <Footer columns={BLOG_FOOTER_COLUMNS} homeHref="/" />
    </div>
  );
}
