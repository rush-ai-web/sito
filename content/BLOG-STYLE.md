# Regole editoriali e visive degli articoli Rush

Queste regole valgono per **tutti** gli articoli, esistenti e futuri. Prima di
creare, aggiornare o generare un articolo, leggere questo file. Una nuova
indicazione dell'utente prevale sulle linee guida generiche delle skill.

## Introduzione, elenchi e titoli

- Usare un'interlinea `1.5` per il corpo del testo, l'introduzione, le
  didascalie e gli altri testi editoriali. Titoli e intestazioni (H1-H4 e gli
  altri elementi con ruolo di titolo) usano `1.2`, più compatto, in coerenza
  con il resto del sito.

- Titoli lunghi al massimo 57 caratteri, spazi e punteggiatura inclusi, come
  `Alternative a Excel per la tua PMI: 3 opzioni a confronto`. Il limite vale
  per il titolo completo prima degli a capo ed è verificato dalla build.
- Scegliere sempre una categoria esplicita e pertinente fra quelle definite
  in `src/lib/sectors.js`. Non usare mai `Generale`, nemmeno come fallback.
  Per i contenuti su strumenti e processi delle PMI usare `Gestione aziendale`
  (`gestione-aziendale`); usare una categoria di settore quando pertinente.
- Scrivere le quantità numeriche in cifre, anche nei titoli e nelle didascalie
  (per esempio `3 opzioni`); lasciare invariati gli articoli grammaticali come
  `un`, `una` e le espressioni non numeriche come `uno strumento`.
- Usare paragrafi brevi, con interruzioni dove cambia il concetto. Evidenziare
  in grassetto soltanto le idee importanti e usare sottolineature con misura;
  inserire elenchi puntati o numerati quando aiutano davvero la lettura.
- Nel tema chiaro, tutto il testo editoriale su fondo bianco o chiaro deve
  essere `#1c1c1c` o più scuro: titoli, corpo, introduzione, indice, metadati,
  didascalie e testi secondari. I link testuali seguono la regola dedicata.
  Non schiarire questi elementi con grigi o opacità. Distinguere le gerarchie con dimensione, peso e spaziatura.
  Conservare il contrasto inverso dei pulsanti e delle superfici colorate;
  questa regola non scurisce i testi del tema scuro.
- Nel tema scuro, i testi editoriali bianchi devono essere bianco puro
  `#ffffff`, inclusi titoli, introduzione, indice, didascalie e testi
  secondari. I link testuali seguono la regola dedicata. Non usare bianco sporco,
  grigi o opacità per schiarirli meno.
  I testi scuri sui pulsanti o sulle superfici chiare mantengono il proprio
  contrasto inverso.
- Lo sfondo di tutti gli articoli include la stessa grana statica della home:
  riusare `--grain-img`, dimensione `240px 240px`, opacità `0.2`, con variante
  automatica chiara/scura. La grana deve stare dietro ai contenuti e non
  sovrapporsi a testo, immagini o controlli né intercettare clic.
- La testata degli articoli non deve avere aloni, ombreggiature o bagliori
  d'accento dietro titolo, introduzione o copertina. Non applicare `fx-spot`
  o `fx-accent-glow` alla testata condivisa; conservare la grana dello sfondo.
- Inserire `intro` nel frontmatter: testo specifico dell'articolo, tra titolo e
  copertina, con font, peso, stile e dimensione del corpo (17px / 1.5).
  Massimo due righe su desktop, senza troncamento; verificare nel browser.
- Su desktop (oltre 760px), sia il titolo H1 sia il paragrafo sotto il titolo
  devono andare a capo dopo ogni `.`, `?`, `!` o `:` se segue altro testo: ogni
  frase sta sotto la precedente. Vale per gli articoli, per la pagina del blog
  e per le categorie (`ArticleHeadlineText.jsx`). Scrivere frasi che stiano in
  una riga sola. Su mobile il testo scorre
  normalmente. Questi a capo obbligatori prevalgono sul limite di due righe.
