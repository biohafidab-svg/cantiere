# Passaggio · piattaforma cantiere con il Capitano · da v0.24.0

Documento per ripartire in una nuova chat. Si legge dall'alto in basso.
Primo messaggio da scrivere nella chat nuova:
«Leggi PASSAGGIO.md nel repo biohafidab-svg/cantiere e riparti da lì.»

---

## 1. Il progetto in breve

- **App:** un solo file, `cantiere.html` (versione 0.24.0).
  - Pubblicata: https://biohafidab-svg.github.io/cantiere/cantiere.html
  - Repo: `biohafidab-svg/cantiere`.
- **Firebase:** cantiere-capitano (non è quello della SIEM). **Progetto:** C6322, nave 6321.
- **Utente:** Hafid.
  - Scrive in italiano e usa solo un telefono Android con Brave.
  - Nell'app ha il ruolo «capo».
  - Il capo cantiere vero è Luigi, un'altra persona.
- **Il Capitano:** assistente AI dentro l'app (Gemini, con la chiave sul telefono di chi lo usa). Parla, apre schede e disegni, cerca guasti.

## 2. Regole di lavoro (da rispettare sempre)

**Le parole di Hafid**
- «prendi nota» = annota e aspetta.
- «fammi un esempio» = file HTML in `esempi/`, con dati finti.
- «vai» = scrivi il codice, prova con dati finti (Playwright), pubblica, poi resoconto in italiano.
- Si scrive codice solo dopo «vai». «ok», «sì» o una scelta da sola non sono un vai.

**Come si lavora**
- Se c'è una soluzione migliore di quella che propone Hafid, dirlo subito.
- Nei resoconti tenere separati fatti, prove con i loro limiti, ipotesi e proposte. Meglio «non determinabile» che una stima data per certa.
- Consegnare solo i file cambiati: Hafid li carica su GitHub dal telefono.

**Stile dell'app**
- LED, compatto, poco scroll sul telefono, sezioni che si chiudono con le frecce.
- Le spiegazioni stanno dietro un (?) piccolo. Niente emoji.

**Sicurezza**
- Mai `chiave-madre-siem.json`, mai chiavi API in file, copie o backup.
- La chiave Gemini sta solo sul telefono di chi la usa (`cant-gem`). La chiave di riserva sta fuori dal telefono.
- Prima di pubblicare, cercare chiavi in ogni file: `grep -E 'AIza[0-9A-Za-z_-]{30,}|gsk_'`.
- Le note del carattere stanno solo sul telefono del capo.
- Mai nomi veri negli esempi. Nelle prove solo chiavi finte.
- Nel file dell'operaio niente chiavi AI, PIN, Gmail o numeri di telefono.
- Il Capitano non consiglia lavori sotto tensione: scrive «⚠ da verificare sullo schema».
- Non toccare il Firebase della SIEM.

**Dati privati**
- Disegni veri della nave, libretto e quadretti NON vanno su GitHub: si mandano solo come file privati in chat.
- Nessun dato personale dal file SIEM.

## 3. Come si pubblica (procedura)

1. Lavorare su una copia, es. `lav/c.html`, partendo dal `cantiere.html` pubblicato.
   - Per rifare la copia si parte sempre dal file pubblicato e si sostituiscono moduli interi. Niente sostituzioni con indici o regex fragili.
2. Controllo sintassi: `node strumenti/sint.js c.html`. Deve dire «script 3 errori 0».
3. Prove Playwright (in `prove/`): t39, t42, t44, t46–t53. Devono dare «TUTTO OK» / 0 KO.
   - Le prove leggono il progetto da `PROG`, di default `/home/claude/an/piatt/progetto-C6322.json`. È un file privato che Hafid deve allegare.
4. Pubblicare:
   ```
   cd cantiere && git pull -q --rebase
   cp ../lav/c.html cantiere.html && cp ../lav/t5x.js prove/
   grep -E 'AIza[0-9A-Za-z_-]{30,}|gsk_' …    # deve dare 0
   git -c user.name=biohafidab-svg -c user.email=biohafidab-svg@users.noreply.github.com commit -m "…"
   git -c push.negotiate=true push -q
   ```
   - Il messaggio di commit finisce con le righe di attribuzione (Co-Authored-By e Claude-Session).
5. Mandare a Hafid solo i file cambiati.

**Regole del codice**
- I moduli nuovi vanno prima del primo `</script>` dopo `id="cant-js"`. Il CSS va prima di `</style></head><body>`.
- A ogni versione si aumenta `VER='0.xx.0'`.
- Nel codice mai scrivere `</script>` o `<script>` per intero: usare `'<'+'/script>'` e `<scr'+'ipt>`.
- Le funzioni dichiarate si possono avvolgere riassegnandole: `push`, `capisciPre`, `eseguiPre`, `disChat`, `v8Mostra`, `v9Punto`, `riuPresenta`, `carta0`, `pinRiass`.
- **ANIMA** (le capacità del Capitano):
  - `ANIMA.blocco('guasti')` dà il blocco, poi si aggiungono `b.azioni.x={semplice,desc,dati,fai}`.
  - Dopo le aggiunte va richiamato `ANIMA.registra(b)`.
  - `fai` deve essere sincrona.
  - `anTool('fai',{azione,...})` esegue un'azione.

## 4. Cosa c'è nell'app (moduli principali)

