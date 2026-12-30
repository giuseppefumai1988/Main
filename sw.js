/* ANIQRC — Service Worker. Rende il sito installabile come app e disponibile offline.
   Strategia: navigazioni network-first (contenuti sempre freschi, fallback offline),
   asset del sito cache-first con runtime cache. © ANIQRC

   v6 (21 settembre 2026)
   · la home è tornata alla radice: cambiare VERSION svuota le cache vecchie,
     così nessuno si ritrova l'introduzione o gli script precedenti;
   · le richieste verso ALTRI siti (servizi ponte delle notizie, YouTube, Spotify…)
     non passano più dalla cache: prima ci restavano per sempre e le notizie
     non si aggiornavano. Fanno eccezione solo font e librerie, che non cambiano;
   · news-feed.json va sempre in rete per primo: la cache serve solo offline.

   v7 (25 settembre 2026)
   · il journal ha cambiato nome: da «PNJ — Primum Nursing Journal» a
     «RING — Risk International Nursing Group Journal». Cambiare VERSION svuota
     le cache vecchie, così nessuno continua a vedere il nome e il marchio
     precedenti; l'icona della testata ora è logo-ring-512.png.

   v8 (29 ottobre 2026)
   · il journal si chiama «VIGÍL — International Journal of Nursing Safety and
     Clinical Governance»: nuovo marchio, icona della testata logo-vigil-512.png;
   · in Eventi è online PERSPECTIVES, il Book of Abstracts del Forum di Bari.

   v9 (29 ottobre 2026, sera)
   · PDF di PERSPECTIVES corretto (autori dell'abstract A06): cambiare VERSION
     evita che chi l'ha già aperto continui a vedere la copia in cache.

   v10 (29 ottobre 2026, sera)
   · PDF di PERSPECTIVES corretto ancora (A07: Melania Totaro, con ORCID).

   v11 (31 ottobre 2026)
   · A07 con tutti e sei gli autori; il PDF ora si chiama
     PERSPECTIVES-1-1-Book-of-Abstracts-v3.pdf ed è nella cartella principale.

   v12 (8 novembre 2026)
   · PERSPECTIVES con testo allineato a sinistra in tutto il volume e A15 con
     due autori (Chiara De Meo, Maria Teresa Curci); il PDF ora si chiama
     PERSPECTIVES-1-1-Book-of-Abstracts-v5.pdf.

   v13 (9 novembre 2026)
   · nuova identità visiva con i colori di VIGIL: blu notte, bianco, rosso;
     caratteri Bricolage Grotesque (titoli) e Inter (testo), ospitati sul sito;
     logo ANIQRC a mosaico; icone, splash e anteprime social rigenerate;
   · la pagina del journal è ora vigiljournal.html (journal.html reindirizza).

   v14 (9 novembre 2026)
   · bianco ottico in tutto il sito (aniqrc-vigil.css: niente aloni in tema chiaro);
   · vigiljournal.html con le politiche di etica, copyright, autoarchiviazione,
     finanziamento, pubblicità e marketing diretto.

   v15 (12 novembre 2026)
   · vigiljournal.html: loghi DOAS e OJS (logo-doas.png, logo-ojs.png, logo-ojs-bianco.png);
     comitato editoriale con Editor-in-Chief, Deputy Editor ed Early Career Editorial Board.

   v16 (12 novembre 2026)
   · comitato editoriale: iniziali per tutti, titoli professionali, ORCID e DOI delle pubblicazioni.

   v17 (12 novembre 2026)
   · comitato editoriale in ordine di funzione; International Editorial Board (Furkan Karahüseyinoğlu).

   v18 (12 novembre 2026)
   · comitato editoriale senza pubblicazioni; titoli MSc, RN; INKA (NANDA-I) per l'Executive Editor.

   v19 (12 novembre 2026)
   · Associate Editor: Vincenzo Abbasciano (Area Wound Care).

   v20 (12 novembre 2026)
   · ORCID di Vincenzo Abbasciano.

   v21 (12 novembre 2026)
   · Stile sobrio in tutto il sito (come la pagina VIGIL): meno rosso, niente riquadri accesi.
   · Home: zona logo sul mare con il marchio ANI/QRC bianco su blu notte.
   · Tolto il tema giorno/notte; selettore Italiano / English su tutte le pagine
     (aniqrc-i18n.js + dizionario i18n-en.json).
   · VIGIL: «Call for papers»; Associate Editor Galasso (Rischio clinico) e Gnazzi
     (Governance sanità privata e Ostetricia).

   v22 (12 novembre 2026)
   · VIGIL: Methodological Editor (Papapicco), Language Editor (Loseto), Editorial Office Manager (Rizzo).

   v37 (11 dicembre 2026)
   · Nuova sezione NSO (nso.html): esiti sensibili alle cure infermieristiche, NANDA-I/NIC/NOC, PROMs e PREMs, Raccomandazioni ministeriali, con bibliografia.
   · Home riorientata sul Quality Nurse Management; VISIONE con sfondo mensile a rotazione (aniqrc-sfondi.js); VIGIL con lo sfondo di dicembre.

   v38 (13 dicembre 2026)
   · VIGIL: Karahüseyinoğlu Associate Editor (Quality Improvement & Digital Health); Zerulo Associate Editor (Metodologia infermieristica); International Editorial Board: rappresentante Sigma Theta Tau International, Phi Gamma Chapter; tolta la clausola Executive Editor/Associate Editor; tolta la sezione Methodological Editor.

   v39 (15 dicembre 2026)
   · VIGIL: carattere Hind e marchio con grazie come nel template del Vol. 1(1) (vigil-font.css, hind-*.woff2), anche nei riquadri della home;
     aree editoriali allineate al comitato; tolta l'area Ostetricia; nuovo Associate Editor Joaquín Quílez Cutillas.

   v40 (16 dicembre 2026)
   · VIGIL: norme per gli autori (lingue, lunghezze, file da inviare), e-mail unica vigil@aniqrc.it,
     regolamento della peer review 1.4 (conservazione a 60 giorni);
     nuova scheda «Modelli e linee guida» con i documenti da scaricare; comitato aggiornato.

   v41 (16 dicembre 2026)
   · VIGIL: barra fissa con tutte le sezioni sempre visibili, pulsante «Invia il tuo lavoro» (non ancora attivo),
     testi alleggeriti; la Panoramica è confluita in «Il journal».

   v42 (16 dicembre 2026)
   · VIGIL: comitato di nuovo diviso per sezioni, con soli titoli e ORCID.

   v43 (16 dicembre 2026)
   · VIGIL: testata con sottotitolo accanto al titolo e loghi nella riga sotto, scheda «Numeri pubblicati»,
     «Template per submission», barra con caratteri più grandi.

   v44 (16 dicembre 2026)
   · VIGIL: testata senza punto rosso, titolo e sottotitolo alla stessa altezza.

   v45 (16 dicembre 2026)
   · VIGIL: nella call tutti i temi in piccolo e lo strappo della foto del primo numero
     (nuovo file vigil-call-strappo.webp), che porta alla call.

   v46 (16 dicembre 2026)
   · VIGIL: temi aggiornati nella call e in «Ambiti».

   v48 (16 dicembre 2026)
   · VIGIL: nella call fascia dritta con la foto (vigil-call-telefono.webp) al posto dello strappo.

   v49 (17 dicembre 2026)
   · Home e Osservatorio: dati aggiornati (PNE 2026, LEA 2024, OCSE 2025, eventi sentinella 2024);
     nuovo manifesto in PDF.

   v50 (17 dicembre 2026)
   · VIGIL: «Policy brief» al posto di «Vita dell'associazione» in pagina, linee guida,
     Regolamento 1.5 e template.

   v51 (19 dicembre 2026)
   · VIGIL, comitato: ORCID completati; International Editorial Board: Roberta Rolland, membro onorario,
     al posto della voce Sigma.

   v52 (19 dicembre 2026)
   · VIGIL: «Protocolli di ricerca» al posto delle lettere alla direzione; ORCID di Recchia e Rizzo;
     linee guida 1.2, Regolamento 1.6, template;
   · Eventi: convegno Da C.Or.O a C.Or.O concluso, con le foto (coro-2026-foto-1…5.webp); home e news.

   v53 (21 dicembre 2026)
   · VIGIL, comitato: affiliazione (ente, città, paese) sotto ogni nome; sezione «International Advisory Editor» (Rolland) al posto di «International Editorial Board»;
     esce Parozzi, entra Alessandra D’Alò.

   v54 (21 dicembre 2026)
   · VIGIL: piattaforma OJS pubblica su vigil.aniqrc.it; tolta la dicitura «Rivista in preparazione». 
   v55 (21 dicembre 2026)
   · Menu: pulsante «Home» nelle pagine interne (anche VISIONE); «Associati» e selettore di lingua non si sovrappongono più
     (le voci in eccesso si nascondono una alla volta); menu del telefono di nuovo con tutte le voci, anche su VISIONE. 
   v56 (21 dicembre 2026)
   · Home: alla prima visita un selettore sfocato chiede la lingua (italiano / English); la scelta resta memorizzata. 
   v57 (21 dicembre 2026)
   · Accessibilità WCAG 2.2 AA: contrasti, focus visibile, «Vai al contenuto», pausa del nastro notizie, mappa
     dell'Osservatorio leggibile dai lettori di schermo, etichette dei moduli, pagine a 320 px senza scorrimento laterale;
     pannello «Accessibilità» (aniqrc-a11y.js), dichiarazione (accessibilita.html), VISIONE in versione testo
     (visione-testo.html). Tolto il tesserino.
     Prova con il lettore di schermo Orca: selettore di lingua chiuso alla tastiera, titoli animati letti interi,
     richiamo «Installa l'app» con pulsante Chiudi vero, nastro e fonti dell'Osservatorio con nomi chiari.
     Sito dichiarato conforme (accessibilita.html), bollino in home sotto «Seguici su»; tolti dalla home il
     verbale dell'assemblea e dalla pagina del Forum il Workbook (link rotto). Dichiarazione con i riferimenti
     normativi (L. 4/2004, D.Lgs. 82/2022, WCAG 2.2 = ISO/IEC 40500:2025, EN 301 549 V4.1.1): adeguamento volontario.

   v58 (22 dicembre 2026)
   · Home: tolto «In costruzione» dal riquadro del journal.
   · VIGIL, comitato: Quílez Cutillas Facultad de Medicina, Universidad de Zaragoza; ORCID di Alessandra D’Alò;
     nuovo Associate Editor Alessandro Galazzi (Università LUM «Giuseppe Degennaro»).
   · Traduzione inglese del riquadro del journal in home (i18n-en.json?v=13). */

