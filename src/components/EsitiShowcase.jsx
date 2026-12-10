import { useEffect, useState } from 'react';
import { Check, Pause, Play, Sparkles } from 'lucide-react';
import { useAnimationActivity } from '../lib/hooks';
import { useReducedMotion } from '../lib/preferences';
import { getResultsFrame } from '../lib/resultsTimeline';

// Un esempio illustrativo, senza dati o risultati attribuiti a un cliente.
const STEPS = [
  { title: 'Collega', detail: 'dati e strumenti', result: 'Informazioni degli strumenti collegate' },
  { title: 'Organizza', detail: 'lavoro e reparti', result: 'Attività organizzate per reparto' },
  { title: 'Monitora', detail: 'scadenze e scorte', result: 'Scorte da verificare individuate' },
  { title: 'Automatizza', detail: 'i passaggi ripetitivi', result: 'Passaggi ripetitivi semplificati' },
  { title: 'Analizza', detail: 'i dati con l’AI', result: 'Informazioni pronte da approfondire' },
];

const STEP_PHASE_MS = 1400;

export default function EsitiShowcase() {
  const [ref, inView] = useAnimationActivity();
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [phase, setPhase] = useState(0);
  const running = inView && !reduce && !paused;
  const { active, rotation, states } = getResultsFrame(phase, STEPS.length, reduce);

  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setInterval(() => {
      setPhase((current) => current + 1);
    }, STEP_PHASE_MS);
    return () => window.clearInterval(timer);
  }, [running]);

  return (
    <div className="results-demo" ref={ref} data-motion-active={running}>
      <div className="results-demo__orbit" aria-label="Le attività che Rush può aiutarti a gestire">
        <div className="results-demo__ring" aria-hidden="true">
          <span className="results-demo__orbit-dot" style={{ transform: `rotate(${rotation}deg)` }} />
        </div>
        <div className="results-demo__core">
          <img className="results-demo__mark results-demo__mark--light" src="/rush-mark-on-dark.png" width="48" height="48" alt="Marchio Rush" aria-hidden="true" />
          <img className="results-demo__mark results-demo__mark--dark" src="/rush-mark.png" width="48" height="48" alt="Marchio Rush" aria-hidden="true" />
          <span>Rush AI</span>
        </div>
        {STEPS.map((step, index) => (
          <div className={`results-demo__node results-demo__node--${index + 1}${!reduce && active === index ? ' is-active' : ''}`} key={step.title}>
            <strong>{step.title}</strong>
            <span>{step.detail}</span>
          </div>
        ))}
      </div>

      <div className="results-demo__panel">
        <div className="results-demo__panel-head">
          <div className="results-demo__panel-title">
            <span className="results-demo__panel-icon"><Sparkles size={16} aria-hidden="true" /></span>
            <div><strong>Il lavoro, più chiaro</strong><span>Un esempio con Rush AI</span></div>
          </div>
          {!reduce && (
            <button type="button" className="results-demo__pause" onClick={() => setPaused((value) => !value)} aria-label={paused ? 'Riprendi animazione' : 'Metti in pausa animazione'}>
              {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
            </button>
          )}
        </div>
        <p className="results-demo__prompt">Cosa succede quando i tuoi strumenti lavorano insieme?</p>
        <ol className="results-demo__outcomes">
          {STEPS.map((step, index) => {
            const done = states[index] === 'done';
            const loading = states[index] === 'loading';
            return (
              <li key={step.title} className={`results-demo__outcome${done ? ' is-done' : ''}${loading ? ' is-loading' : ''}`}>
                <span className="results-demo__status" aria-hidden="true">
                  {done ? <Check size={15} strokeWidth={2.5} /> : <span className="results-demo__status-dot" />}
                </span>
                <span>{step.result}</span>
              </li>
            );
          })}
        </ol>
        <p className="results-demo__note">Esempio illustrativo. Dati, collegamenti e funzioni dipendono dal progetto.</p>
      </div>
    </div>
  );
}
