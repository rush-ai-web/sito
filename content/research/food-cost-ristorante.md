# Ricerca editoriale: food cost nella ristorazione

Data della ricerca: 2026-12-10.

## Intento e query verificate

Intento informativo: un titolare vuole calcolare l'incidenza degli ingredienti
e capire perché inventario e ricette producono valori diversi.

Verificati i suggerimenti pubblici Google con lingua italiana e paese Italia,
endpoint `suggestqueries.google.com/complete/search`, client `firefox`:

- `food cost` restituisce, fra gli altri, `food cost calcolo`, `food cost
  formula`, `food cost come si calcola` e `food cost tabella`.
- `come calcolare food cost` restituisce `come calcolare il food cost di un
  ristorante`, `come calcolare il food cost con excel` e `come calcolare
  percentuale food cost`.
- `food cost reale` restituisce solo la query stessa. Non attribuire a questa
  variante una domanda di ricerca dimostrata dai suggerimenti.

Controllate anche le pagine restituite dalla ricerca web su calcolo del food
cost e confronto reale/teorico. Non sono disponibili volumi certificati,
difficoltà keyword o dati Search Console; non sono stati inventati.

## Scelta editoriale

- Titolo: Food cost ristorante: perché i conti non tornano?
- Query principale: food cost ristorante.
- Varianti pertinenti: calcolo food cost, formula food cost, food cost reale e
  teorico, costo ricetta, inventario ristorante, consumi di magazzino.
- Categoria: Ristorazione, già presente nella tassonomia, ora con una lettura
  pubblicata e una pagina categoria generata.
- Valore dell'esempio: distingue 240 euro di scostamento totale, 140 euro di
  uscite documentate e 100 euro da verificare. Non attribuisce tutta la
  differenza agli sprechi. Non usa benchmark o risultati di clienti.
- Struttura: risposta iniziale, formula e tabella, definizione del teorico,
  ricostruzione delle differenze, annotazioni di cucina, verifica delle
  integrazioni, procedura di controllo circoscritta.
- Collegamenti interni: guida sulle alternative a Excel e pagina Ristorazione;
  2 CTA contestuali verso i contatti. Il marquee collega anche la guida Excel.
- Skill applicate: seo-content e unslop-seo. Regole della repo prioritarie per
  lunghezza titoli, introduzione, impaginazione e stile.

## Fonti e perimetro delle affermazioni

