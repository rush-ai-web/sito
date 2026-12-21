# Piattaforme già collegate a Claude

Serve a non riscoprire ogni volta cosa c'è. Questi collegamenti **non stanno
nel repository**: vivono sull'account Claude e sull'ambiente cloud della
sessione. Valgono quindi in ogni chat e in ogni sessione aperta con lo stesso
account, senza rifare niente e senza chiavi da inserire a mano.

Nel repository non c'è e non deve finire nessuna chiave: in git resterebbe
per sempre nello storico.

## Immagini: Pollinations

**Le immagini (copertine degli articoli comprese) si generano con
Pollinations**, non con Canva. La chiave API è salvata come *network secret*
sull'ambiente cloud della sessione: il proxy la mette da solo
nell'intestazione `Authorization`, quindi basta chiamare l'indirizzo.

Indirizzo che funziona, verificato:

```
https://gen.pollinations.ai/image/<descrizione-in-urlencode>?width=1600&height=900
```

Risponde `200` con un `image/jpeg` da salvare direttamente su file.

Due cose da sapere, imparate sbagliando:

- **`image.pollinations.ai/prompt/...` non va usato**: su quell'indirizzo la
  chiave non viene applicata e risponde `402 FREE_LIMIT` ("1 immagine ogni 45
  secondi"). L'indirizzo buono è `gen.pollinations.ai/image/...`.
- La chiave è salvata **solo sull'ambiente "Default"**. L'altro ambiente
  (`rush-ai-sito`) non ha nessun secret e lascia passare solo Unsplash: una
  sessione aperta lì **non** riesce a generare immagini. Se serve, la chiave
  va aggiunta anche a quell'ambiente dalle impostazioni.

Le regole su come devono essere le copertine (scena, distinzione dalle altre,
testo alternativo, misure) stanno in
[`content/BLOG-STYLE.md`](../content/BLOG-STYLE.md).

## Indicizzazione nuovi articoli: IndexNow

**Non è un collegamento con chiave**: la "chiave" IndexNow non è un segreto,
è un file pubblico che dimostra che chi invia la segnalazione è lo stesso
sito (`public/f08ef46e92e0d7c63bbb686d2d9660f4.txt`, committato, pubblicato
anche come `https://rush-ai.it/f08ef46e92e0d7c63bbb686d2d9660f4.txt`). Sta
già nel repo, non serve ricollegare né chiedere credenziali.

Dopo aver pubblicato e verificato dal vivo un articolo nuovo o modificato:

```
node scripts/indexnow.mjs --post <slug-articolo>
```

Avvisa **Bing, Yandex e gli altri motori IndexNow** (non Google, che non
partecipa al protocollo) che quella pagina è cambiata, invece di aspettare
che la trovino da soli. Per Google l'unico canale resta la sitemap, che la
build rigenera già da sola: l'indicizzazione effettiva (diversa dalla sola
scoperta dell'URL) resta sempre una decisione di Google, richiesta a mano
da Search Console quando serve dare una spinta.

Nota: il plugin SEO installato contiene una skill `seo-image-gen` che usa
Gemini e **non** è collegata, per scelta (vedi `SEO-API-SETUP.md`).

## Le altre piattaforme collegate

| Piattaforma | Serve a |
|---|---|
| Canva | progetti grafici, montaggi ed export (PNG/JPG/PDF) — **non** per generare le immagini |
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

- Per i connettori (Canva, Drive, Gmail…): lo strumento `ListConnectors` li
  elenca con lo stato aggiornato. Se risulta `connected: true` e
  `enabledInChat: true`, è pronto all'uso.
- Per le chiavi tipo Pollinations: `get_environment` mostra l'ambiente della
  sessione, gli indirizzi permessi e i *nomi* dei secret salvati (mai i
  valori).

I connettori si aggiungono o si tolgono dalle impostazioni su claude.ai; le
chiavi si aggiungono all'ambiente cloud, non qui dentro.
