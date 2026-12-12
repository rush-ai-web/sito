import { useState } from 'react';
import { Instagram, Linkedin, Facebook, Link2, Check } from 'lucide-react';

function WhatsAppIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width={16} height={16} fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.472 14.382c-.297-.149-1.758-.868-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12.002 0C5.373 0 0 5.373 0 12c0 2.125.555 4.195 1.605 6.03L0 24l6.15-1.605A11.952 11.952 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.993c-1.95 0-3.853-.52-5.52-1.505l-.395-.233-4.106 1.072 1.095-4.004-.256-.414A9.956 9.956 0 0 1 2.001 12c0-5.52 4.483-10.004 9.999-10.004 5.52 0 10.004 4.483 10.004 10.004 0 5.517-4.484 9.993-10.004 9.993z" />
    </svg>
  );
}

export default function ShareLinks({ url, title, className = '' }) {
  const [copied, setCopied] = useState(false);
  const enc = encodeURIComponent(url);
  const encText = encodeURIComponent(`${title} ${url}`);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard non disponibile: il link resta copiabile a mano dalla barra indirizzi */
    }
  }

  // Instagram non ha un endpoint web per condividere un link esterno:
  // l'unico modo reale è il pannello di condivisione nativo del sistema
  // (dove Instagram compare come opzione su mobile). Se non è disponibile
  // (desktop), ripiega sulla copia del link.
  async function shareInstagram() {
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        return; // condivisione annullata dall'utente: nessun fallback necessario
      }
    }
    copyLink();
  }

  return (
    <div className={`blog-article__share ${className}`.trim()}>
      <button type="button" className="blog-article__share-btn" onClick={copyLink} aria-label="Copia link">
        {copied ? <Check size={16} strokeWidth={2} /> : <Link2 size={16} strokeWidth={2} />}
      </button>
      <a
        className="blog-article__share-btn blog-article__share-btn--whatsapp"
        href={`https://wa.me/?text=${encText}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Condividi su WhatsApp"
      >
        <WhatsAppIcon />
      </a>
      <a
        className="blog-article__share-btn blog-article__share-btn--linkedin"
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Condividi su LinkedIn"
      >
        <Linkedin size={16} strokeWidth={2} />
      </a>
      <a
        className="blog-article__share-btn blog-article__share-btn--facebook"
        href={`https://www.facebook.com/sharer/sharer.php?u=${enc}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Condividi su Facebook"
      >
        <Facebook size={16} strokeWidth={2} />
      </a>
      <button
        type="button"
        className="blog-article__share-btn blog-article__share-btn--instagram"
        onClick={shareInstagram}
        aria-label="Condividi su Instagram"
      >
        <Instagram size={16} strokeWidth={2} />
      </button>
    </div>
  );
}