/* v59 (24 dicembre 2026)
   · Accessibilità: voce «Accessibilità» nel menu della home; bordi dei campi dei moduli a 3:1 (#7A818C);
     dichiarazione aggiornata (EN 301 549 V4.1.1 non ancora citata in GUUE, PDF, area /admin/ esclusa);
     titoli inglesi di dichiarazione e versione testuale (i18n-en.json?v=14); VISIONE in testo: titoli delle note
     legali del N. 2 e DOI che vanno a capo; Book of Abstracts con titoli, segnalibri e testo alternativo.
   · Tolta dalla sitemap la vecchia informativa (documenti/Informativa_Privacy_ANIQRC.pdf). */

/* v60 (27 dicembre 2026)
   · VIGIL: carattere definitivo della copertina (vigil-display.woff2) per marchio, sottotitolo e titoli grandi, in
     vigiljournal.html e nei riquadri della home; Hind resta per il testo. Marchio senza punto rosso.
     Aggiornati logo-vigil.svg, logo-vigil-512.png, og-journal.png. */

/* v62 (29 dicembre 2026)
   · VIGIL: più spazio tra lettere e parole nel sottotitolo e nei titoli della pagina del Journal (vigil-font.css). */

/* v63 (29 dicembre 2026)
   · VIGIL: sottotitolo e titoli grandi della pagina del Journal in Instrument Serif (vigil-font.css, instrument-serif-*.woff2);
     il marchio VIGIL resta nel carattere della copertina. Stesso carattere nel titolo del journal in home;
     og-journal.png aggiornata. */