**CAVI** (v18): il visore dei disegni dal libretto.
- `CAVI.apri`, `tipo`, `pianta`, `cavoDi`, `vola`, `vbIntorno`, `vbTutto`, `ridim`, `importa`, `bin`, `grafo`, `segui`.
- Sul server:
  - `dis/lib/_i` (indice), `dis/lib/t/<T>`, `dis/lib/img/<pag>`, `dis/lib/bin/<pag>`, `dis/lib/conf`;
  - dalla v0.21 anche `dis/lib/q/<T>`.

**GSM()** (v19): il motore puro del cerca guasti.
- `it`, `cerca`, `classe`, `analizza` (tavola dei punti frutti SN/DX, cavi vicini), `ipotesi`, `sintomo`.
- Vale anche nel file «cerca guasti» per l'operaio.

**v20**: il Capitano tecnico.
- Sessione `GSX`: `v20Cerca` → `v20Avvia` → `v20Passo` / `v20Risposta`.
  - Una domanda alla volta, «Ora va?»; con «va» il caso si chiude come risolto.
- Riunione con i grafici in chat.
- Penthouse riconosciuta a voce.

**v21** (nuovo): il quadretto vero.
- `v21Inj` aggiunge al tipo le schede «quadretto» (pagine One Line Diagram) e mette sui cavi `termico`, `rele` e `releTes`.
- `v21Quad` accende termico (arancio), relè (azzurro) e morsetti (colore del cavo; tratteggio = vicino) e disegna il percorso.
- `v21Strip` è la striscia «ID02 → K2 ▣ → 25-26».
- Azione `guasti.quadretto`.
- Il file `quadretti-C6322.json` (tipo `cantiere-quadretti`) si carica da Importa libretto e riprende da dove si era fermato.

**v22** (nuovo): il Capitano decide come un tecnico (troubleshooting decisionale). I vecchi punteggi fissi sono stati tolti.
- **Ogni ipotesi ha due numeri:**
  - `kd` = tipo di controllo;
  - `p` = probabilità. Parte da una tabella `PRI[kd][sintomo]` e si aggiorna con i casi risolti: peso = 10·priore + n risolti;
  - `c` = costo in minuti, dalla tabella `COSTO`. Esempi: tessera 0,5, termico 1, relè 3, frutti 6, morsetti 8, pezzo 10, carta 15, stesura 25, controsoffitto 35. Il consiglio del capo costa 1 e ha priore 0,30, quindi va in cima.
- **Ordine:** `p/c` decrescente (`GS.ordina`). Si assume un solo guasto.
- **Dopo «non va»:** il controllo esce e le altre probabilità si ricalcolano.
- **Misure** (`GS.prova` + tabella `PROVE`): «il K2 scatta», «non scatta», «0 V / tensione ai morsetti», «termico su / giù», «al frutto arriva tensione». Cambiano i pesi per zona (`ZONA`: monte, quadro, valle, carta).
  - L'azione `guasti.risposta` ha il campo `misura`.
  - Le frasi brevi le capisce l'app da sola, senza AI.
- **Passo:** «Passo n (p%, ~c min): Vado al quadretto / Torno alla pianta. …».
- **Scheda in chat:** mostra le % e i minuti.
- **↩ pagina prima** nel visore (`GSX.storia`).


