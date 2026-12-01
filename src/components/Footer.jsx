import { useThemeValue } from '../lib/hooks';

const COLONNE = [
  [
    'Cosa facciamo',
    [
      ['Centralizzazione operativa', '#prodotto'],
      ['Automazioni', '#prodotto'],
    ],
  ],
  [
    'Azienda',
    [
      ['Come lavoriamo', '#metodo'],
      ['Perché RUSH', '#confronto'],
      ['Blog', '/blog/'],
    ],
  ],
  [
    'Contatti',
    [
      ['Parliamo della tua attività', '#contatti'],
      ['info@rush-ai.it', 'mailto:info@rush-ai.it'],
    ],
  ],
];

export default function Footer({ logoVariant = 'default', columns = COLONNE, homeHref = '#home' }) {
  const theme = useThemeValue();
  const isRisto = logoVariant === 'ristorazione';
  const logoSrc = isRisto
    ? theme === 'dark' ? './rush-logo-orange-dark.webp' : './rush-logo-orange.webp'
    : theme === 'dark' ? './rush-logo-dark.png' : './rush-logo.png';
  const logoSrcSet = isRisto
    ? theme === 'dark'
      ? './rush-logo-orange-dark-192.webp 192w, ./rush-logo-orange-dark-320.webp 320w, ./rush-logo-orange-dark.webp 800w'
      : './rush-logo-orange-192.webp 192w, ./rush-logo-orange-320.webp 320w, ./rush-logo-orange.webp 800w'
    : theme === 'dark'
      ? './rush-logo-dark-192.png 192w, ./rush-logo-dark-320.png 320w, ./rush-logo-dark.png 800w'
      : './rush-logo-192.png 192w, ./rush-logo-320.png 320w, ./rush-logo.png 800w';

  return (
    <footer
      className="footer h-card"
      data-tone="light"
      itemScope
      itemType="https://schema.org/Organization"
    >
      <meta className="p-name" itemProp="name" content="Rush" />
      <link className="u-url" itemProp="url" href="https://rush-ai.it/" />
      <link
        className="u-logo"
        itemProp="logo"
        href="https://rush-ai.it/favicon.png"
      />
      <meta itemProp="email" content="info@rush-ai.it" />
      <div className="wrap">
        <div className="footer__grid">
          <div>
            <a
              href={homeHref}
              className="footer__brand"
              rel="home"
              aria-label="Rush, torna all'inizio"
            >
              <img src={logoSrc} srcSet={logoSrcSet} sizes="112px" alt="Logo Rush" width="800" height="200" loading="lazy" className="footer__logo u-logo" itemProp="logo" />
            </a>
            <p
              className="t-small p-note"
              itemProp="description"
              style={{ marginTop: 16, maxWidth: 320 }}
            >
              RUSH è il centralizzatore operativo intelligente che collega i tuoi strumenti, riunisce i dati e semplifica il lavoro di ogni reparto.
            </p>
          </div>

          {columns.map(([titolo, voci]) => (
            <div className="footer__col" key={titolo}>
              <h3>{titolo}</h3>
              {voci.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className={href.startsWith('mailto:') ? 'u-email' : undefined}
                >
                  {label}
                </a>
              ))}
            </div>
          ))}
        </div>

        <div className="footer__base">
          <span suppressHydrationWarning>{`© ${new Date().getFullYear()} Rush. Tutti i diritti riservati.`}</span>
          <span style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
            <a href="./privacy.html" title="Privacy Policy">
              Privacy Policy
            </a>
            <a href="./cookie-policy.html" title="Cookie Policy">
              Cookie Policy
            </a>
            <a href="./termini.html" title="Termini e Condizioni">
              Termini e Condizioni
            </a>
            <button
              onClick={() => window.rushReopenConsent?.()}
              style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', font: 'inherit', color: 'inherit' }}
            >
              Gestisci i cookie
            </button>
          </span>
        </div>

        {/* logo gigante, sfumato verso il basso */}
        <span className="wordmark" aria-hidden="true">
          <img src={logoSrc} srcSet={logoSrcSet} sizes="(max-width: 1160px) 100vw, 1120px" alt={isRisto ? 'Rush Ristorazione' : 'Rush'} width="800" height="200" loading="lazy" className="wordmark__logo" />
        </span>
      </div>
    </footer>
  );
}