- Il pulsante "Torna su" compare al 40% della lettura del corpo dell'articolo,
  con la stessa progressione della barra di lettura, su tutti i dispositivi.
  Resta fisso e visibile da quel punto fino al fondo della pagina, inclusi
  altri articoli e footer; tornando sopra il 40% si nasconde. Ricalcolare la
  soglia quando cambiano dimensioni o impaginazione. Il clic torna alla testata.
- Se si annunciano un numero preciso di alternative, passi o criteri, mostrarli
  in un elenco numerato. Non comprimerli in una frase separata da virgole, né
  in più frasi di seguito. Le voci devono essere tante quante annunciate, una
  azione per voce: due azioni nella stessa riga fanno sembrare il conto
  sbagliato. La build controlla le formule più comuni (`servono 4 cose`,
  `bastano 3 passi`); le altre vanno rilette a mano.
- Numerare gli H2 in ordine (`1.`, `2.`, ecc.). Quando l'articolo confronta tre
  alternative, i primi tre H2 devono corrispondere alle tre voci dell'elenco.
  Confronto finale e conclusioni proseguono la numerazione.
- Usare H3 per i veri approfondimenti di un H2, senza saltare livelli. Il parser
  li raccoglie come figli; l'indice li mostra in un gruppo apribile, utilizzabile
  anche da tastiera, che si apre quando una sottosezione diventa attiva.
- Indice a sinistra e condivisione a destra condividono il centro verticale
  della finestra su desktop. Con più spazio, l'indice si sposta verso il bordo
  sinistro; su tablet/mobile torna nel flusso della pagina.
- Indice fisso e icone di condivisione scompaiono insieme quando si raggiunge
  la fine dell'articolo, prima di "Potrebbe interessarti anche". Restano nascosti anche nel
  footer e ricompaiono tornando al testo. Verificare anche salti diretti a fondo
  pagina, ridimensionamento e tastiera. L'indice inline mobile non deve cambiare
  altezza quando si nascondono i rail desktop.

## Condivisione degli articoli

- Ordine delle icone su tutti i dispositivi: copia link, WhatsApp, LinkedIn,
  Facebook, Instagram. Definire l'ordine nel componente condiviso, non nel CSS.
- Solo su mobile (fino a `760px`), mostrare le icone alla fine del testo e delle
  CTA, prima di "Potrebbe interessarti anche", con la scritta `Condividi questo articolo:`
  sopra. Non mostrare un secondo gruppo sotto la copertina.
- Su tablet conservare il gruppo inline sotto la copertina e su desktop ampio
  il rail laterale, con la stessa sequenza. Non aggiungere l'etichetta mobile
  a questi gruppi. Sul telefono usare bersagli di almeno `44px` e non creare
  scorrimento orizzontale.
