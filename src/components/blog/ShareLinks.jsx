import { useState } from 'react';
import { Instagram, MessageCircle, Linkedin, Facebook, Link2, Check } from 'lucide-react';

export default function ShareLinks({ url, title }) {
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
    <div className="blog-article__share">
      <button type="button" className="blog-article__share-btn" onClick={shareInstagram} aria-label="Condividi su Instagram">
        <Instagram size={16} strokeWidth={2} />
      </button>
      <a
        className="blog-article__share-btn"
        href={`https://wa.me/?text=${encText}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Condividi su WhatsApp"
      >
        <MessageCircle size={16} strokeWidth={2} />
      </a>
      <a
        className="blog-article__share-btn"
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Condividi su LinkedIn"
      >
        <Linkedin size={16} strokeWidth={2} />
      </a>
      <a
        className="blog-article__share-btn"
        href={`https://www.facebook.com/sharer/sharer.php?u=${enc}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Condividi su Facebook"
      >
        <Facebook size={16} strokeWidth={2} />
      </a>
      <button type="button" className="blog-article__share-btn" onClick={copyLink} aria-label="Copia link">
        {copied ? <Check size={16} strokeWidth={2} /> : <Link2 size={16} strokeWidth={2} />}
      </button>
    </div>
  );
}