/* v64 (30 dicembre 2026)
   · VIGIL: Camila Cristina Rodrigues tra gli Associate Editors (vigiljournal.html). */

var VERSION = 'aniqrc-v64';
var CORE = [
  './', 'index.html',
  'osservatorio.html', 'toolkit.html', 'nso.html', 'ricerca.html', 'eventi.html',
  'adesione.html', 'privacy.html', 'grazie.html', 'vigiljournal.html',
  'strumenti-campione.html', 'strumenti-kappa.html',
  'aniqrc-bg.js', 'aniqrc-app.js', 'qualita-fx.js',
  'qualita-data.json', 'toolkit-data.json',
  'site.webmanifest', 'favicon.svg', 'favicon-16.png', 'favicon-32.png',
  'apple-touch-icon.png', 'apple-touch-icon-152.png', 'apple-touch-icon-167.png',
  'icon-192.png', 'icon-512.png', 'icon-512-maskable.png', 'og-image.png',
  'og-journal.png', 'logo-vigil-512.png',
  'aniqrc-vigil.css', 'aniqrc-i18n.js', 'aniqrc-a11y.js', 'i18n-en.json', 'accessibilita.html', 'visione-testo.html', 'logo-aniqrc-bianco.svg', 'logo-aniqrc-mosaico.svg', 'logo-vigil.svg', 'vigil-texture.jpg', 'aniqrc-sfondi.js', 'visione-sfondo-2026-12.jpg', 'visione-sfondo-2026-12-m.jpg',
  'visione.html', 'visione-n2-copertina.jpg', 'visione-n1-copertina.jpg',
  'inter-latin-400-normal.woff2', 'inter-latin-600-normal.woff2',
  'bricolage-grotesque-latin-700-normal.woff2', 'bricolage-grotesque-latin-800-normal.woff2',
  'vigil-font.css', 'vigil-display.woff2', 'instrument-serif-latin-400-normal.woff2', 'instrument-serif-latin-ext-400-normal.woff2', 'hind-latin-400-normal.woff2', 'hind-latin-500-normal.woff2',
  'hind-latin-600-normal.woff2', 'hind-latin-700-normal.woff2'
];
/* altri domini che si possono tenere in cache: contenuti che non cambiano */
var STATICI = ['fonts.googleapis.com', 'fonts.gstatic.com', 'cdn.jsdelivr.net'];