- Su desktop, le icone del rail laterale mostrano alla propria sinistra
  un'etichetta in hover e al focus da tastiera: `Copia link`, `Condividi su
  WhatsApp`, `Condividi su LinkedIn`, `Condividi su Facebook`, `Condividi su
  Instagram`. Riutilizzare i nomi accessibili dei controlli, mantenere il
  contrasto nei due temi e rispettare la preferenza di movimento ridotto.
- La sezione finale delle letture consigliate si intitola `Potrebbe interessarti
  anche`. Evitare titoli generici come `Altri articoli` e la parola `articolo`
  nel titolo di questa sezione. Applicare il titolo al componente condiviso.
- Le card del marquee sono link all'intero contenuto. Su desktop, in hover,
  evidenziare il bordo con l'accento Rush, sollevare leggermente la card,
  ingrandire appena l'immagine e muovere la freccia di lettura. Fermare lo
  scorrimento in hover e al focus interno; mantenere un focus ben visibile
  da tastiera. Con movimento ridotto conservare il bordo, senza spostamenti.
  Non mostrare il marquee quando non esistono altre letture disponibili.

## Scrittura e revisione SEO

- Durata di lettura degli articoli: da 7 a 10 minuti secondo la stima del
  sito, senza aggiungere riempitivi per allungare il testo. Approfondire il
  problema con informazioni utili, limiti, verifiche pratiche e ruolo di Rush.
- Usare l'articolo sulle alternative a Excel come riferimento per tono e
  ritmo: quadro generale all'inizio, approfondimenti progressivi, paragrafi
  collegati e piccoli esempi nei punti in cui chiariscono un concetto.
- Usare parole comuni e frasi semplici, collegando i paragrafi con un filo
  logico facile da seguire. Spiegare i termini tecnici quando servono.
- Seguire un solo filo. Ogni sezione riparte da dove finisce la precedente.
  Se l'articolo spiega dei passi, i titoli H2 li seguono nello stesso ordine
  (titolo 1 = passo 1) e lo stesso esempio accompagna dall'inizio alla fine.
- Scrivere per chi gestisce un'attività e può non conoscere il tema. Il testo
  deve scorrere alla prima lettura, senza costringere a rileggere una frase
  per capire a cosa si riferisce o quale passaggio manca.
- Sviluppare un'idea per frase. Preferire frasi di circa 10-20 parole, senza
  trasformare il limite in una regola meccanica. Dividere quelle con più
  subordinate, incisi o istruzioni; collegarle in modo naturale.
- Preferire verbi concreti e parole quotidiane: `differenza` invece di
  `scostamento`, `motivo` invece di `causale`, `calcolare il valore` invece
  di `valorizzare`, `cosa comprende` invece di `perimetro`. Non sostituire
  parole semplici con sinonimi più formali per evitare ripetizioni.
- Usare un termine tecnico solo se necessario e spiegarlo subito con parole
  comuni o un esempio. Conservare i termini utili alla ricerca, come
  `food cost teorico`, senza dare per scontato che il lettore li conosca.
- Spiegare i concetti prima di usarli nei calcoli. Per formule e procedure,
  seguire l'ordine delle operazioni, mostrare cosa significa il risultato
  e usare esempi coerenti con il concetto appena introdotto.
- Semplificare anche il ragionamento, non soltanto le parole. Partire da
  una spiegazione generale del problema, poi passare ai singoli aspetti.
  Spiegare una causa per volta. Evitare formule mensili, eccezioni contabili
  e dettagli sui documenti che non aiutano a rispondere alla domanda.
- Gli esempi forniti dall'utente chiariscono un concetto o il tono desiderato:
  non diventano automaticamente il tema o la struttura dell'intero articolo.
  Usare esempi brevi con numeri piccoli e unità chiare, dove servono.
  Ogni numero deve avere un significato
  esplicito: una cella come `600 euro, si toglie` non spiega perché quel
  valore entri nel conto. Togliere una tabella se richiede più spiegazioni
  di una sequenza di frasi semplici.
- Negli articoli sul food cost, introdurre il costo dei piatti e il suo
  significato, poi approfondire prezzi, dosi, scarti, sprechi e magazzino.
  Il confronto fra quantità previste e reali è uno degli approfondimenti,
  non deve assorbire tutto il discorso. Gli scarti normali vanno considerati
  nelle quantità e nel costo della ricetta. Gli sprechi evitabili vanno
  registrati a parte e ridotti; non nasconderli aumentando la dose standard.
- Rileggere ad alta voce prima di pubblicare: riscrivere ogni passaggio che
  richiede una seconda lettura. Verificare anche titoli, intro, tabelle,
  etichette delle infografiche e CTA. Semplificare il linguaggio conservando
  condizioni, limiti e informazioni necessarie per capire correttamente.
- Citare Rush con moderazione, solo dove è pertinente al problema discusso.
  Integrare vantaggi e limiti nel ragionamento, senza ripetere il marchio o
  trasformare l'articolo in una presentazione commerciale.
- Non usare mai trattini lunghi, né U+2014 né U+2013. Separare le frasi con
  punti, virgole o due punti quando introducono un esempio o un elenco.
- Riscrivere il ragionamento, non soltanto sostituire sinonimi. Evitare le
  contrapposizioni automatiche "non è X, ma Y", le conclusioni "la domanda
  giusta non è...", i dati che "si parlano" e le promesse astratte di avere
  tutto "in un unico posto". Descrivere chi esegue un'operazione e cosa controlla.
- Usare esempi di lavoro specifici: un reso, una rettifica, una fattura da
  abbinare a un bonifico. Dichiarare quando si tratta di un esempio. Non
  inventare esperienze personali, casi cliente, risultati o tempi risparmiati.
- Variare la lunghezza delle frasi. Tagliare slogan, riassunti ripetuti,
  transizioni di riempimento e aggettivi che non aiutano a scegliere.
- Per il controllo editoriale usare `.claude/skills/unslop-seo/SKILL.md`.
  Consultare le skill SEO per struttura e intento di ricerca, evitando di
  gonfiare il testo per raggiungere conteggi di parole o parole chiave.
- Rispondere alle domande pratiche che il lettore si fa subito dopo: quanto
  costa, si può fare da soli, quanto tempo serve, conviene. Non chiudere con
  `chiedilo al professionista` senza aver prima dato la risposta generale, con
  cifre verificate su fonti ufficiali e un esempio. Il rinvio resta per il caso
  specifico.
- Prezzo di Rush: Rush è in regime forfettario, quindi scrivere `senza IVA da
  aggiungere`, mai `IVA esclusa` o `+ IVA`. Se il regime cambia, aggiornare tutti
  gli articoli.
- Partire da query e dubbi cercati davvero dagli utenti, verificandoli con
  suggerimenti di ricerca, risultati e dati disponibili. Conservare le prove
  della ricerca; non inventare volumi. Il testo deve rispondere alla domanda,
  spiegare il problema e i concetti con parole semplici e mostrare come Rush
  può aiutare nel caso descritto.
- Spiegare Rush attraverso il lavoro concreto: quali dati riceve, come li
  confronta, cosa vede l'utente nel pannello e quali controlli deve ancora
  fare. Collegare ogni funzione al problema appena spiegato.
- Negli articoli di ristorazione, inserire un richiamo naturale al servizio
  Rush per la ristorazione e collegarlo a `/ristorazione`. Descrivere la
  funzione nel punto in cui aiuta il lettore, con poche menzioni pertinenti.
  Evitare titoli pubblicitari, ripetizioni del marchio e inviti commerciali
  distribuiti in ogni sezione; concentrare gli inviti espliciti nelle CTA.
- Si possono usare domande dirette come `Sai quanto ti resta da ogni piatto?`
  per far riconoscere un problema. Dare subito una spiegazione concreta e
  corretta, senza promesse esagerate o domande lasciate senza risposta.
- Negli articoli sulla ristorazione, distinguere food cost, margine sulle
  materie prime e guadagno finale. Il food cost comprende gli ingredienti;
  il prezzo meno gli ingredienti dà un margine prima di personale e altre
  spese. Non sommare personale, affitto o bollette al food cost.
- Per spiegare il personale, si può usare un costo orario inventato e
  dichiarato: durante la stessa ora di turno il costo non dipende dai piatti
  serviti. Non dire che il personale è sempre un costo fisso: ore e organico
  possono cambiare. Separare gli indicatori e poi valutare le spese complessive.
- Meccanismo Rush nella ristorazione, confermato dall'utente: il pannello
  riunisce il magazzino; fatture e DDT alimentano i dati di merce in entrata;
  vendite della cassa e ricette permettono di calcolare gli ingredienti in
  uscita. Le ricette si impostano all'avvio e si riusano per ogni vendita;
  vanno aggiornate se cambiano ingredienti o dosi. Distinguere le quantità
  previste dal programma da quelle contate in cucina, inclusi scarti e resi.
- Verificare le affermazioni su Rush nei componenti del sito e nelle fonti
  aziendali disponibili. Citare i limiti delle integrazioni e le attività da
  preventivare; non promettere che un collegamento renda corretta ogni giacenza.
- Il controllo lessicale automatico non certifica la qualità: rileggere il testo
  per riconoscere strutture ripetitive, finti consigli e conclusioni prefabbricate.

## Link e tabelle

- I link nel testo dell'articolo usano un azzurro più chiaro, peso normale e
  sottolineatura. Adattare l'azzurro al tema chiaro o scuro per la leggibilità.
  Escludere pulsanti e altri controlli.
  Indice e breadcrumb conservano lo stile precedente: colore del testo del
  tema, peso normale salvo la voce attiva, nessuna sottolineatura aggiunta.
  Crediti, chip e card cliccabili conservano il proprio stile.
- Le tabelle hanno una base bianca opaca `#ffffff` in entrambi i temi, anche
  sotto le righe colorate, per staccarsi dalla grana dello sfondo. Riprendere
  l'intestazione blu d'accento con testo bianco e le righe alternate azzurro
  tenue (`--accent-soft`). Il testo delle celle del corpo resta `#1c1c1c`.
  Non trasformare tutta la tabella in una superficie bianca priva di accenti.
