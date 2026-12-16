import { Entrance } from './Entrance';
import { Fragment, useRef } from 'react';
import { useCardGlow } from '../lib/useCardGlow';
import { useReducedMotion } from '../lib/preferences';
import { Layers, Blocks, BarChart3, CalendarClock, Sparkles, Plug, Wallet, Boxes, Users, Receipt } from 'lucide-react';
import { Section, Head, IconTile } from './ui';
import { EASE_MODAL } from '../lib/motion';
import { usePuntiniSuTracciato } from '../lib/pathDots';

const inViewOnce = { once: true, amount: 0.3 };

/* ------------------------------------------------------------
   Cosa costruiamo - bento animato.
   Cinque tessere in stile "feature grid": intestazione con icona,
   testo, e in basso una piccola scena SVG che vive in loop. Il
   bordo si illumina in accento seguendo il puntatore (glow che
   traccia il cursore), come nel tema di riferimento - ma con i
   token, le icone e i colori del sito.
   Tutte le animazioni si spengono in prefers-reduced-motion.
   ------------------------------------------------------------ */

function BuildCard({ icon, title, desc, accent = false, wide = false, children }) {
  const [ref, onMove] = useCardGlow();

  return (
    <Entrance as="div"
      ref={ref}
      onPointerMove={onMove}
      className={`buildcard card card--lg card--glow ${accent ? 'card--glow-accent buildcard--accent' : ''} ${
        wide ? 'buildcard--wide' : ''
      }`}
      initial={{ opacity: 0, transform: 'translateY(24px)' }}
      whileInView={{ opacity: 1, transform: 'none' }}
      viewport={inViewOnce}
      transition={{ duration: 0.6, ease: EASE_MODAL }}
    >
      <span className="buildcard__edge" aria-hidden="true" />
      <span className="buildcard__wash" aria-hidden="true" />
      <div className="buildcard__body">
        <div className="buildcard__head">
          <IconTile icon={icon} size="sm" accent={accent} />
          <h3 className="t-card">{title}</h3>
        </div>
        <p className="t-body buildcard__desc">{desc}</p>
      </div>
      <div className="buildcard__viz" aria-hidden="true">
        {children}
      </div>
    </Entrance>
  );
}

/* riga SVG che si disegna quando entra in viewport */
function DrawPath({ d, delay = 0, width = 1.5, dash, reduce, ...rest }) {
  return (
    <Entrance as="path"
      pathLength="1"
      style={{ strokeDasharray: 1 }}
      d={d}
      fill="none"
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={reduce ? false : { strokeDashoffset: 1, opacity: 0 }}
      whileInView={reduce ? undefined : { strokeDashoffset: 0, opacity: 1 }}
      viewport={inViewOnce}
      transition={{ duration: 0.9, ease: EASE_MODAL, delay }}
      {...rest}
    />
  );
}

/* ── A · Centro operativo su misura: i moduli che accendi tu ── */
const CFG = [
  { Icon: Wallet, name: 'Cassa' },
  { Icon: Boxes, name: 'Magazzino' },
  { Icon: Users, name: 'Personale' },
  { Icon: Receipt, name: 'Fatturazione' },
];

function VizModuli({ reduce }) {
  return (
    <div className="viz-cfg">
      {CFG.map(({ Icon, name }, i) => (
        <div className="viz-cfg__row" key={name}>
          <span className="viz-cfg__ic">
            <Icon size={15} strokeWidth={1.9} />
          </span>
          <span className="viz-cfg__name">{name}</span>
          <span className={`viz-cfg__tg ${reduce ? 'is-on' : ''}`}>
            <span
              className="viz-cfg__track"
              style={reduce ? undefined : { animationDelay: `${0.4 + i * 0.7}s` }}
            />
            <span
              className="viz-cfg__knob"
              style={reduce ? undefined : { animationDelay: `${0.4 + i * 0.7}s` }}
            />
          </span>
        </div>
      ))}
    </div>
  );
}

/* ── B · Dati reali: mini line-chart con dot che scorre ──
   Il puntino sta FUORI dall'SVG: vedi src/lib/pathDots.js. */
const DATI_VB_W = 302;
const DATI_VB_H = 158;
const DATI_PUNTINI = [{ path: 'datiLine', x0: 18, y0: 120 }];

