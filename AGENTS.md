# Rush: istruzioni per le modifiche

Per qualsiasi creazione, generazione o modifica di articoli, leggere e applicare
[content/BLOG-STYLE.md](content/BLOG-STYLE.md). Le regole valgono per l'intero blog,
non soltanto per gli articoli già presenti. Mantenere aggiornati il componente
condiviso, le verifiche di build e la guida quando l'utente cambia queste regole.

Dopo i controlli, pubblicare su `main` e verificare GitHub Pages e il sito live,
come autorizzato dall'utente. Il build in `docs/` deve essere incluso nel commit.

Quando un articolo del blog è nuovo o cambia URL/categoria, dopo averlo verificato
dal vivo lanciare anche `node scripts/indexnow.mjs --post <slug-articolo>`: avvisa
Bing/Yandex (protocollo IndexNow) della novità invece di aspettare che la scoprano
da soli. Google non partecipa a IndexNow: per lui la sitemap (già rigenerata da sola
a ogni build) resta l'unico canale, e l'indicizzazione vera e propria è sempre
una decisione di Google, non qualcosa che si possa forzare dall'esterno.

Le piattaforme già collegate (fra cui **Pollinations**, che è quella per
generare le immagini) sono elencate in
[.claude/COLLEGAMENTI.md](.claude/COLLEGAMENTI.md): valgono in ogni sessione,
non serve ricollegare né inserire chiavi. Nessuna chiave API va nel repository.