- Su mobile la tabella scorre nel proprio contenitore e non allarga la pagina.

## CTA contestuali

- Almeno due CTA in ogni articolo, ciascuna con una domanda pertinente e un
  breve paragrafo relativo al punto in cui viene inserita.
- Una CTA deve essere sempre l'ultimo blocco del corpo dell'articolo, dopo
  conclusione, note e fonti. Le altre possono stare in punti pertinenti del
  testo. Condivisione e letture consigliate restano fuori dal corpo. La build
  deve impedire di pubblicare contenuti privi di CTA finale.
- Nel frontmatter definire `ctas`, con `question` e `text`. Nel Markdown inserire
  `<!-- rush:cta:0 -->`, `<!-- rush:cta:1 -->`, ecc. una volta ciascuno, fuori
  da blocchi HTML aperti. Il componente condiviso è `ArticleCta.jsx`.
- Usare uno sfondo con l'accento Rush e un'illuminazione leggera del bordo in
  loop. Animare soltanto l'opacità della luce, sospendendola fuori vista e a
  pagina nascosta; rispettare `prefers-reduced-motion`.
- Per tutti gli articoli con `sector: ristorazione`, usare nelle CTA lo scope
  `.risto-orange` e i token originali del servizio, con accento `#ff642f`.
  Sfondo e bordo animato seguono l'arancione nei due temi. Applicare questa
  variante dal settore nel componente condiviso, senza dipendere da campi
  aggiunti a mano nelle singole CTA.
