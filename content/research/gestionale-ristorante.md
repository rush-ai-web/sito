# Ricerca editoriale: gestionale per ristorante

Data della ricerca e della stesura: 2026-12-16.

## Intento e verifiche svolte

Intento informativo con una componente commerciale: chi gestisce un locale ha
già una cassa e vuole capire quali altre funzioni deve chiedere a un gestionale
prima di valutare un'offerta.

Verifiche eseguite in questa sessione con la ricerca web (lingua italiana):

- `gestionale ristorante funzioni cosa deve fare oltre alla cassa`: i risultati
  sono quasi tutti pagine commerciali di TeamSystem (Cassa in Cloud, sezioni
  funzionalità e magazzino) più un articolo del TeamSystem Magazine,
  `gestionale-ristoranti-come-scegliere-quello-giusto`. Gli elenchi coprono
  sala e cucina, magazzino, listini e varianti, comande digitali, corrispettivi
  e fatturazione, report, fidelizzazione, asporto e prenotazioni.
- `"gestionale ristorante" magazzino scarico automatico ricette cassa`:
  compaiono la scheda magazzino di Cassa in Cloud e la sua integrazione food
  cost, il documento commerciale di 2Bit EasyPOS (scarico automatico delle
  materie prime collegate alle ricette), la scheda Zucchetti per la
  ristorazione e la pagina di settore di Odoo.

Il suggeritore pubblico di Google non è raggiungibile da questa sessione:
l'host `suggestqueries.google.com` è bloccato dalle impostazioni di rete. Le
varianti di query non sono quindi state confermate con i suggerimenti, e non
sono stati inventati volumi di ricerca né punteggi di difficoltà.

## Cosa dice la SERP

La prima pagina è occupata da pagine di prodotto e da contenuti editoriali dei
produttori di software. Descrivono elenchi di funzioni disponibili, non il
lavoro che resta da fare al titolare. Nessuno dei risultati letti spiega cosa
chiedere in una dimostrazione, né distingue le quantità previste dal programma
da quelle contate in cucina.

Lo spazio libero è quindi un articolo che parte da cosa la cassa registra
davvero, spiega i 4 ambiti che restano fuori e indica le verifiche da chiedere
prima di firmare.

## Scelta editoriale

- Titolo: Gestionale ristorante: cosa fa oltre alla cassa?
- Query principale: gestionale ristorante.
- Categoria: Ristorazione. Cluster: controllo-food-cost, insieme all'articolo
  sul food cost, così i due si collegano fra loro.
- Percorso: cosa registra la cassa, poi magazzino e ricette, fatture e prezzi
  di acquisto, prenotazioni e coperti previsti, ore e turni, costo e margine
  del piatto, confronto e verifiche.
- Le prenotazioni sono entrate fra gli ambiti su indicazione dell'utente. Sono
  anche il dato che collega le sezioni vicine: i coperti previsti servono a
  decidere le quantita' da preparare e la copertura della sala.
- Seconda stesura guidata dalle skill SEO: brief in
  `content-plan/brief-gestionale-ristorante.md`, con l'analisi delle 5 pagine
  che la SERP italiana restituisce, scaricate e lette il 2026-12-16. Da li'
  sono nate le sezioni 6, 7 e 8 e la definizione in apertura.
- Prezzi dei concorrenti, letti sulle pagine pubbliche il 2026-12-16 e citati
  nell'articolo solo dove la cifra e' certa:
  - qromo.it/prezzi: piano Basic 29 euro al mese, Pro 49, All in one 99, con
    pagamento annuale e IVA esclusa (39 / 59 / 119 con pagamento mensile).
    Il fornitore indica il Basic per piccoli locali e negozi retail e
    l'All in one per i ristoratori. Esiste anche un piano gratuito.
  - teamsystem.com/horeca/cassa-in-cloud/prezzi: nessun prezzo nell'HTML
    servito, la pagina li carica via JavaScript. L'unica cifra in euro
    presente e' il capitale sociale, 24.000.000: non e' un listino e non e'
    stata usata. Nell'articolo si dice che il prezzo va richiesto.
  - ristorantepro.it: dichiara esplicitamente di non pubblicare un listino,
    perche' dipende da funzioni, postazioni e sedi.
  - Non verificati e quindi non citati: Passepartout, Zucchetti, Syrve e gli
    altri fornitori che compaiono nella SERP.
  - Non e' stato possibile stabilire con certezza quali moduli comprenda
    ciascun piano Qromo, quindi l'articolo non afferma che il piano base
    escluda il magazzino.
- L'articolo riporta la data di lettura dei prezzi e invita a riverificarli.
- Prezzo di Rush citato dalle fonti interne: PrezziRisto.jsx e faqRistoCopy.js.
- Controllo editoriale: eseguito lo script della skill unslop-seo
  (.claude/skills/unslop-seo/SKILL.md), 0 hits, piu' la rilettura manuale per
  voce passiva, due punti fra frasi indipendenti e un H2 scritto come domanda
  del lettore.
- Esempi dichiarati e coerenti fra loro:
  - 2 carbonare vendute, ricetta da 1 porzione con spaghetti 100 g, guanciale
    50 g, pecorino 20 g, 1 uovo. Uscita di magazzino: 200 g, 100 g, 40 g, 2 uova.
  - Guanciale da 12,50 €/kg a 14,20 €/kg: con 50 g a porzione il costo degli
    ingredienti di una carbonara sale di 0,085 €, cioè circa 9 centesimi.
  - Costo orario aziendale di 12 € dichiarato come esempio: 6 ore di turno
    costano 72 € sia con 40 sia con 90 coperti.
  - Carbonara a 14,00 € sul menu, IVA 10%, imponibile 12,73 €, ingredienti
    4,20 €, margine sulle materie prime 8,53 €.
- Nessun risultato cliente, nessun tempo risparmiato, nessun caso inventato.

## Fonti consultate

- https://www.teamsystem.com/magazine/horeca/gestionale-ristoranti-come-scegliere-quello-giusto/
- https://www.teamsystem.com/horeca/cassa-in-cloud/funzionalita/magazzino/
- https://www.teamsystem.com/horeca/cassa-in-cloud/funzionalita/integrazioni-software-api/foodcost/
- https://www.teamsystem.com/magazine/horeca/gestione-magazzino-ristorante/
- https://www.odoo.com/it_IT/industries/restaurant
- Componenti del sito Rush: src/components/ristorazione/funzioniRistoCopy.jsx e faqRistoCopy.js

## Domande pratiche (28 dicembre 2026)

- Convenienza: 300 / 12 = 25 ore; 29 / 12 = 2,4 ore. 12 euro l'ora e il costo inventato gia usato nell'articolo.
