import { readFile } from 'node:fs/promises';

/* Dimensioni reali di un'immagine, lette dall'intestazione del file.
   Servono a scrivere width/height sul tag <img>: così il browser sa che
   spazio riservare PRIMA di scaricare la foto. Due vantaggi: la pagina
   non sobbalza mentre si carica, e lo script che calcola il viaggio
   della copertina puo' misurarla gia' durante la lettura dell'HTML. */
export async function imageSize(publicPath) {
  if (!publicPath || !publicPath.startsWith('/')) return null;
  let bytes;
  try {
    bytes = await readFile(`public${publicPath}`);
  } catch {
    return null;
  }

  // PNG: larghezza e altezza stanno nel primo chunk, a offset fisso
  if (bytes.length > 24 && bytes.toString('ascii', 1, 4) === 'PNG') {
    return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
  }

  // JPEG: si scorrono i segmenti fino a uno "start of frame" (0xC0-0xCF,
  // esclusi 0xC4/0xC8/0xCC che sono tabelle, non fotogrammi)
  if (bytes[0] === 0xff && bytes[1] === 0xd8) {
    let i = 2;
    while (i + 9 < bytes.length) {
      if (bytes[i] !== 0xff) {
        i += 1;
        continue;
      }
      const marker = bytes[i + 1];
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
        return { height: bytes.readUInt16BE(i + 5), width: bytes.readUInt16BE(i + 7) };
      }
      const length = bytes.readUInt16BE(i + 2);
      if (length < 2) return null;
      i += 2 + length;
    }
  }

  return null;
}