- Il cerchio del marchio è nero in light e bianco in dark. Usare le immagini
  originali `rush-mark-on-dark.png` e `rush-mark.png`: **la riga blu deve restare
  blu**. Non applicare filtri di inversione, desaturazione o monocromia al logo.
- Negli articoli di ristorazione, tutti i pulsanti delle CTA dicono `Scopri il
  servizio` e portano sempre a `/ristorazione`, per scoprire il servizio.
  Negli altri articoli il pulsante porta a `/#contatti`. Usare le stesse classi, badge, freccia,
  proporzioni e comportamento hover dei pulsanti della home (`btn--hero`).
  Non ricostruire una variante visivamente simile con un hover diverso.

## Sequenza di foto e testo

- Copertine e foto nel testo hanno lo stile degli altri articoli: **fotografie
  realistiche**, luce naturale, soggetti veri nel loro ambiente. Non usare
  disegni piatti o illustrazioni vettoriali. Confrontare le immagini nuove con
  quelle già pubblicate prima di inserirle.
- Ogni nuova copertina deve distinguersi da tutte quelle già pubblicate per
  ambientazione, composizione e riferimenti o soggetti. Prima di generarla,
  confrontare le copertine esistenti: non riusare la stessa scena con prodotti
  diversi, lo stesso computer sul banco o una composizione equivalente.
  Il soggetto deve restare pertinente al problema trattato nell'articolo.
- Usare la copertina del singolo articolo anche in Open Graph, Twitter Card
  e nello schema BlogPosting. Non lasciare il favicon o le dimensioni del
  logo nei metadati delle copertine. L'alt deve descrivere la scena.
- La copertina nella pagina di ogni articolo è alta esattamente `450px`
  su desktop e tablet (oltre `760px` di viewport), con la larghezza attuale.
  Usare `height: 450px` e `object-fit: cover`, senza minimi a 500px.
- Su mobile (fino a `760px`) mostrare sempre la copertina intera e a tutta
  larghezza: `width: 100%`, `height: auto`, proporzioni originali e nessun
  ritaglio. Questa eccezione prevale sull'altezza fissa desktop.
  Le anteprime nelle card del blog mantengono le proprie proporzioni.
