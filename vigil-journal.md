# VIGIL — International Journal of Nursing Safety and Clinical Governance

Rivista scientifica dell'ANIQRC. Storia del titolo: «Primum Nursing Journal (PNJ)» (agosto 2026)
→ «RING — Risk International Nursing Group Journal» (24 settembre) → «VIGÍL» (28 ottobre) →
**VIGIL, senza accento** (novembre 2026). RING è stato scartato perché già esistente.

| Voce | Valore |
|------|--------|
| Titolo | VIGIL — International Journal of Nursing Safety and Clinical Governance |
| Editore | ANIQRC — Via Napoli 369/Q, 70132 Bari · C.F. 93568220722 |
| Executive Editor | Giuseppe Fumai (unica carica pubblicata sul sito, su sua indicazione) |
| Modello | Diamond open access, **CC BY-NC-ND 4.0** (dal PDF della call; prima sul sito CC BY 4.0) |
| Periodicità | Quadrimestrale: 3 numeri l'anno (gen–apr, mag–ago, set–dic) |
| Peer review | Doppio cieco, linee guida COPE |
| Identificativi | e-ISSN in corso di assegnazione; DOI Crossref previsto |

Fonte dei contenuti pubblicati: **Bozza della Call for Abstracts VIGIL 2027 (EN)**, PDF di 2 pagine
«Draft · for board review» (Volume 1 · 2027; date per il numero 2, mag–ago 2027: abstract entro
31 gen 2027, selezione 28 feb, manoscritto 30 apr, revisione mag–lug, pubblicazione ago 2027).
Il PDF usa Inter + Bricolage Grotesque e i colori `#12263A` / `#E63946`: da qui la nuova identità
del sito (vedi `claude/dati-istituzionali-e-changelog.md`).

## La pagina `vigiljournal.html` (9 novembre 2026)

- **Italiano di default, inglese con la bandierina** (pulsante con bandiera UK / Italia nella barra
  in alto). Tutti i testi sono doppi: blocchi `data-l="it"` e `data-l="en"`, nascosti via CSS secondo
  `html[data-lang]`. Lingua ricordata in `localStorage('vigil-lang')`; link diretto `?lang=en`.
- **Testata come nel PDF**: riga «Published by ANIQRC · Diamond open access · Quadrimestrale…»,
  «VIGIL.» grande a sinistra, sottotitolo «International Journal of / Nursing Safety and Clinical
  Governance» a destra, «e-ISSN in corso di assegnazione»; sotto: «Executive Editor: Giuseppe Fumai».
- Fascia **Call for abstracts** sull'immagine pittorica del PDF (`vigil-texture.jpg`).
- **Call 2027: «Pagina in lavorazione»** (decisione del 9 nov, il PDF è ancora una bozza per il board):
  la scheda mostra solo il riquadro in lavorazione; il link della fascia dice «Pagina in lavorazione».
  Giuseppe ha inserito la modifica a mano su GitHub (due righe di `vigiljournal.html`). Date e requisiti
  del PDF restano annotati sopra per quando la call verrà pubblicata.
- **Menu a transizione** (sticky): 12 schede con indicatore rosso che scorre, cambio pannello con
  dissolvenza e scorrimento laterale; ogni scheda ha il suo indirizzo (`#board`, `#ethics`…);
  tasti freccia; pulsante «Tutto in una pagina» (e stampa) che mostra tutte le sezioni insieme.
- Schede: Panoramica (con i 16 principi di trasparenza COPE·DOAJ·OASPA·WAME collegati alle sezioni),
  Il journal, Obiettivi e ambiti, Comitato editoriale, Peer review, Etica e COPE, Accesso aperto e
  licenza, Costi e finanziamento, Per gli autori, Call 2027, Archiviazione e indicizzazione, Contatti.
- **Regola di Giuseppe (9 nov): non definire ciò che non è deciso.** Comitato editoriale: solo
  l'Executive Editor; Direzione scientifica, Editor-in-Chief, Editorial Board e Redazione sono
  riquadri vuoti «In preparazione». Lo stesso per norme per gli autori, procedura di peer review,
  conservazione e indicizzazione, e la call for abstracts (le politiche etiche, il copyright e i costi
  sono stati scritti il 9 nov, vedi sotto).
  Pubblicato solo ciò che è nel PDF della call più i dati istituzionali dell'editore.
