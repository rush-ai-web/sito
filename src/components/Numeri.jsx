import { TrendingUp } from 'lucide-react';
import { Section, Head } from './ui';
import EsitiShowcase from './EsitiShowcase';

export default function Numeri() {
  return (
    <Section id="numeri" large>
      <div className="results-section">
        <Head
          className="head--wide-summary"
          icon={TrendingUp}
          label="Risultati"
          title={<>MENO TEMPO A RINCORRERE DATI, PIÙ SPAZIO PER GUIDARE L’ATTIVITÀ</>}
          sub="Tempo recuperato, meno inserimenti manuali e informazioni più accessibili: il valore della centralizzazione si misura nel lavoro di ogni giorno."
        />
        <EsitiShowcase />
      </div>
    </Section>
  );
}