- Il primo blocco affiancato ha testo a sinistra e foto a destra. Il successivo
  ha foto a sinistra e testo a destra. Continuare alternando: mai iniziare con
  foto a sinistra né ripetere la stessa disposizione nei blocchi successivi.
- Nel markup scrivere sempre `.blog-split__text` prima di `.blog-split__media`.
  Per la foto a sinistra aggiungere `.blog-split--reverse`; non invertire anche
  il markup, altrimenti si annulla il risultato.
- Niente spazio vuoto accanto alle foto: il testo di un blocco affiancato deve
  essere alto circa quanto la foto (280px su desktop), in pratica 75-95 parole.
  Se è corto, allungare quel paragrafo con un esempio o un'indicazione utile,
  senza riempitivi. La build blocca i testi troppo corti; verificare comunque a
  schermo che le 2 altezze si somiglino.
- Una foto a tutta larghezza (`.blog-widemedia`) non deve mai precedere o seguire
  da vicino un blocco affiancato. Spostarla nel punto in cui aiuta il racconto.
- Fra due blocchi visivi (affiancato, foto larga, infografica) servono almeno due
  paragrafi autonomi e pertinenti. Titoli, CTA, righe vuote o una frase aggiunta
  come riempitivo non bastano. Il testo interno a un blocco non conta come pausa.
- Su mobile controllare la lettura in colonna, le dimensioni e l'assenza di overflow.

## Infografiche

- Devono spiegare un concetto concreto dell'articolo, nel punto esatto in cui
  viene discusso. Mai statistiche inventate, numeri decorativi o KPI commerciali
  scollegati dal paragrafo. I dati quantitativi su risultati o ricerche richiedono una fonte.
- Non affiancarle o accostarle a blocchi foto/testo o a foto larghe: vale la pausa
  editoriale descritta sopra. Non incorporarle dentro una foto.
- Progettare la forma a partire dal contenuto: una biforcazione per una scelta,
  un confronto per un compromesso, documenti abbinati per una registrazione.
  Uno slogan dentro una card o una domanda ingrandita non sono un'infografica.
  Evitare il modello automatico «tre card uguali + emoji + frecce», icone generiche
  e slogan che ripetono il titolo senza aggiungere comprensione.
- Usare poco testo, una gerarchia forte e dettagli specifici dell'attività; emoji
  e icone sono facoltative e devono chiarire il significato. Niente decorazioni
  inserite soltanto per riempire. Mantenere tipografia e accento Rush.
- Quando un esempio richiede quantità, scrivere nel paragrafo cosa rappresentano
  e usare gli stessi valori nel grafico. Le quantità devono tornare: ad esempio
  12 confezioni iniziali, 3 vendute e 9 rimaste. Non trasformarle in risultati di Rush.
- Preferire visuali costruite sul caso: confezioni a scaffale, movimenti,
  riferimenti di documenti. Evitare emoji decorative, frecce senza significato,
  griglie di card identiche e quote motivazionali.
- Il significato deve essere chiaro già dal titolo e dalla breve spiegazione
  iniziale: cosa è successo, cosa mostra il disegno e quale aggiornamento manca.
  Spiegare tratteggi, riferimenti evidenziati e valori prima che il lettore debba
  dedurli. La nota finale indica l'azione o il controllo da eseguire.
- Usare un `figure.article-concept` con `figcaption` descrittivo, markup semantico
  e una disposizione verificata nei due temi e su mobile.

## Controlli e pubblicazione

- `scripts/article-rules.mjs`, eseguito dalla build, vieta i trattini lunghi e controlla numerazione degli H2,
  alternanza dei blocchi, ordine del markup e distanza tra visuali. Il parser
  richiede anche introduzione e almeno due CTA con marker validi.
- Questi controlli strutturali non sostituiscono il giudizio editoriale: verificare
  pertinenza, qualità degli schemi e corrispondenza tra promesse ed elenchi.
- Eseguire `npm test` e `npm run build`, controllare il browser in light/dark,
  desktop/mobile, hover, indice espandibile e movimento ridotto. Includere `docs/`.
- Per istruzione dell'utente, pubblicare le modifiche completate e verificate su
  `main` di `rush-ai-web/sito` e verificare sia il deploy Pages sia le pagine online.