**v23** (nuovo): penthouse dai PDF.
- File privato `penthouse-C6322.json` (tipo `cantiere-penthouse`, campi `T` e `t` = tipo completo). Si carica da Importa libretto: scrive solo `dis/lib/t/PENTHOUSE` e la sua voce nell'indice, gli altri tipi restano.
- Dentro: cavi tracciati in automatico sulle pagine intere 195 (DK8 pavimento), 198 (DK8 soffitto intero), 203 (DK7 pavimento), 207 (DK7 soffitto intero); `altre` = linee senza numero; 62 cavi con termici ACB dalla legenda; `catene` = cucito DK8 (gruppi LR/DR/BD/BA…, punti in ordine, coppia alimentazione + bus DALI). Tutto «da confermare».
- Prova `t53` (dati finti; con `PH=<file>` prova anche il file vero).
- v0.23.1: Importa libretto non usa più confirm() del browser (su Android a volte non compariva e non succedeva niente): conferma «Carica / Annulla» dentro la pagina.
- Strumenti nuovi in `strumenti/`: `etic.py` (scritte ruotate), `cavi2.py` (cavi dalle linee tratteggiate: ogni trattino si unisce solo al più vicino), `luci2.py` (catene dalla pagina luci), `allinea.py` (pagina luci → soffitto: scala 0,886), `tipo_ph.py` (monta il file per l'app).

**v24** (nuovo): il Capitano non si ripete, e ha il sapere tecnico.
- `cavi.mostra` decide subito, senza aspettare, se la richiesta corrisponde a più cavi. In quel caso dà una sola risposta con l'elenco completo raggruppato per descrizione («5, 7, 9 e 135 alimentazione fan coil 230 V. Quale numero?») e mette la scelta in sospeso (`V24P`, vale 3 minuti). Prima la lista partiva dopo, con `cap`, e si aggiungeva a «Apro il disegno…».
- Con la scelta in sospeso: «sì / vai / ok» chiede il numero; «il 27» o «il secondo» apre quel cavo (anche senza AI, in `capisciPre`). `cavi.tutto` non riprende un cavo vecchio («Rifaccio il giro del 43»).
- Aprendo un cavo risponde con i dati: «Apro il cavo 129 del PENTHOUSE: …, morsetti …, termico …».
- `push`: la stessa risposta del Capitano entro 60 s esce una volta sola; le domande di cortesia in coda («Ti serve altro?», «Vuoi vedere qualche arrivo?», «Ti servono altre informazioni?») vengono tolte.
- **Sapere tecnico per tipo:** file privato `sapere-C6322.json` (tipo `cantiere-sapere`, va in `dis/lib/sap/<T>`), per ora PENTHOUSE. Contiene: legenda termici ACB01-15 (pag. 185), relè K1-K4 e K EM Finder, domotica Vimar (V0-V7), 62 cavi per gruppo (luci DALI, luci, balcone, emergenza, prese 230, prese 120, tende, fan coil, servizi), cavi mancanti e domande aperte. Blocco ANIMA `sapere`: il riassunto entra nello stato del Capitano; `sapere.leggi` cerca le righe per parole o numero di cavo. Hafid ha detto che il sapere può stare sul server.
- Prova `t54`.
- Nota: i 3 KO di `t39` erano il filtro dei doppioni: risolto nella v0.26.

**v25-v26** (7/12)
- v0.25: penthouse solo pagine intere (`v25N`, `v25Marca`, `v25Vis`; i pezzi restano sul server). v0.25.1: il menu conta il libretto («N tipi · M tavole») e c'è l'elenco per tipo. v0.25.2: «apri il disegno» carica prima l'indice (prima la prima richiesta andava a vuoto), risposta in chiamata «Fatto: apro…», niente nuovo saluto se la chiamata riparte entro 5 minuti. v0.25.3: scegliendo un tipo dal menu ▾ si apre una pagina intera.
- **v0.26.0 · correggere i percorsi col Capitano** (codice nella chiusura di `CAVI`, dopo `trSalva`; esportato come `CAVI.v26`):
  - `segui(pg,da,a,maxd,op)`: `op.pen` (Map «u|v» → moltiplicatore, per le alternative), `op.ev` (punti da evitare `[x,y,r]`), `op.f(A,B)` (costo ×0,35 vicino ai numeri del cavo stampati sul disegno), `op.nodi` (nodi usati).
  - Bottoni nella correzione: «è sbagliato» (proposte, la prima è quella con più numeri del cavo vicino; ogni tocco la successiva; ↩ torna a prima), «togli» (percorso vuoto, partenza e arrivi restano; Salva lo salva vuoto), «✗ non da qui» / «● passa di qui» + tocco (ricalcola), «pulisci».
  - Arrivo per nome: «deve andare al fan coil» cerca la scritta tra le etichette della tavola (anche in chat scritta, `capisciPre` → `f:'v26'`).
  - Tavola: senza cavo scelto, «⌫ togli automatici · N cavi» con conferma; restano i cavi ✓ e le linee `man:1`. Copia sul server in `dis/lib/tolti/<T>/<pagina>/<ts>`, «↩ rimetti» (anche a voce).
  - Salvataggio: le linee salvate a mano hanno `man:1`, i pezzi in fila vengono uniti (`unisci`) e semplificati.
  - Velocità: spostando il disegno in correzione i pallini non vengono ridisegnati (si rifanno solo se lo zoom cambia più del 20%); i quadratini delle curve solo sul tratto scelto quando i punti sono più di 150; `evidenzia` unisce i pezzi (meno linee da animare).
  - Blocco ANIMA `percorso` (capo): `sbagliato`, `togli`, `arriva`, `salva`, `tavola` (chiede conferma), `rimetti`.
  - File privato `etichette-C6322.json` (tipo `cantiere-etichette`, strumento `strumenti/estrai_etichette.py`): numeri e scritte (anche girate, verso di lettura dalla matrice del carattere) delle pagine PDF 195, 198, 199, 203, 207, più le partenze dal bordo del PD*215XT. Import → `dis/lib/et/<T>` e partenze aggiunte a `dis/lib/of/<T>` (riportate nelle coordinate della pianta).
- Controllo generale v0.26: risolti
  - la risposta uguale entro 60 s spariva anche quando la persona aveva chiesto di nuovo (era la causa dei 3 KO di `t39`, ora 33/33);
  - `window.CAVI` è sempre undefined (`CAVI` è `const`): usato `typeof CAVI`;
  - cabine tolte all'operaio: la scheda «le mie» e la riga fissata si ridisegnano; il rapportino non parte per una cabina che il capo gli ha tolto (`cant-tolte` in LS; la cabina di un collega segue il suo giro «vuoi farla tu?»);
  - spia: «ricollego…» (arancio) quando il telefono ha rete ma il server non è ancora collegato, «senza rete» solo senza rete;
  - Capitano: regola in «COME PARLI» per parlare da collega elettricista, al passato per quello che è già fatto, senza risalutare.
- Prove: `t55` (pagine intere, menu, chiamata), `t56` (correggere i percorsi), `t57` (tutte le pagine del menu senza errori), `t58` (cabine tolte). `t47` aggiornata (i pezzi in fila diventano una linea).

**v27** (8/12, notte) · Capitano rifatto «da collega», disegni per ponte, cervello sul server
- **TAPPE** (registro unico, definito prima di `push`): liste `uscita`, `capisco`, `esegui`, `importa`. Ogni pezzo ha un nome; una versione nuova fa `TAPPE.metti(lista, stesso nome, fn)` e SOSTITUISCE quella vecchia. Niente più `{const o=push;push=…}`: tolti gli involucri su `push`, `capisciPre`, `eseguiPre`, `CAVI.importa`. `TAPPE.nomi()` mostra cosa c'è.
  - uscita: `focus` (di cosa si parla) → `voce` (via le domande per offrire, via gli asterischi, conferme che cambiano `cptOk`, proposta solo se si insiste `cptProposta`) → `faiTesto` → `chiaro` → `doppioni`.
  - capisco/esegui: `cervello` (risposte pronte) → `collega` (sì/no alla proposta, «quadretto 2», «nel quadretto», «evidenzia il 27», «penthouse») → `disegni` (pavimento/soffitto/luci/quadro, torna al ponte, sigle) → `percorso` → `scelta-cavo` → `riunione-gsx`.
  - importa: un solo dispatcher legge `"tipo"`/`"formato"` dalla testa del file; `cantiere-pacchetto` = più file in uno (indice sulla prima riga, parti lette a pezzi, ripresa); ogni caricamento si scrive in `dis/lib/carichi`.
- **Velocità chat scritta**: `gTempo`/`gLento` (mediana > 8 s o fermo per tempo → si parte dalla riserva per 15 min), primo tentativo 11 s, `thinkingLevel:'minimal'` (se rifiutato → low → niente), tempo di ogni risposta nel registro (`nlog('ai-tempo')`, `cant-ai-tempi`).
- **Disegni per ponte**: bottoni ▦ DK8 / ▦ DK7 / ▦ quadro (`d27Fila`): disegni in fila, un tocco = un disegno solo. Sovrapposti solo con `PREF.sovr27` (capo, bottone in Disegni e cavi). Navigazione `d27Vai` (stesso punto con `al` delle etichette), sigle `d27Sigla` (legenda dal sapere, posizioni da `sig` delle etichette). Azioni ANIMA `disegni.vai`, `disegni.fila`, `disegni.sigla`; quadretto con `numero`; il cavo dice «Quadretto 2 del …».
- **Cervello sul server** (`dis/cervello`, prima: `dis/cervello_prima`): formato `cantiere-cervello` v2 con sin, regole, frasi, parla, ok, risposte, sapere per tipo. Il capo lo carica (Anima ⬆ o Importa libretto) e vale per tutti; `cervPrima()` torna indietro. Pagina «📋 Cosa c'è caricato» (`SH.caricato`).
- Etichette v2: `al` (allineamento sul pavimento) e `sig` (sigle luci). Sapere penthouse con le sigle DK8 (tabelle 208-209). Reset B toglie anche bin, q, of, sap, et, tolti, carichi.
- Pulizia: tolte 7 funzioni mai usate (agGriglia, agLeg, agSub, v21Cerca, v7Comb, v9Testo, whVuoto), `V24CORT`, `V24U`, la vecchia tappa «cortesia».
- Strumento `strumenti/pacchetto_disegni.py`: il libretto NON va nel pacchetto (ricaricarlo riscrive tavole e percorsi corretti).
- Prove: t59 (voce, quadretto, insistenza, velocità), t60 (disegni per ponte), t61 (importa, pacchetto, caricato, cervello), t62 (frasi vere di Hafid).

**Officina**
- Nella fila dei cavi, i cavi del tipo non tracciati sono tratteggiati, con il contatore «tracciati/totali».
- Con un tocco su un cavo tratteggiato parte il tracciamento a mano (`trApri`), con «segui» sulle linee del disegno.
- File privato `officina-C6322.json` (tipo `cantiere-officina`, va in `dis/lib/of/<T>`): partenze dei cavi lette dal PDF. Per ora solo PENTHOUSE pag. 192, DK8 pavimento 1: 24 cavi dal bordo del PD*215XT. La traccia nuova parte già dal quadro.

## 5. Strumenti (cartella `strumenti/`, Python + pdfplumber)

Gli script hanno i percorsi della vecchia sessione (`/home/claude/...`): vanno adattati.

| file | cosa fa |
|---|---|
| `estrai.py` | dalla pianta del PDF: linee colorate → cavi, partenza, arrivi |
| `binari2.py` | le linee vere del disegno (per «segui»), pagina per pagina, riprende |
| `termici.py` | legenda dei termici dalle pagine potenza (vecchio, sostituito da quad.py) |
| `costruisci.py` | monta `libretto-C6322.json` (tipi, immagini, binari) |
| `quad.py` | legge una pagina quadretto: termici, relè (ingresso/uscita/bobina), morsetti, sigle dei fili ruotate, catene sigla → relè → termico |
| `build.py` | crea `quadretti-C6322.json` (dati e immagini a 160 dpi in grigio) |
| `sint.js` | controllo sintassi degli script dentro `cantiere.html` |
| `estrai_etichette.py` | numeri dei cavi e scritte (anche girate) + partenze dal quadro → `etichette-C6322.json` (privato) |

**File privati da allegare nella chat nuova** (non sono su GitHub)
- `b.pdf`: il booklet della nave 6321, 207 pagine.
- `libretto-C6322.json` (56 MB) e `quadretti-C6322.json` (14 MB).
- `progetto-C6322.json`: il progetto per le prove.

## 6. Fatti sul libretto C6322

**Pagine per tipo di cabina**
- 17 tipi: S01, S01F, S02, SS01, SS01I, SS02B, SS02C, SS05, SS06, SS07, SS03, SS04, SS04B, HS01, HS02, HS01I, PENTHOUSE.
- In `tipi[T].pagine` ci sono:
  - `potenza` = quadretto (One Line Diagram);
  - `ladder` = schema a scala dei relè;
  - `segnali`;
  - `pavimento`;
  - `soffitto`.
  - Esempio, S01: potenza 58-59, ladder 60-61, segnali 62-65, pavimento 66, soffitto 67.
- Conteggio delle pagine per genere: segnali 34, ladder 31, potenza 23, pavimento 21, soffitto 19, programmazione 4, altro 24.

**Quadretti**
- **Sigle dei fili** (es. R1, S1, T2, N2, Y1) scritte ruotate.
  - Il percorso si trova seguendo la stessa sigla:
    - sopra il morsetto;
    - all'uscita del relè, nella stessa colonna dell'ingresso;
    - all'uscita del termico.
  - Le colonne vicine a A1/A2 sono la bobina del relè.
  - I relè con bobina sulla sigla del contatto tessera (es. S9) sono «della tessera».
- **Risultato:** termico trovato per 442 cavi su 569 (contati sui 17 tipi).
  - Vanno bene: S01, S02, SS01, SS02B/C, SS03, HS01, HS02.
  - Pochi percorsi: SS04, SS05, SS06, SS07 e penthouse (termici ACB01…, legenda non scritta). Penthouse: 12 su 38.
- **Varianti A e B:** a volte ci sono due pagine dello stesso quadretto (es. 58 e 59: la B è «valida solo da FR.152 a FR.276», con I03 e K3 per il balcone). L'app ancora non sceglie la variante giusta per la cabina.
- **Asterisco** = cavo fuori dal controllo della tessera.
- **Legenda S01:**
  - ID01 = 220 V luci e prese;
  - ID02 = prese 127 V;
  - I03 = luci esterne (solo FZ1);
  - I04 = presa pulizie;
  - I05 = emergenza;
  - I06 = fan coil.

**Piante**
- Scala circa 1:30 (95 pt per metro).
- Frutti:
  - MT = presa USA 127 V + USB;
  - MS2 = 2 schuko + USB;
  - MA = interruttore;
  - MC = USB A+C;
  - MN = schuko.
- **Buchi trovati nei dati:**
  - nella HS01I (es. cabina 8024) il cavo 25 non è tracciato sulla pianta;
  - il 27 corre lungo il bordo della cabina.


**Penthouse (6/12, con Hafid)**
- DK8 e DK7 sono due cabine, ognuna con il suo quadro PD*215XT; stesso schema. I cavi «/1» (15/1, 17/1, 27/1, 45/1) e ACB014 solo DK7.
- Quadretto pag. 183-185; la legenda ACB01-ACB15 c'è a pag. 185. Sul disegno ACB010/012/014 hanno 3 cifre.
- Pagine: DK8 pavimento 192-194 + 195 intera; soffitto 196-197 + 198 intera («CEILING - 3»); 199 luci (gruppi). DK7: 200-202 + 203; 204-206; 207 è il soffitto intero con i cavi, senza gruppi (ci sono F1-F19, PL01, MT01: da chiedere). 209-214 tabelle di programmazione: lasciate da parte.
- Cucito = coppia rosso alimentazione + viola bus DALI. Coppie: 35+55, 51+53, 33+57, 31+59, 25+61.
- Pagina luci: i numeri sui faretti sono l'ordine del cucito; il punto 1 è dove arriva l'alimentazione dal quadro.
- Più cavi con lo stesso numero: 47a-47j, 137a-137c (non ancora divisi sul disegno).
- Metodi scelti: A «cavo in mano» + B «catene» (STESURA e GUASTO a dimezzamento), poi C collaudo per termico. Esempio: `esempi/penthouse-metodo.html`. Da fare nell'app: la scheda delle catene (B) e il collaudo (C).
- Idea di Hafid: sezione penthouse da mandare con link (proposta: link all'app in «modo penthouse» con accesso, niente disegni pubblici).

## 7. Prossimo lavoro: il Capitano come vero tecnico che sfoglia le pagine

**Obiettivo (parole di Hafid):** il Capitano si comporta come un tecnico umano. Apre il disegno, scambia le pagine per capire il problema, mostra l'ipotesi tracciando nel disegno e chiede una cosa alla volta.

**Proposta da confermare con Hafid** (non è ancora codice)

1. **Fascicolo del cavo.** Per ogni cavo, un riassunto che unisce tutte le pagine del tipo:
   - pianta pavimento/soffitto: arrivi, punti frutti, cavi vicini;
   - quadretto: termico, relè, morsetti, vicini veri;
   - ladder: cosa comanda la bobina del relè (tessera, pulsante, dimmer);
   - segnali, se il cavo c'è.
   - Va dato al Capitano nello stato, così ragiona su dati veri e non inventa.
2. **Sfoglia come un tecnico.** Ogni passo dice da che pagina parte e perché ci va, e la pagina cambia con un'animazione breve. Esempio: «Vado al quadretto: il 25 passa dal K2. Ora lo schema a scala: la bobina del K2 prende dal contatto tessera S9».
   - Ogni passo ha un ↩ per tornare alla pagina di prima.
3. **Il ladder diagram.** Estrarre dalle pagine ladder (31 pagine) bobine, contatti e cosa li comanda, come fa `quad.py` per i quadretti. Serve per i passi «il relè non scatta → controlla il comando».
4. **Controllo incrociato tra pagine** per trovare errori del disegno:
   - un cavo sulla pianta ma non nel quadretto (o il contrario);
   - una tensione che non torna (127 V sulla presa 230);
   - un termico diverso tra legenda e percorso.
   - Il Capitano lo dice come ipotesi «DISEGNO».
5. **Ragionamento da tecnico.** Dopo ogni risposta (va / non va / cosa ha misurato), l'app ricalcola le ipotesi con quello che si è escluso. Esempio: «il K2 scatta» esclude tessera e bobina e porta a uscita del relè e morsetti.
   - Il Capitano spiega in una frase perché passa al controllo dopo.
   - Hafid può dire la misura («ci sono 0 V sui morsetti 25-26») e l'app la usa.
6. **Variante A/B** del quadretto scelta dalla posizione della cabina (FR), quando l'elenco cabine ha l'ordinata.
7. **Correzioni del capo:** dalla scheda quadretto il capo può correggere termico e relè di un cavo, come fa già con il tracciato.

**Da chiedere a Hafid prima di partire**
- Le priorità tra i punti 1–7.
- Se vuole prima un esempio («fammi un esempio» della sfogliata delle pagine).

## 8. Non verificato / aperto

- **FATTO in v0.26.0 (vedi sezione 4): correzione veloce, togli, è sbagliato, ✗/●, arrivo per nome, etichette.** Note di prima:
- **Correzione cavi lenta (nota di Hafid, 7/12, con screenshot).** PENTHOUSE, cavo 55 in correzione: «801 tratti · 39 arrivi». Sul disegno ci sono migliaia di pallini e quadratini uno vicino all'altro e cerchi enormi; lo spostamento e lo zoom diventano molto lenti.
  - **Ipotesi:** un elemento SVG per ogni pallino o maniglia di ogni tratto, ridisegnati a ogni movimento (`ridim` + `disTr`). In più i tracciati automatici della v23 sono spezzati in tantissimi tratti piccoli.
  - **Da fare:**
    1. semplificare i tratti (unire quelli in fila, Douglas-Peucker) quando si apre la correzione;
    2. maniglie solo sul tratto scelto, o solo su quelli dentro lo schermo allo zoom attuale;
    3. linea disegnata come un solo `path`;
    4. arrivi vicini raggruppati;
    5. grandezza dei cerchi con un limite.
  - Va fatto insieme ai 3 punti chiesti il 7/12 (vedi sotto).
- **Chiesto da Hafid il 7/12: «fai tutti i 3 insieme».**
  1. Togliere i tracciati automatici con un tocco, per cavo o per tavola, anche a voce; quelli fatti o confermati a mano restano.
  2. «È sbagliato» → il Capitano propone 3-4 percorsi diversi sulle linee del disegno; con un tocco si dice «non da qui» o «passa di qui» e si ricalcola; «deve andare al fan coil» usa la scritta sul disegno come arrivo.
  3. Tracciamento automatico che usa i numeri stampati lungo i cavi e il colore, per non saltare su un altro cavo.
  - **Esempio fatto:** `esempi/correggi-percorso.html` (dati finti). Si aspetta il «vai».
- **Penthouse: solo pagine intere — FATTO in v0.25.0 (7/12).** Modulo `v25`: `v25N(T,p)` riconosce i pezzi (parte/titolo con PAVIMENTO/FLOOR 1-3, SOFFITTO/CEILING 1-2, e ogni soffitto DK7); `v25Marca` sposta le loro linee in `_liv` solo in memoria (sul server restano); `v25Vis` porta su una pagina intera; tavole nascoste nei bottoni; stato del Capitano con la regola. Sapere aggiornato (numeri di pagina del riquadro, pagine da usare). Prova t55. Note di prima: Numeri del cartiglio (x/213) = pagina PDF − 1. Controllato sul PDF:
  - DK8 si tengono 194 FLOOR (intera), 197 «CEILING - 3» (è il soffitto intero, nonostante il nome) e 198 LIGHTS (solo gruppi LR/DR/BD…, niente cavi). Si tolgono 191-193 (floor 1-3) e 195-196 (ceiling 1-2).
  - DK7 si tengono 202 FLOOR (intera) e 206 LIGHTS (intera, con quadro e cavi). Il soffitto ha solo pezzi (203-205, ceiling 1-3) e manca una pagina intera: da decidere con Hafid. Si tolgono 199-201 (floor 1-3).
  - La 207 (PDF 208) è un dettaglio e non è della penthouse. La vecchia nota «207 soffitto intero DK7» usava il numero PDF: era la DK7 LIGHTS.
  - Conseguenze: le partenze dell'officina oggi sono sul floor 1 (cartiglio 191) e vanno riportate sul FLOOR intero (194); le linee già salvate sulle parti tolte vanno spostate o perse (finora quasi tutte automatiche); il file `cantiere-etichette` si fa solo sulle pagine che restano.

- **Note di Hafid, 8/12 (aspettare il «vai»).** Esempio privato fatto: `penthouse-unita (privato).html` (generatore `gen.py` + `tpl.html`, cartella privata `ph3`, mai su GitHub).
  1. **Pagina luci:** ha sigle sue (LR, DR, BD, BA, SR, SP, OS, VE, WL…) e il Capitano non ne sa niente. La legenda è nelle tabelle di programmazione (cartiglio 208-209 per DK8, 210-213 per DK7), che sono immagini: DK8 letta a vista nell'esempio; DK7 ancora da leggere. Sul disegno ma non in tabella: VE1, VE2, SP98, BD7, BD9, WL-L, WL-R, LR15 (in tabella LR14 due volte). Le righe sotto (pulsantiere → quale sigla accendono) non sono ancora lette.
  2. **Quadro:** il Capitano non sa su quale quadretto (1, 2 o 3) sta un cavo/morsetto. Il dato c'è (`V21Q`/quadretti: `cavi[c].pag`, PDF 183-185 = quadretto 1-3, cartiglio 182-184) ma non arriva nelle sue risposte né in «mostra nel quadretto».
  3. **Una pagina per ponte:** DK8 = pavimento + soffitto + luci sovrapposti e allineati sui muri (allinea.py: soffitto ×1,0 +102/−18; luci ×0,884 +238,5/+258; DK7 luci ×0,972 +52,5/+19,5), con strati accendi/spegni e modo «in fila». **Quadro** = i 3 quadretti in una pagina (uno sotto l'altro per il telefono).
  - Nell'esempio: tocca una sigla → cos'è (tipo, stanza, DALI/acceso-spento); «cavo 27» → quadretto, termico, relè e dove compare il numero sui disegni. Sulla pagina luci DK8 i numeri sono l'ordine del cucito, non cavi: esclusi.
- **FATTO in v0.27 (vedi sezione 4). Richiesta di Hafid, 8/12 01:13: rifare il Capitano «da collega umano».**
  - Disegni: tutti e due i modi (sovrapposti e in fila); il Capitano deve saper navigare tra i disegni (ponte unico con strati, quadro unico con 3 quadretti).
  - Niente domande ripetute («Vuoi fare un controllo?», «Vuoi vedere un arrivo?», «Serve altro?»). Proporre «vuoi vederlo nel quadro/disegno?» solo se la persona insiste sulla stessa cosa. Conferme brevi e varie («Fatto», «Ok», «Eccolo»). Chiamare i colleghi per nome in base a mansione e persone.
  - Visto sul telefono: «quadretto due» → «Quadretto aperto. Vuoi fare un controllo?» senza aprire il 2; «apri quadro numero due» senza risposta.
  - Dal codice: le domande non sono nelle stringhe dell'app (vengono dal modello); `push`, `capisciPre`, `eseguiPre` hanno 3 involucri ciascuno; 25 blocchi ANIMA; vecchio strumento `mostra_disegno` ancora vivo; in chiamata il testo detto non si può filtrare dopo.
- **Nota di Hafid, 9/12 07:22 (aspettare il «vai»): il Capitano non è preciso nell'aprire i disegni.** A volte dice «aperto» ma, quando evidenzia un cavo, sul disegno non si vede niente.
  - Dal codice (ipotesi, da verificare): `apri()` ha 4 attese (indice, tipo, conf, disegna) e nessun gettone. Se arrivano due aperture una sull'altra (l'AI che chiama `disegni.mostra` e `cavi.mostra` nello stesso giro, la frase capita dall'app più l'AI, la chiamata che ripete), quella partita prima può finire dopo. Allora rimette la pagina intera (`setVB(vbPagina())`) o un'altra tavola sopra quella col cavo acceso.
  - Altra causa possibile: un cavo che ha linee solo sulle pagine tolte (pezzi della penthouse) o nessuna linea. `apri` resta sulla pagina scelta, `evidenzia` non trova niente da accendere, ma il Capitano dice comunque «apro il cavo».
  - Proposta: un gettone per ogni apertura (vince l'ultima, le altre si fermano); una risposta che dice la verità («il 43 su questa tavola non è tracciato: è sul soffitto» oppure «non è tracciato»); il Capitano non dice «aperto» prima che il disegno sia davvero aperto; una prova con due aperture una sull'altra.
- **Nota di Hafid, 9/12 08:44 (aspettare il «vai»): il Capitano non si ricorda un discorso appena fatto; bisogna rifare il percorso.** Dal codice:
  - in chat scritta Gemini riceve solo `STORIA` tagliata a 12 voci; un giro con strumenti ne usa 3-4, quindi restano 3-4 scambi;
  - le frasi capite dall'app senza AI (molte dalla v0.27: quadretto, evidenzia, sul soffitto, sigle) NON entrano in `STORIA`: l'AI non sa cosa è stato aperto;
  - la chiamata parte con le ultime 6 righe della chat e quello che si dice in chiamata non entra in `STORIA`;
  - il disegno aperto (tipo, tavola, zoom, cavo) non si salva: chiudendo si riparte da capo.
  - Proposta: un diario unico (chat, chiamata, azioni dell'app) e un riassunto «di cosa stiamo parlando» mandato a ogni domanda e a ogni chiamata; `STORIA` più lunga ma compressa; «dove eravamo?» / bottone ↺ riapre l'ultimo disegno nello stesso punto col cavo acceso; tutto salvato sul telefono per la giornata.
- **Chat scritta col Capitano lenta** (nota di Hafid, 6/12; aspettare il «vai»).
  - **Fatto, da Hafid:** quando scrive (senza voce) la risposta tarda e compare «provo il modello di riserva…».
  - **Dal codice:**
    - modello principale `GM1='gemini-flash-latest'`, riserva `GM2='gemini-flash-lite-latest'`;
    - se il primo non risponde in 16 s (8 s al secondo tentativo) si passa alla riserva; tempo massimo `GMAX=45000`;
    - si chiede `thinkingLevel:'low'`.
  - **Ipotesi da verificare:**
    1. Il modello principale è lento o pieno, oppure risponde con errori 429/503.
    2. Il contesto mandato è grande: costituzione, stato, storia della chat, molte azioni ANIMA. Ogni domanda costa.
    3. `thinkingConfig` non è accettato da quel modello: il primo tentativo fallisce e si riprova.
    4. La rete del telefono a bordo.
  - **Fatto, da Hafid (6/12):** in modalità chiamata (Live, `gemini-3.1-flash-live-preview`) risponde subito. Quindi chiave e rete funzionano, e la causa sta nella strada del testo: modello, contesto o tentativi. L'ipotesi 4 diventa poco probabile.
  - **Proposta:** usare anche per la chat scritta una sessione Live in modalità testo (WebSocket già aperto, risposta che arriva a pezzi). In alternativa, passare il testo con le stesse istruzioni corte della chiamata. Da provare: confrontare i tempi delle due strade.
  - **Da fare:**
    - misurare i tempi veri per tentativo, con una riga di diagnosi nelle impostazioni;
    - accorciare il contesto (storia e azioni solo per il tema della domanda);
    - più frasi gestite in locale, senza AI;
    - scegliere il modello in base al tempo misurato;
    - mostrare la risposta mentre arriva (streaming).

- **In attesa del «vai» (nota di Hafid, 5/12): assegnazioni.**
  1. Avviso A dentro la riga fissata in alto, al posto della scheda grande. Esempi: `esempi/avviso-assegnazione.html` e `esempi/cabine-urgenti.html`.
  2. Cabine urgenti: il capo le segna nella scheda di assegnazione. All'operaio arriva la riga rossa che lampeggia («N urgenti + M cabine»), con le urgenti in cima nel foglio e in «Le mie». Il Capitano le dice per prime. Una urgente fatta torna normale.
  3. **Bug da correggere** (letto nel codice, non provato):
     - FATTO v0.26: togliendo le cabine, il messaggio `rit` aggiorna `card.unita` di «mie» ma non ridisegna la scheda né la riga fissata;
     - FATTO v0.26 (solo per le cabine tolte dal capo): `mandaRap` non controlla se le cabine sono ancora assegnate a chi lo manda: va fermato per l'operaio, il capo può sempre.

- **Accessi: rimandato a quando l'app sarà pronta al 100%** (decisione di Hafid, 5/12). Oggi l'amministratore è solo lui.
  - **Fatto, 5/12:** Hafid ha usato la riserva sul PC. Il telefono ha perso l'accesso, poi anche il PC alla chiusura (dati del browser persi). Usare una riserva cancella **tutti** i codici `amm/rec`, e il messaggio «ne è stato fatto uno più nuovo» è sbagliato. È rientrato.
  - **Proposta concordata, da fare dopo:**
    - chiave amministratore che non scade, usabile su più dispositivi insieme, revocabile con «rifai la chiave», con la lista dispositivi e ✕;
    - capo a tempo (3/6/12 mesi o una data), con scadenza controllata **nelle regole Firebase**, rinnovo e revoca;
    - correzioni alla riserva: cancella solo il suo codice, messaggio vero, avviso prima dell'uso, avviso per la finestra privata.
  - **Domanda aperta:** cosa può fare il capo a tempo (link agli operai, modificare il progetto?).

- **PENTHOUSE senza cavi tracciati** (in parte risolto in v0.22: ora si traccia a mano dall'officina; per DK8 pavimento 1 la partenza è già segnata) (nota di Hafid, 5/12; da fare quando dice «vai»).
  - **Fatto, nel libretto:** 16 tavole (DK8 e DK7: pavimento 1-3, soffitto 1-3, luci), tutte con 0 linee. I 39 cavi esistono solo come elenco. Le pagine hanno le linee colorate con i numeri (33, 35, 55, 57, 95…), ma `estrai.py` non le ha prese. Precisazione di Hafid: la penthouse ha anche i cavi dritti (quadretto → punti, come le altre cabine). Le curve sono il «cucito» del soffitto, cioè i ponti tra un faretto e l'altro. Perché nemmeno i cavi dritti sono stati estratti resta da capire (forse colori o spessori diversi, o pagine divise in 3 parti).
  - **Fatto, nell'app:** sulla tavola compare «nessun cavo tracciato · ✎ per tracciarne uno», ma Hafid non riesce a tracciare a mano.
  - **Causa trovata:** ✎ compariva solo dopo aver scelto un cavo già tracciato. Corretto in v0.22.
  - **Estrattore automatico vecchio** (`estrai.py`) sulla pag. 192: unisce quasi tutto il rosso in un cavo solo (9306 pezzi). Serve un estrattore che parta dal bordo del quadro e segua un cavo senza unirlo agli altri. DK7 non ha il quadro: i cavi arrivano da «CABLE BELOW».
  - **Da fare:**
    1. estrarre dalle pagine 192-207 i cavi dritti e anche le curve del cucito (le curve del PDF, non solo le linee) e abbinarli ai numeri. Il cucito va tenuto distinto: sono ponti tra i faretti, non partenze dal quadretto;
    2. rendere il tracciamento a mano sempre raggiungibile, anche su tavole senza cavi e senza binari;
    3. provare sulla penthouse vera.

- Il Capitano a voce (Gemini Live) in questa sessione non si può provare.
- Le regole vere di Firebase per `dis/lib/q/*` e `gs/*`.
- Termici e descrizioni dei tipi ACB e della penthouse: «da confermare».
- La 3D completa è stata scartata da Hafid («non funziona»). La «vista muro» è rimasta solo come esempio.