function VizDati({ reduce }) {
  const line =
    'M18,120 C40,110 52,96 72,98 C92,100 104,116 126,110 C150,103 160,58 184,58 C210,58 220,80 240,74 C262,67 270,40 284,30';
  const area = `${line} L284,150 L18,150 Z`;
  const dotsRef = useRef(null);

  usePuntiniSuTracciato(dotsRef, DATI_PUNTINI, {
    w: DATI_VB_W,
    h: DATI_VB_H,
    prefisso: 'datiDot',
    attiva: !reduce,
  });

  return (
    <div className="viz-wrap">
    <svg className="viz" viewBox="0 0 302 158" fill="none">
      <defs>
        <linearGradient id="datiFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.18" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* gridlines */}
      {[42, 84, 126].map((y) => (
        <line key={y} x1="18" y1={y} x2="284" y2={y} stroke="var(--hairline)" strokeWidth="1" strokeDasharray="3 5" />
      ))}
      {/* area e linea restano sempre visibili: su iOS l'in-view puo' lasciare visibile solo il dot */}
      <path d={area} fill="url(#datiFill)" stroke="none" />
      <path
        id="datiLine"
        d={line}
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
      {/* dot che scorre: elemento HTML sopra il grafico, non SMIL */}
      {!reduce && (
        <div className="viz-dots" ref={dotsRef} aria-hidden="true">
          <span
            className="viz-dot-wrap"
            data-dot-wrap=""
            style={{ animationDuration: '3.6s', animationDelay: '1s' }}
          >
            <span
              className="viz-dot"
              style={{ left: `${(18 / DATI_VB_W) * 100}%`, top: `${(120 / DATI_VB_H) * 100}%`, width: `${(9.5 / DATI_VB_W) * 100}%` }}
            >
              <span className="viz-dot__in" />
            </span>
          </span>
        </div>
      )}
    </div>
  );
}

/* ── C · AI integrata: nodo centrale con anelli che respirano ── */
function VizAI({ reduce }) {
  const cx = 143, cy = 84;
  return (
    <svg className="viz viz--ai" viewBox="0 0 286 168" fill="none">
      {/* anelli concentrici che pulsano.
          Erano <animate> su r e opacity (SMIL): ogni fotogramma rifaceva il
          layout dell'intero SVG, anche fuori schermo. Ora lo stesso respiro
          e' una scala CSS, che la scheda grafica applica senza ridisegnare.
          Misurato: anelli + orbita costavano 91ms di CPU ogni 3 secondi.
          La scala non e' la stessa per i tre anelli perche' l'originale
          aggiungeva 8 unita' a tutti: 42/34, 58/50, 74/66. */}
      {[34, 50, 66].map((r, i) => (
        <circle key={r} cx={cx} cy={cy} r={r} fill="none"
          stroke="color-mix(in srgb, var(--accent) 40%, transparent)" strokeWidth="1"
          className={reduce ? undefined : 'viz-ai__ring'}
          opacity={reduce ? 0.5 : undefined}
          style={reduce ? undefined : { '--ring-scale': (r + 8) / r, animationDelay: `${i * 0.5}s` }}
        />
      ))}
      {/* dot in orbita: elemento SVG, ma mosso da una rotazione CSS invece
          che da <animateMotion>. Il puntino sta a 50 unita' sopra il centro
          e l'anello intero gira: stesso giro, stesso tempo. */}
      {!reduce && (
        <g className="viz-ai__orbit" style={{ transformOrigin: `${cx}px ${cy}px` }}>
          <circle cx={cx} cy={cy - 50} r="3.5" fill="var(--accent)" />
        </g>
      )}
      {/* alone + nodo centrale */}
      <circle cx={cx} cy={cy} r="30" fill="var(--accent-soft)" />
      <circle cx={cx} cy={cy} r="26" fill="var(--surface-top)" stroke="color-mix(in srgb, var(--accent) 45%, transparent)" strokeWidth="1.5" />
      <foreignObject x={cx - 16} y={cy - 16} width="32" height="32">
        <div className="viz-ai__ic"><Sparkles size={22} strokeWidth={1.8} /></div>
      </foreignObject>
    </svg>
  );
}

/* ── D · Automazioni end-to-end: l'AI programma i turni della
   settimana prossima. Griglia giorni × persone: i turni si posano
   da soli, giorno per giorno, in loop perpetuo. ── */
const TURNI_DAYS = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'];
const TURNI_ROWS = [
  { who: 'Sara', cells: [1, 0, 2, 0, 1, 0, 0] },
  { who: 'Luca', cells: [0, 2, 0, 1, 0, 2, 0] },
  { who: 'Emma', cells: [0, 1, 0, 2, 0, 1, 2] },
];

/* geometria della griglia (viewBox 520×150) */
const T = {
  gx: 66, // inizio colonne giorni
  colW: 63,
  headY: 20,
  rowY: 42, // primo centro riga
  rowH: 34,
  chipH: 20,
};

