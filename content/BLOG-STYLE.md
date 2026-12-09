# Articoli Rush

Ogni articolo richiede `intro` nel frontmatter: una breve introduzione specifica,
con il font del corpo e al massimo due righe su desktop. Controllare il risultato
nel browser; non troncare il testo per farlo entrare.

Definire almeno due elementi in `ctas`, ciascuno con `question` e `text` pertinenti
al contenuto. Inserire `<!-- rush:cta:0 -->`, `<!-- rush:cta:1 -->`, ecc. tra blocchi
completi del Markdown, nei punti coerenti con la domanda. Il componente condiviso
gestisce marchio monocromatico, pulsante contatti, temi e movimento ridotto.

Le infografiche spiegano un concetto del paragrafo immediatamente precedente:
usare `figure.article-concept`, un `figcaption` breve e un flusso semplice con
icone o emoji. Evitare statistiche senza fonte e numeri commerciali decorativi.
Separare sempre gli schemi dalle immagini con testo editoriale pertinente.

Dopo le modifiche: `npm test` e `npm run build`, includendo `docs/` nel commit.
Verificare entrambi i temi e mobile; su desktop indice e condivisione hanno
il centro alla stessa altezza della finestra.
