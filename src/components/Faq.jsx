import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HelpCircle, Plus } from 'lucide-react';
import { Section, Head } from './ui';
import { EASE_MODAL } from '../lib/motion';

/* Categorie FAQ rielaborate sul contesto Rush */
const CATEGORIES = {
  prodotto: 'Il prodotto',
  processo: 'Come lavoriamo',
  costi: 'Costi e supporto',
  tecnologia: 'AI e tecnologia',
};

export const FAQ_DATA = {
  prodotto: [
    {
      q: 'RUSH è un gestionale?',
      a: 'RUSH è un centralizzatore operativo intelligente. Collega i gestionali e gli strumenti già in uso, riunisce i loro dati e organizza i flussi di lavoro in un unico ambiente per i diversi reparti della tua attività.',
    },
    {
      q: 'Devo cambiare i gestionali che uso già?',
      a: 'RUSH nasce per collegarsi agli strumenti che utilizzi. Durante l’analisi verifichiamo le integrazioni disponibili e definiamo quali dati e processi portare nel tuo centro operativo.',
    },
    {
      q: 'Posso aggiungere funzionalità in seguito?',
      a: 'Sì. Puoi ampliare il progetto con nuovi reparti, collegamenti e automazioni. Definiamo insieme il perimetro e il costo delle nuove funzioni.',
    },
    {
      q: 'Posso usare RUSH anche da smartphone?',
      a: 'Sì, RUSH è utilizzabile da desktop e da mobile, per consultare le informazioni e seguire il lavoro anche quando sei fuori sede.',
    },
  ],
  processo: [
    {
      q: 'Quanto tempo ci vuole per partire?',
      a: "Un primo modulo operativo è pronto in massimo 8 settimane dall'analisi. Non aspetti mesi prima di vedere qualcosa: rilasciamo per moduli, così cominci ad usare il sistema mentre il resto si costruisce.",
    },
    {
      q: 'Come funziona la fase di analisi?',
      a: "Passiamo del tempo con te e con chi userà il sistema ogni giorno. Guardiamo come lavorate oggi, dove perdete tempo, quali dati non tornano. Da lì definiamo insieme le priorità e i moduli.",
    },
    {
      q: 'Dovete stravolgere i miei processi?',
      a: "No, l'opposto. Il software si adatta ai processi che funzionano già. Se qualcosa oggi ti costa tempo, lo mettiamo sul tavolo e decidiamo insieme se cambiare il processo o costruire l'automazione.",
    },
    {
      q: 'Chi lavora sul progetto?',
      a: "Un referente unico che conosce il tuo progetto dall'inizio, affiancato da chi scrive il codice e da chi conosce il tuo settore. Non passi mai da account manager diversi ad ogni telefonata.",
    },
  ],
  costi: [
    {
      q: 'Come funziona il costo del sistema?',
      a: "Canone mensile fisso per tutto quello che è incluso nel progetto concordato: uso, hosting, aggiornamenti e supporto. Nessun rincaro a sorpresa su ciò che è già incluso — automazioni avanzate o integrazioni aggiuntive restano sempre su un preventivo separato, mai un costo che scopri dopo.",
    },
    {
      q: 'Il canone sale ogni anno?',
      a: "No. Il prezzo che concordiamo resta quello, non c'è un listino annuo che ti trascina in un piano più costoso solo perché sei cresciuto.",
    },
    {
      q: 'Che tipo di supporto è incluso?',
      a: "Supporto continuo via chat ed email con tempi di risposta impegnativi, sessioni periodiche per raccogliere feedback e piccoli aggiustamenti gratuiti. Non chiami un call center: parli direttamente con chi ha costruito il tuo sistema.",
    },
    {
      q: "Posso vedere una demo prima di decidere?",
      a: "Sì. Fissiamo una call di 30 minuti in cui ti mostriamo il sistema in azione su un caso di esempio del tuo settore, e capiamo insieme se ha senso proseguire con un'analisi. Zero impegno.",
    },
  ],
  tecnologia: [
    {
      q: "L'AI cosa fa esattamente nel sistema?",
      a: "Legge i tuoi dati e risponde con numeri veri: 'chi mi ha alzato i prezzi', 'quali clienti stanno rallentando', 'quanto ho perso su questo articolo'. Non è un chatbot appiccicato - è agganciato al database del tuo sistema.",
    },
    {
      q: "I miei dati sono al sicuro?",
      a: "Sì. Hosting su datacenter europei conformi GDPR, backup automatici, cifratura in transito e a riposo, controlli di accesso per ruolo. I dati sono i tuoi: puoi esportarli sempre, in qualsiasi momento.",
    },
    {
      q: "Vi integrate con i servizi che uso già?",
      a: "Sì. Fatturazione elettronica (SDI), banca, POS, e-commerce, corrieri, piattaforme di pagamento, CRM esterni - praticamente qualsiasi cosa esponga API o file. Se un'integrazione non esiste, la costruiamo.",
    },
    {
      q: 'E se in futuro voglio cambiare fornitore?',
      a: "I dati sono tuoi e ti restano, esportabili in formati aperti (CSV, JSON, dump SQL). Nessun lock-in: se un giorno decidi di andare altrove, non blocchiamo nulla.",
    },
  ],
};

import ReadableFaq from './ReadableFaq';
export default function Faq() { return <ReadableFaq data={FAQ_DATA} categories={CATEGORIES} />; }

export function LegacyFaq() {
  const cats = Object.keys(CATEGORIES);
  const [sel, setSel] = useState(cats[0]);

  return (
    <Section id="faq" large className="faq-sec">
      <Head
        className="head--faq-home"
        icon={HelpCircle}
        label="Domande frequenti"
        title={<>CAPIAMO COSA PUÒ CAMBIARE NELLA TUA ATTIVITÀ</>}
        sub="Dagli strumenti che usi già ai primi passi con RUSH: qui trovi le risposte da cui partire."
      />

      <div className="faq-tabs" role="tablist" aria-label="Categorie">
        {cats.map((k) => {
          const isSel = sel === k;
          return (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={isSel}
              onClick={() => setSel(k)}
              className={`faq-tab${isSel ? ' is-sel' : ''}`}
            >
              <AnimatePresence>
                {isSel && (
                  <motion.span
                    className="faq-tab__bg"
                    layoutId="faq-tab-bg"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: EASE_MODAL }}
                  />
                )}
              </AnimatePresence>
              <span className="faq-tab__t">{CATEGORIES[k]}</span>
            </button>
          );
        })}
      </div>

      <div className="faq-list">
        <AnimatePresence mode="wait">
          <motion.div
            key={sel}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.35, ease: EASE_MODAL }}
            className="faq-list__inner"
          >
            {FAQ_DATA[sel].map((item, i) => (
              <FaqItem key={i} q={item.q} a={item.a} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </Section>
  );
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`faq-item${open ? ' is-open' : ''}`}>
      <button
        type="button"
        className="faq-item__head"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span className="faq-item__q">{q}</span>
        <motion.span
          className="faq-item__ic"
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.24, ease: EASE_MODAL }}
        >
          <Plus size={20} strokeWidth={2.2} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="faq-item__body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_MODAL }}
          >
            <p className="faq-item__a">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
