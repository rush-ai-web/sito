import { motion } from 'framer-motion';
import {
  UtensilsCrossed,
  Factory,
  Truck,
  Store,
  Stethoscope,
  HardHat,
  Scissors,
} from 'lucide-react';
import { Head } from './ui';
import { useAnimationActivity, useIsMobile } from '../lib/hooks';
import { useReducedMotion } from '../lib/preferences';

const SETTORI = [
  { icon: UtensilsCrossed, label: 'Ristorazione' },
  { icon: Factory, label: 'Produzione' },
  { icon: Truck, label: 'Logistica' },
  { icon: Store, label: 'Negozi' },
  { icon: Stethoscope, label: 'Studi medici' },
  { icon: HardHat, label: 'Edilizia' },
  { icon: Scissors, label: 'Artigianato' },
];

/* Nastro continuo: due copie identiche che scorrono, così il ciclo non ha
   mai un salto visibile. Il loop parte solo a idratazione conclusa: se
   partisse subito, mentre le entrate vengono saltate Motion lo chiuderebbe
   di colpo sull'ultimo frame e resterebbe fermo (stesso motivo per cui gli
   altri loop decorativi del sito usano useAnimationActivity). */
export default function Settori() {
  const reduce = useReducedMotion();
  const [stripRef, active] = useAnimationActivity();
  const isMobile = useIsMobile();
  const loop = !reduce && active;
  const duration = isMobile ? 21 : 34;

  return (
    <section data-tone="light" className="section section--strip">
      <div className="wrap">
        <Head
          title="Costruiamo sistemi operativi per"
          className="head--settori"
        />
      </div>

      <div className="marquee" ref={stripRef}>
        <motion.div
          className="marquee__track"
          animate={loop ? { x: ['0%', '-50%'] } : { x: '0%' }}
          transition={loop ? { duration, ease: 'linear', repeat: Infinity } : { duration: 0 }}
        >
          {[0, 1].map((copy) =>
            SETTORI.map(({ icon: Icon, label }) => (
              <span className="sector-chip" key={`${copy}-${label}`} aria-hidden={copy === 1}>
                <span className="sector-chip__ic">
                  <Icon size={13} strokeWidth={2.1} />
                </span>
                {label}
              </span>
            ))
          )}
        </motion.div>
      </div>
    </section>
  );
}
