import { UtensilsCrossed, Factory, Truck, Store, Stethoscope, HardHat, Building2, Scissors, Layers } from 'lucide-react';

/* Stessa tassonomia di Settori.jsx, più "generale" per i contenuti
   trasversali (non legati a un singolo settore). Usata dai tag/categoria
   degli articoli del blog. */
export const SECTORS = [
  { slug: 'generale', label: 'Generale', icon: Layers },
  { slug: 'ristorazione', label: 'Ristorazione', icon: UtensilsCrossed },
  { slug: 'produzione', label: 'Produzione', icon: Factory },
  { slug: 'logistica', label: 'Logistica', icon: Truck },
  { slug: 'retail', label: 'Retail', icon: Store },
  { slug: 'studi-medici', label: 'Studi medici', icon: Stethoscope },
  { slug: 'edilizia', label: 'Edilizia', icon: HardHat },
  { slug: 'servizi', label: 'Servizi', icon: Building2 },
  { slug: 'artigianato', label: 'Artigianato', icon: Scissors },
];

export function sectorBySlug(slug) {
  return SECTORS.find((s) => s.slug === slug) || SECTORS[0];
}
