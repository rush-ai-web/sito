# Regole editoriali e visive degli articoli Rush

Queste regole valgono per **tutti** gli articoli, esistenti e futuri. Prima di
creare, aggiornare o generare un articolo, leggere questo file. Una nuova
indicazione dell'utente prevale sulle linee guida generiche delle skill.

## Introduzione, elenchi e titoli

- Nel tema chiaro, tutto il testo editoriale su fondo bianco o chiaro deve
  essere `#1c1c1c` o più scuro: titoli, corpo, introduzione, indice, metadati,
  didascalie, link e testi secondari. Non schiarire questi elementi con grigi
  o opacità. Distinguere le gerarchie con dimensione, peso e spaziatura.
  Conservare il contrasto inverso dei pulsanti e delle superfici colorate;
  questa regola non scurisce i testi del tema scuro.
- Nel tema scuro, i testi editoriali bianchi devono essere bianco puro
  `#ffffff`, inclusi titoli, introduzione, indice, didascalie, link e testi
  secondari. Non usare bianco sporco, grigi o opacità per schiarirli meno.
  I testi scuri sui pulsanti o sulle superfici chiare mantengono il proprio
  contrasto inverso.
- Lo sfondo di tutti gli articoli include la stessa grana statica della home:
  riusare `--grain-img`, dimensione `240px 240px`, opacità `0.2`, con variante
  automatica chiara/scura. La grana deve stare dietro ai contenuti e non
  sovrapporsi a testo, immagini o controlli né intercettare clic.
- Inserire `intro` nel frontmatter: testo specifico dell'articolo, tra titolo e
  copertina, con font, peso, stile e dimensione del corpo (17px / 1.7).
  Massimo due righe su desktop, senza troncamento; verificare nel browser.
- Se si annunciano un numero preciso di alternative, passi o criteri, mostrarli
  in un elenco numerato. Non comprimerli in una frase separata da virgole.
- Numerare gli H2 in ordine (`1.`, `2.`, ecc.). Quando l'articolo confronta tre
  alternative, i primi tre H2 devono corrispondere alle tre voci dell'elenco.
  Confronto finale e conclusioni proseguono la numerazione.
- Usare H3 per i veri approfondimenti di un H2, senza saltare livelli. Il parser
  li raccoglie come figli; l'indice li mostra in un gruppo apribile, utilizzabile
  anche da tastiera, che si apre quando una sottosezione diventa attiva.
- Indice a sinistra e condivisione a destra condividono il centro verticale
  della finestra su desktop. Con più spazio, l'indice si sposta verso il bordo
  sinistro; su tablet/mobile torna nel flusso della pagina.

## CTA contestuali

- Almeno due CTA in ogni articolo, ciascuna con una domanda pertinente e un
  breve paragrafo relativo al punto in cui viene inserita.
- Nel frontmatter definire `ctas`, con `question` e `text`. Nel Markdown inserire
  `<!-- rush:cta:0 -->`, `<!-- rush:cta:1 -->`, ecc. una volta ciascuno, fuori
  da blocchi HTML aperti. Il componente condiviso è `ArticleCta.jsx`.
- Usare uno sfondo con l'accento Rush e un'illuminazione leggera del bordo in
  loop. Animare soltanto l'opacità della luce, sospendendola fuori vista e a
  pagina nascosta; rispettare `prefers-reduced-motion`.
- Il cerchio del marchio è nero in light e bianco in dark. Usare le immagini
  originali `rush-mark-on-dark.png` e `rush-mark.png`: **la riga blu deve restare
  blu**. Non applicare filtri di inversione, desaturazione o monocromia al logo.
- Il pulsante porta a `/#contatti` e usa le stesse classi, badge, freccia,
  proporzioni e comportamento hover dei pulsanti della home (`btn--hero`).
  Non ricostruire una variante visivamente simile con un hover diverso.

## Sequenza di foto e testo

- Il primo blocco affiancato ha testo a sinistra e foto a destra. Il successivo
  ha foto a sinistra e testo a destra. Continuare alternando: mai iniziare con
  foto a sinistra né ripetere la stessa disposizione nei blocchi successivi.
- Nel markup scrivere sempre `.blog-split__text` prima di `.blog-split__media`.
  Per la foto a sinistra aggiungere `.blog-split--reverse`; non invertire anche
  il markup, altrimenti si annulla il risultato.
- Una foto a tutta larghezza (`.blog-widemedia`) non deve mai precedere o seguire
  da vicino un blocco affiancato. Spostarla nel punto in cui aiuta il racconto.
- Fra due blocchi visivi (affiancato, foto larga, infografica) servono almeno due
  paragrafi autonomi e pertinenti. Titoli, CTA, righe vuote o una frase aggiunta
  come riempitivo non bastano. Il testo interno a un blocco non conta come pausa.
- Su mobile controllare la lettura in colonna, le dimensioni e l'assenza di overflow.

## Infografiche

- Devono spiegare un concetto concreto dell'articolo, nel punto esatto in cui
  viene discusso. Mai statistiche inventate, numeri decorativi o KPI commerciali
  scollegati dal paragrafo. Gli eventuali dati quantitativi richiedono una fonte.
- Non affiancarle o accostarle a blocchi foto/testo o a foto larghe: vale la pausa
  editoriale descritta sopra. Non incorporarle dentro una foto.
- Progettare la forma a partire dal contenuto: una biforcazione per una scelta,
  un confronto per un compromesso, una scheda di prova per un criterio operativo.
  Evitare il modello automatico «tre card uguali + emoji + frecce», icone generiche
  e slogan che ripetono il titolo senza aggiungere comprensione.
- Usare poco testo, una gerarchia forte e dettagli specifici dell'attività; emoji
  e icone sono facoltative e devono chiarire il significato. Niente decorazioni
  inserite soltanto per riempire. Mantenere tipografia e accento Rush.
- Usare un `figure.article-concept` con `figcaption` descrittivo, markup semantico
  e una disposizione verificata nei due temi e su mobile.

## Controlli e pubblicazione

- `scripts/article-rules.mjs`, eseguito dalla build, controlla numerazione degli H2,
  alternanza dei blocchi, ordine del markup e distanza tra visuali. Il parser
  richiede anche introduzione e almeno due CTA con marker validi.
- Questi controlli strutturali non sostituiscono il giudizio editoriale: verificare
  pertinenza, qualità degli schemi e corrispondenza tra promesse ed elenchi.
- Eseguire `npm test` e `npm run build`, controllare il browser in light/dark,
  desktop/mobile, hover, indice espandibile e movimento ridotto. Includere `docs/`.
- Per istruzione dell'utente, pubblicare le modifiche completate e verificate su
  `main` di `rush-ai-web/sito` e verificare sia il deploy Pages sia le pagine online.
