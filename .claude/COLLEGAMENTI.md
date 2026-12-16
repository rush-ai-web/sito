# Piattaforme già collegate a Claude

Serve a non riscoprire ogni volta cosa c'è: questi collegamenti vivono
sull'**account Claude**, non nel repository. Valgono quindi in ogni chat e in
ogni sessione aperta con lo stesso account, senza rifare niente e senza
chiavi API da inserire.

Nel repository non c'è e non deve finire nessuna chiave: in git resterebbe
per sempre nello storico.

## Immagini: Canva

**Canva è la piattaforma collegata per generare e modificare immagini.**
È l'unica collegata che genera immagini.

Cosa si può fare, senza alcuna configurazione:

| Serve a | Strumento |
|---|---|
| Generare un'immagine da una descrizione | `generate-image` |
| Creare un progetto grafico (post, presentazione, grafica) | `create-design` |
| Aprire e leggere un progetto esistente | `read-design`, `search-designs` |
| Modificare un progetto | `edit-design-v2` |
| Scaricare il risultato come PNG, JPG o PDF | `export-design` |
| Caricare un'immagine presa da un indirizzo web | `upload-asset-from-url` |
| Scontornare un soggetto | `remove-background` |

Uso tipico per questo sito: le copertine degli articoli del blog. Le regole
su come devono essere (scena, distinzione dalle altre, alt, misure) stanno in
[`content/BLOG-STYLE.md`](../content/BLOG-STYLE.md).

Nota: il plugin SEO installato contiene anche una skill `seo-image-gen`, che
però usa Gemini e **non** è collegata, per scelta (vedi `SEO-API-SETUP.md`).
Per le immagini si usa Canva.

## Le altre piattaforme collegate

| Piattaforma | Serve a |
|---|---|
| Cloudflare | DNS, Worker e configurazione del dominio |
| Vercel | progetti e deploy |
| Supabase | database, autenticazione, storage |
| Google Drive | leggere e caricare file |
| Gmail | leggere e scrivere email |
| Google Calendar | agenda e appuntamenti |
| iubenda | cookie banner, privacy e termini |
| WPVibe | gestione di siti WordPress |

Non collegata al momento: **resend** (email transazionali) — risulta da
ricollegare.

## Come verificarlo da una sessione nuova

Lo strumento `ListConnectors` elenca tutto con lo stato aggiornato. Se una
piattaforma risulta `connected: true` e `enabledInChat: true`, è pronta
all'uso in quella sessione.

Le piattaforme si aggiungono, si ricollegano o si tolgono dalle impostazioni
dei connettori su claude.ai, non da qui.