- **Politiche v1.0 (9 nov, pubblicate)** in `/home/claude/work/policies.py`, IT+EN: Etica e COPE
  (autorialità ICMJE + CRediT; conflitti di interesse; approvazione etica e consenso; cattiva condotta
  con diagrammi COPE; correzioni, espressione di preoccupazione, ritrattazioni; ricorsi entro 30 giorni
  a un editor estraneo alla decisione, esito definitivo, poi COPE; IA non autrice, uso dichiarato,
  revisori non caricano manoscritti in IA; dichiarazione di disponibilità dei dati). Copyright agli
  autori + CC BY-NC-ND 4.0; autoarchiviazione di preprint (dichiarato all'invio), versione accettata e
  pubblicata senza embargo. Nessun finanziamento esterno (costi tecnici a carico di ANIQRC, lavoro
  volontario), nessuna pubblicità, nessun marketing diretto (solo sito, social, newsletter agli iscritti).
- Sorgente: `/home/claude/work/build_vj.py` (+ `vj.css`, `vj.js`), genera `vigiljournal.html`.
- `journal.html` reindirizza a `vigiljournal.html` (noindex, canonical verso la nuova pagina).

## Marchio

«VIGIL.» in **Bricolage Grotesque ExtraBold**, blu notte, punto rosso (`logo-vigil.svg`,
`logo-vigil-512.png` bianco su blu, `og-journal.png` con testata come nel PDF). Generatore:
`/home/claude/logo/vigil_mark.py`. I vecchi `logo-ring-512.png`, `logo-pnj-512.png` non sono usati.

## Punti aperti

- Composizione del comitato editoriale da pubblicare quando definita.
- Archiviazione a lungo termine e indicizzazione: da scrivere.
- Licenza: CC BY-NC-ND 4.0 nel PDF; verificare la scelta in vista di DOAJ.
- Confermare abbreviazione ISO 4; rigenerare il modello del numero (ancora intestato a RING).
- ISSN, prefisso DOI Crossref: ancora da richiedere.

## Aggiornamento del 16 dicembre 2026

- **Lingua**: inglese lingua principale; a scelta degli autori anche la versione italiana, con un unico DOI.
  Revisione sul testo inglese, che fa fede; versione italiana inviata insieme a quella inglese, altrimenti esce solo l'inglese.
- **Lunghezze massime** per tipologia: tabella nella scheda «Per gli autori».
- **Figure**: solo PNG, almeno 300 dpi a 125 mm (1.476 px), in file separati.
- **Conservazione**: manoscritti rifiutati, relativi pareri e account inattivi 60 giorni; pareri sugli articoli pubblicati nel fascicolo editoriale finché l'articolo è pubblicato.
- **E-mail unica della redazione**: vigil@aniqrc.it (non più journal@ né l'indirizzo personale).
- **Regolamento della peer review 1.4** (IT e EN): art. 2, 6, 11 e 20.
- **OJS** installato su vigil.aniqrc.it, non ancora aperto al pubblico: la frase «in fase di configurazione»
  resta finché la piattaforma non apre.
- **Scheda «Modelli e linee guida»** (`#templates`): norme per gli autori in PDF (IT, EN), modelli Word, ZIP completo.
- **Nuove tipologie**: Governo clinico e procedure (peer review), Vita dell'associazione (senza peer review; dal 17/12/2026 sostituita dai policy brief).
- **Sigma**: voce tolta dal comitato il 19/12/2026 (v51); blocco «Endorsing Partners» e logo da inserire dal 21 gennaio 2027,
  con il logo presente sulla copertina del template Word del numero.

### v41 (16 dicembre 2026, sera)

- **Barra fissa** con dodici voci sempre visibili: una riga da computer, due da tablet, tre da telefono.
- **Pulsante «Invia il tuo lavoro»** accanto alla call. Per attivarlo, in fondo a `vigiljournal.html` cambiare
  `INVII_APERTI=false` in `INVII_APERTI=true`: porterà a OJS.
- **Testi alleggeriti**: tolti Panoramica, elenco dei 16 principi di trasparenza, numeri e stati delle sezioni, aree
  editoriali, norme già presenti nei PDF. Le regole etiche sono invariate, a fisarmonica.
- **v42**: comitato diviso per sezioni in ordine gerarchico, con soli titoli e ORCID (tolte affiliazioni e aree).
- **v43**: sottotitolo a destra del titolo su due righe, loghi DOAS e OJS al posto di «Volume 1 · 2027», call «Open call»,
  scheda «Numeri pubblicati» (vuota), «Modelli» diventa «Template per submission».
- **v44**: testata senza punto rosso; «VIGIL» e sottotitolo alla stessa altezza.
- **v45**: riquadro della call con tutti i temi e lo strappo della foto di copertina del primo numero
  (`vigil-call-strappo.webp`, foto di Hazel Z, Unsplash), che sostituisce il collegamento «Vai alla call».
- **v46**: temi. Tolti assistenza ostetrica e missed nursing care; aggiunti nursing quality improvement, management del nursing,
  modelli organizzativi, framework, medicina di prossimità; FMEA e HFMEA in evidenza nella call.
- **v48**: fascia dritta con barra bianca sopra e foto fino al bordo (`vigil-call-telefono.webp`) al posto dello strappo;
  `vigil-call-strappo.webp`, se presente, non serve più.
- **v50**: «Policy brief» (con peer review, 2.000 parole) al posto di «Vita dell'associazione»; linee guida 1.1, Regolamento 1.5.
- **v51**: ORCID di Ruta, Galasso, De Ruvo, Parozzi, Zerulo, Quílez Cutillas e Loseto; International Editorial Board: Dr Roberta Rolland, PhD, RN, FNP, membro onorario.
- **v52**: «Protocolli di ricerca» (4.000 parole, riassunto 300, 5 tabelle o figure, 40 riferimenti, peer review) al posto di «Lettera alla direzione»; ORCID di Recchia e Rizzo; linee guida 1.2, Regolamento 1.6.
- **v53**: comitato con l’affiliazione di ciascun membro (ente, città, paese); sezione «International Advisory Editor» (Rolland) al posto di «International Editorial Board»; esce Parozzi, entra Alessandra D’Alò.
- **v54**: piattaforma OJS pubblica su vigil.aniqrc.it.
- **v58**: Quílez Cutillas Universidad de Zaragoza; ORCID di D’Alò; Associate Editor Alessandro Galazzi (LUM).