function VizTurni({ reduce }) {
  return (
    <svg className="viz viz--turni" viewBox="0 0 520 150" fill="none">
      {/* intestazione giorni */}
      {TURNI_DAYS.map((d, i) => (
        <text
          key={d + i}
          x={T.gx + i * T.colW + T.colW / 2}
          y={T.headY}
          className="viz-turni__day"
          textAnchor="middle"
        >
          {d}
        </text>
      ))}

      {TURNI_ROWS.map((r, ri) => {
        const cy = T.rowY + ri * T.rowH;
        return (
          <Fragment key={r.who}>
            {/* nome persona */}
            <text x={0} y={cy + 4} className="viz-turni__who">
              {r.who}
            </text>
            {/* slot vuoti (binario) */}
            {r.cells.map((c, ci) => (
              <rect
                key={`s${ci}`}
                x={T.gx + ci * T.colW + 5}
                y={cy - T.chipH / 2}
                width={T.colW - 10}
                height={T.chipH}
                rx="6"
                fill="none"
                stroke="var(--hairline)"
                strokeWidth="1"
                strokeDasharray="3 4"
              />
            ))}
            {/* turni che l'AI posa, in sequenza (giorno per giorno) */}
            {r.cells.map((c, ci) => {
              if (c === 0) return null;
              const begin = 0.3 + ci * 0.32 + ri * 0.1;
              const isEve = c === 2;
              return (
                <rect
                  key={`c${ci}`}
                  className={reduce ? undefined : 'viz-turni__chip'}
                  x={T.gx + ci * T.colW + 5}
                  y={cy - T.chipH / 2}
                  width={T.colW - 10}
                  height={T.chipH}
                  rx="6"
                  fill={isEve ? 'var(--accent)' : 'var(--accent-soft)'}
                  fillOpacity={isEve ? 0.9 : 1}
                  stroke="color-mix(in srgb, var(--accent) 45%, transparent)"
                  strokeWidth="1"
                  opacity={reduce ? 1 : 0}
                  style={{
                    transformBox: 'fill-box',
                    transformOrigin: 'center',
                    '--chip-delay': `${begin}s`,
                  }}
                />
              );
            })}
          </Fragment>
        );
      })}
    </svg>
  );
}

/* ── E · Si collega: righe di integrazione con sync che pulsa ── */
const LINKS = [
  ['Fatturazione elettronica', 'SDI'],
  ['Sistemi di cassa', 'POS'],
  ['E-commerce e marketplace', 'API'],
  ['Banche e pagamenti', 'PSD2'],
];

function VizLink({ reduce }) {
  return (
    <div className="viz-links">
      {LINKS.map(([k, v], i) => (
        <div className="viz-link" key={v}>
          <span className="viz-link__dot" aria-hidden="true">
            <span className="viz-link__pulse" style={reduce ? undefined : { animationDelay: `${i * 0.6}s` }} />
          </span>
          <span className="viz-link__k">{k}</span>
          <span className="viz-link__v chip">{v}</span>
        </div>
      ))}
    </div>
  );
}

export default function Prodotto() {
  const reduce = useReducedMotion();

  return (
    <Section id="prodotto" grid large>
      <Head
        className="head--split-title head--prodotto-title"
        icon={Layers}
        label="Cosa puoi fare con RUSH"
        title={
          <>
            <span className="head-title-line">DIVERSI STRUMENTI DA COORDINARE,</span>{' '}
            <span className="head-title-line">UN UNICO CENTRO DA CUI FARLO</span>
          </>
        }
        sub={
          <>
            <strong>RUSH riunisce i dati dei tuoi strumenti e collega il lavoro dei reparti.</strong>{' '}
            Controlli l’attività, segui le priorità e semplifichi le operazioni quotidiane dallo stesso ambiente.
          </>
        }
      />

      <div className="build">
        <BuildCard
          icon={Blocks}
          title="Ogni reparto, nello stesso flusso"
          desc="Ordini, magazzino, documenti e personale: organizziamo le informazioni attorno ai tuoi processi. Ogni reparto accede ai dati utili al proprio lavoro, dentro un quadro condiviso."
        >
          <VizModuli reduce={reduce} />
        </BuildCard>

        <BuildCard
          icon={BarChart3}
          title="Vedi dove si forma il tuo margine"
          desc="Incassi, costi, scorte e scadenze riuniti in una vista operativa. Individui le variazioni da approfondire e capisci dove intervenire, senza ricostruire ogni volta i numeri."
        >
          <VizDati reduce={reduce} />
        </BuildCard>

        <BuildCard
          icon={Sparkles}
          title="Fai domande. Trova il prossimo passo"
          desc="L’AI legge i documenti, evidenzia anomalie e risponde sui dati collegati. Chiedi cosa sta cambiando, approfondisci le informazioni e valuta con lei le azioni da intraprendere."
          accent
        >
          <VizAI reduce={reduce} />
        </BuildCard>

        <BuildCard
          icon={CalendarClock}
          title="Il lavoro ripetitivo scorre da sé"
          desc="Registrazione dei documenti, pianificazione dei turni e avvisi sulle scorte: automatizziamo i passaggi concordati, seguendo le regole della tua attività. Il team recupera tempo da dedicare al lavoro."
          wide
        >
          <VizTurni reduce={reduce} />
        </BuildCard>

        <BuildCard
          icon={Plug}
          title="Parti dagli strumenti che usi già"
          desc="Cassa, e-commerce, fatturazione, banca e fornitori: verifichiamo le integrazioni disponibili e colleghiamo i dati al tuo centro operativo. Continui a valorizzare gli strumenti su cui hai già investito."
        >
          <VizLink reduce={reduce} />
        </BuildCard>
      </div>
    </Section>
  );
}
