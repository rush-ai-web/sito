import { motion } from 'framer-motion';
import {
  Boxes,
  UtensilsCrossed,
  Factory,
  Truck,
  Store,
  Stethoscope,
  HardHat,
  Building2,
  Scissors,
} from 'lucide-react';
import { Head } from './ui';
import { useAnimationActivity } from '../lib/hooks';
import { useReducedMotion } from '../lib/preferences';

const SETTORI = [
  { icon: UtensilsCrossed, label: 'Ristorazione' },
  { icon: Factory, label: 'Produzione' },
  { icon: Truck, label: 'Logistica' },
  { icon: Store, label: 'Retail' },
  { icon: Stethoscope, label: 'Studi medici' },
  { icon: HardHat, label: 'Edilizia' },
  { icon: Building2, label: 'Servizi' },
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
  const loop = !reduce && active;

  return (
    <section data-tone="light" className="section section--strip">
      <div className="wrap">
        <Head
          icon={Boxes}
          label="I settori"
          title="Costruiamo sistemi operativi per"
          className="head--settori"
        />
      </div>

      <div className="marquee" ref={stripRef}>
        <motion.div
          className="marquee__track"
          animate={loop ? { x: ['0%', '-50%'] } : { x: '0%' }}
          transition={loop ? { duration: 34, ease: 'linear', repeat: Infinity } : { duration: 0 }}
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