self.addEventListener('install', function(e){
  self.skipWaiting();
  e.waitUntil(
    caches.open(VERSION).then(function(c){
      // add singolarmente: un asset mancante non fa fallire tutto
      return Promise.all(CORE.map(function(u){
        return c.add(new Request(u, {cache:'reload'})).catch(function(){});
      }));
    })
  );
});

self.addEventListener('activate', function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.filter(function(k){ return k!==VERSION; })
        .map(function(k){ return caches.delete(k); }));
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function(e){
  var req = e.request;
  if(req.method !== 'GET') return;
  var url = new URL(req.url);
  var stesso = url.origin === self.location.origin;

  // Altri siti: se ne occupa il browser, tranne font e librerie
  if(!stesso && STATICI.indexOf(url.hostname) === -1) return;

  // Pagine: network-first, fallback alla cache, poi alla home
  if(req.mode === 'navigate'){
    e.respondWith(
      fetch(req).then(function(res){
        var copy = res.clone();
        caches.open(VERSION).then(function(c){ c.put(req, copy); });
        return res;
      }).catch(function(){
        return caches.match(req).then(function(r){
          return r || caches.match('index.html') || caches.match('./');
        });
      })
    );
    return;
  }

  // Titoli delle testate: sempre dalla rete; una sola copia in cache per l'offline
  if(stesso && /\/news-feed\.json$/.test(url.pathname)){
    var chiave = new Request(url.origin + url.pathname);
    e.respondWith(
      fetch(req).then(function(res){
        if(res && res.ok){
          var copy = res.clone();
          caches.open(VERSION).then(function(c){ c.put(chiave, copy); });
        }
        return res;
      }).catch(function(){ return caches.match(chiave); })
    );
    return;
  }

  // PDF: sempre dalla rete, così un PDF sostituito su GitHub arriva subito; copia in cache solo per l'offline
  if(stesso && /\.pdf$/i.test(url.pathname)){
    e.respondWith(
      fetch(req).then(function(res){
        if(res && res.ok){
          var copy = res.clone();
          caches.open(VERSION).then(function(c){ c.put(req, copy); });
        }
        return res;
      }).catch(function(){ return caches.match(req); })
    );
    return;
  }

  // Asset: cache-first, poi rete (con runtime cache)
  e.respondWith(
    caches.match(req).then(function(cached){
      if(cached) return cached;
      return fetch(req).then(function(res){
        if(res && (res.ok || res.type === 'opaque')){
          var copy = res.clone();
          caches.open(VERSION).then(function(c){ c.put(req, copy); });
        }
        return res;
      }).catch(function(){ return cached; });
    })
  );
});