- [myPOS, calcolo del food cost](https://www.mypos.com/it-it/blog/guida-imprese/come-calcolare-il-food-cost-di-un-ristorante): formula, coerenza di periodo,
  scorte, ricavi alimentari e distinzione dagli altri costi del locale.
- [Restaurant365, formula](https://www.restaurant365.com/blog/food-cost-equation-and-calculator/): riscontro della formula e delle definizioni di consumi e vendite.
- [Restaurant365, documentazione reale/teorico](https://docs.restaurant365.com/docs/actual-vs-theoretical-analysis): confronto, criteri di costo e arrotondamenti.
- [Restaurant365, verifica scostamenti](https://docs.restaurant365.com/docs/actual-vs-theoretical-analysis-troubleshooting-variances): errori di ricevimento e unità, ricette, porzioni e scarti.
- Fonte delle affermazioni su Rush: `src/components/ristorazione/AvvioRisto.jsx`
  e `src/components/Ristorazione.jsx`. Nessuna promessa di integrazione
  universale o di riduzione garantita del food cost.

Calcoli verificati: 900 + 2100 - 600 = 2400; 2400 / 8000 = 30%;
2160 / 8000 = 27%; 2400 - 2160 = 240; 240 - 80 - 60 = 100.
Le cifre sono didattiche. Le 3 immagini sono generate con IA: dichiarato nel
testo pubblicato. Copertina a collage, distinta dalla foto della caffetteria
con computer già presente nel blog per stile, ambientazione e soggetti.

## Immagini e prompt

Generatore integrato imagegen; nessuna chiave Gemini configurata o usata.
Conversione dei PNG in JPEG ottimizzati senza modifiche al contenuto.

- Copertina: `public/blog/food-cost-ristorante-copertina-collage-v2.jpg`.
- Porzioni: `public/blog/illustrations/food-cost-porzioni-v1.jpg`.
- Consegne: `public/blog/illustrations/food-cost-consegne-v1.jpg`.

### food-cover

Use case: illustration-story. Wide landscape 16:9 editorial cover for an Italian restaurant blog about food cost and unexplained ingredient consumption. Create a sophisticated mixed-media editorial collage with photographed food cutouts, torn matte paper, subtle printed halftone and hand-drawn pencil details. Strict overhead flat-lay viewpoint of a restaurant kitchen pass AFTER dinner service, with a large softly textured warm ivory paper background layered over a small irregular brushed-steel shape suggesting the pass. Main subject is an appetizing ceramic plate of pasta with tomato sauce, offset slightly right, with a cook's hand placing the last basil leaf. Around the plate, thoughtfully spaced real-photo cutouts of whole tomatoes, basil, a few pasta pieces, a small bowl of vegetable trimmings and a crumpled kitchen order ticket with understated unreadable marks. A plain kraft delivery slip peeks from behind the ingredients. Use bold cut-paper shadows and asymmetric layered shapes to visually separate the served meal from preparation offcuts, without arrows or diagrams. Palette: warm cream, tomato red, muted olive green, charcoal pencil, tiny cobalt blue pencil accent. Tactile contemporary culinary magazine art direction, elegant and grown-up, intentional negative space, clearly handmade visual rhythm. Food and paper have convincing textures but the overall composition is unmistakably an editorial collage, not a photograph of a desk. Key subjects inside central safe area for slight desktop crop. No computer, no laptop, no tablet, no screens or UI, no cafe, no wooden counter, no scale, no charts or metric cards, no money symbols or invented numbers, no headline, no readable text, no brand logos or watermark. The cover must look completely different in style, setting and visual references from a warm cafe photograph with a laptop on a wooden counter.

### food-portions

Use case: illustration-story. Asset: square editorial illustration for an Italian restaurant blog paragraph explaining standard portions and recipe costs. Crisp white background, restrained monochrome royal/cobalt blue and pale blue palette, refined flat vector-like illustration with subtle blue gradients and clean large shapes, matching a business blog's blue-and-white illustration system. Show a cook in a simple blue apron at a stainless prep bench, seen three-quarter view, calmly weighing a bowl of uncooked short pasta on a compact digital kitchen scale, with a second identical empty serving bowl beside it and a simple recipe clipboard on the bench. One hand uses a scoop above the bowl, the other rests naturally near the scale. Scale display is small and understated, no need to read numbers. The practical action of controlling a serving size must be unmistakable. One continuous coherent scene, sophisticated proportions, plenty of white breathing room, no text, no charts or card layouts, no floating papers, no lightbulbs, no arrows, no emoji, no logos, no childish clay rendering.

### food-delivery

Use case: illustration-story. Asset: square editorial illustration for an Italian restaurant blog paragraph about checking supplier deliveries and registering received ingredient quantities. Use the same restrained professional flat vector-like style: crisp white background, deep cobalt blue, medium royal blue and very pale blue, subtle restrained gradients, clean shapes and human proportions. Show a restaurant kitchen staff member in a blue apron at a receiving bench, checking an open supplier crate of tomatoes and two sealed ingredient containers, holding a simple delivery clipboard and marking one received item with a pen. Next to the crate sits a small tablet with a minimal blue checklist interface, no readable text required. Clear physical relationship between the delivered food, clipboard and tablet, an orderly practical receiving task rather than an abstract tech concept. Refined editorial composition, generous white breathing space, no floating documents, no cards, no chart, no decorative arrows, no logos or watermark, no clipart emoji or childish clay rendering.

## Verifica editoriale

- First 40 words: definizione del food cost con parole comuni e indicazione
  di acquisti, scorte e porzioni da controllare.
- Headings: 6 H2 numerati in sentence case; 5 H3 fra margine, personale e
  controllo delle differenze. Domande su calcolo, dati da registrare e Rush.
- Grounding: formule riscontrate su fonti esterne, funzionalità Rush verificate
  nel codice del sito. Nessun dato di cliente o risultato promesso.
- Slop: controllo della skill unslop-seo sul file, 0 hits; revisione manuale
  di frasi, esempi, ripetizioni e parole astratte. Nessun trattino lungo.

## Verifica di pubblicazione

- 35 test automatici superati; build statica completata. La build richiede
  una CTA come ultimo blocco del corpo in ogni articolo.
- Browser: 1440px e 390px in light e dark, 760px e 1024px in light;
  controllati anche movimento ridotto e assenza di errori JavaScript.
- Verificati copertina, immagini caricate, colori, tabella, alternanza dei
  blocchi, indice H2/H3, CTA, condivisione e soglia del 40% del pulsante su.
- Marquee verificato con i 2 contenuti reali: hover, pausa e apertura della
  guida Excel; verificato il link di ritorno al nuovo contenuto.
- Open Graph, Twitter Card grande e schema BlogPosting usano la copertina
  del relativo contenuto. Rimosse le dimensioni fisse del favicon dai post.

## Revisione richiesta il 10 dicembre 2026

- Vocabolario comune, frasi brevi e spiegazione dei termini prima del loro
  uso nei calcoli. Semplificate anche etichette, tabella e CTA.
- Esempio del singolo piatto: prezzo senza IVA 12 euro, ingredienti 3 euro,
  food cost 25%, margine sulle materie prime 9 euro prima delle altre spese.
  Fonte della distinzione: [Lightspeed, menu engineering](https://www.lightspeedhq.com/blog/menu-engineering/).
- Esempio del personale a 10 euro l'ora dichiarato fittizio: stesso costo
  per la stessa ora di turno; ore e numero di persone possono cambiare.
  Il personale è separato dagli ingredienti nel food cost.
- Funzioni Rush sui DDT confermate direttamente dall'utente nella richiesta:
  pannello di magazzino, confronto fatture/DDT per gli ingressi, ricette e
  vendite di cassa per i consumi previsti. Ricette salvate all'avvio e
  riusate, con aggiornamento quando cambiano ingredienti o dosi.
- La CTA conclusiva segue anche la nota sulle immagini. La guida generale
  conserva queste indicazioni per i contenuti successivi.
