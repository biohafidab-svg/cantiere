# Prompt per una nuova sessione · Capitano legato all'app, più umano, con memoria

Copia tutto quello che c'è sotto la riga in una chat nuova di Claude, e allega i file elencati in fondo.

---

Ciao. Lavori sulla mia piattaforma per cantieri navali: è un'app web in un solo file, `cantiere.html`, con un assistente AI che si chiama **il Capitano** (Gemini).

**Chi sono e come lavoro**
- Sono Hafid e scrivo in italiano. Uso solo un telefono Android con il browser Brave, quindi non scrivo comandi. Nell'app ho il ruolo «capo». Il capo cantiere vero è un'altra persona.
- Le mie parole hanno un significato preciso:
  - «prendi nota» = annota e aspetta;
  - «fammi un esempio» = una pagina HTML di esempio con dati finti, in `esempi/`;
  - «vai» = scrivi il codice, provalo con dati finti, pubblicalo e dimmi cosa hai fatto in italiano.
- Il codice si scrive solo dopo il mio «vai». «ok», «sì» o una semplice scelta non sono un «vai».
- Se conosci una soluzione migliore della mia, dimmelo subito.
- Tieni separati fatti, prove (con i loro limiti), ipotesi e proposte.
- Dammi solo i file che sono cambiati.
- Stile dell'app: LED su nero, compatto, simboli piccoli, spiegazioni solo dietro un (?), niente emoji nei messaggi del Capitano.

**Regole di sicurezza (non si discutono)**
- Mai chiavi API dentro i file, le copie o i backup. La chiave Gemini sta solo sul telefono di chi la usa (`cant-gem`). Prima di pubblicare controlla ogni file con `grep "AIza…\|gsk_…"`.
- Mai nomi veri negli esempi. Nelle prove si usano solo dati e chiavi finti.
- I disegni veri della nave, il libretto, i quadretti, il sapere e le etichette sono privati. Non vanno su GitHub: si danno solo come file allegato. Il sapere può stare sul mio server Firebase.
- Nel file dell'operaio niente chiavi AI, PIN, indirizzi Gmail o numeri di telefono.
- Il Capitano non consiglia lavori sotto tensione («⚠ da verificare sullo schema»).
- Non toccare il Firebase della SIEM (la mia app vecchia).

**Repository e pubblicazione (usa GitHub)**
- Il repository è `biohafidab-svg/cantiere`. Aggiungilo alla sessione e clonalo.
- L'app pubblicata è https://biohafidab-svg.github.io/cantiere/cantiere.html.
- Prima di tutto leggi `PASSAGGIO.md`: dentro ci sono architettura, decisioni, versioni e note aperte. Leggi soprattutto la sezione 4 (v24-v27) e le note del 9/12 nella sezione 8.
- Come lavorare:
  1. copia `cantiere.html` in una cartella di lavoro come `c.html` e modifica quella copia;
  2. controlla la sintassi con `node strumenti/sint.js c.html`: deve dire «script 3 errori 0»;
  3. lancia le prove con Playwright: `node prove/tNN.js`. Le prove si aspettano `c.html` nella cartella corrente e il file progetto in `PROG=/percorso/progetto-C6322.json` (lista cabine della nave, privato), che ti allego;
  4. tutte le prove devono passare;
  5. pubblica:
     - `git pull --rebase`;
     - copia `c.html` su `cantiere.html` e le prove nuove in `prove/`;
     - controlla le chiavi;
     - fai il commit con `-c user.name=biohafidab-svg -c user.email=biohafidab-svg@users.noreply.github.com`;
     - fai il push.
  6. Aumenta `VER` a ogni versione. Aggiorna `PASSAGGIO.md` a ogni punto stabile.

**Come è fatto oggi il Capitano (v0.27.5)**
- **`TAPPE`** è il registro unico, definito prima di `push`. Contiene le liste `uscita`, `capisco`, `esegui` e `importa`. Ogni pezzo ha un nome, e una modifica nuova SOSTITUISCE il pezzo con lo stesso nome. Non si aggiungono mai involucri del tipo `{const o=f;f=function…}`.
- **`ANIMA`** contiene i blocchi di azioni che il Capitano può fare (`ANIMA.registra`, `azioni.x={semplice,desc,dati,fai}`; `fai` deve essere sincrono; ogni blocco ha delle `prove`). Gemini li vede come due strumenti: `fai` e `leggi`.
- **`costituzione(testo)`** sono le istruzioni per la chat scritta (circa 15.500 caratteri più circa 14.000 di strumenti). **`lvSys()`** sono le istruzioni per la chiamata (Gemini Live).
- **`chiediAI`** gestisce la chat scritta: la memoria è `STORIA`, tagliata a 12 voci. Per la velocità ci sono `gLista`, `gLento`, `gTempo`.
- **`CPT`** è la voce del collega: niente domande per offrire altro, conferme che cambiano, `focus` (di cosa si parla) e la proposta solo se l'utente insiste.
- **`d27*`** sono i disegni per ponte (in fila), e c'è la navigazione «sul soffitto», «quadretto 2», «cos'è LR12».
- **Il cervello sul server** (`dis/cervello`) contiene sinonimi, regole, modo di parlare, conferme, risposte pronte e sapere.
- **Il sapere per tipo** sta in `dis/lib/sap/<T>`. Le etichette, cioè numeri dei cavi, sigle e allineamento, stanno in `dis/lib/et/<T>`.

**Cosa voglio**
1. **Memoria e discorso.** Oggi il Capitano ha la memoria di una mosca, e devo rifare il percorso.
   - Fatti già visti nel codice:
     - `STORIA` tiene solo 12 voci, cioè 3-4 scambi;
     - le frasi capite dall'app senza AI non entrano in `STORIA`;
     - la chiamata parte con le ultime 6 righe della chat, e quello che si dice in chiamata non entra in `STORIA`;
     - il disegno aperto (tipo, tavola, zoom, cavo) non si salva.
   - Proposta già vista con me:
     - un diario unico con chat, chiamata e azioni dell'app;
     - un riassunto «di cosa stiamo parlando» mandato a ogni domanda e a ogni chiamata;
     - `STORIA` più lunga ma compressa;
     - «dove eravamo?» o un bottone ↺ che riapre l'ultimo disegno nello stesso punto con il cavo acceso;
     - tutto salvato per la giornata.
2. **Aprire i disegni con precisione.** A volte il Capitano dice «aperto», ma il cavo non si vede.
   - Ipotesi dal codice: `apri()` ha 4 attese e nessun gettone, quindi due aperture una sopra l'altra si coprono. Oppure il cavo non ha linee su quella tavola (pezzi della penthouse nascosti).
   - Voglio:
     - un gettone, così vince sempre l'ultima apertura;
     - il Capitano che dice «aperto» solo quando il disegno è davvero aperto;
     - una risposta vera quando il cavo lì non c'è;
     - una prova con due aperture una sopra l'altra.
3. **Togliere quello che confonde il Capitano.**
   - Fai un inventario dei percorsi che si sovrappongono:
     - il vecchio strumento `anS('mostra_disegno')`;
     - `guardiaMostra`;
     - `anControlla` / `anRifai` (il secondo giro);
     - `capisciLargo`;
     - le tante regole in `capisciPre`;
     - `v6Chiaro`;
     - `faiTesto`;
     - i blocchi ANIMA che si somigliano;
     - le istruzioni lunghe e piene di «MAI».
   - Proponi cosa togliere o unire, così che ogni frase abbia **una sola strada**.
   - Accorcia le istruzioni e le descrizioni degli strumenti, perché le istruzioni lunghe rallentano Gemini e lo confondono.
   - Codice morto via.
4. **Più umano.** Il Capitano deve sembrare un collega elettricista esperto:
   - risposte brevi;
   - conferme varie;
   - nessuna domanda per offrire altro;
   - chiama le persone per nome in base alla mansione, senza mai inventare nomi;
   - in chiamata, frasi corte e niente ripetizioni;
   - ricorda il discorso e propone di approfondire solo se io insisto.

**Come procedere**
- Prima studia il codice e `PASSAGGIO.md`. Poi dammi un piano corto, con quello che hai trovato (fatti separati dalle ipotesi), e aspetta il mio «vai».
- Dopo il «vai» lavora per punti. Pubblica a ogni punto stabile e mandami solo `cantiere.html` (più i file privati, se cambiano).
- Aggiungi una prova con le mie frasi vere, che trovi nelle note del `PASSAGGIO.md` e negli screenshot che ti mando. La prova deve controllare che il Capitano:
  - risponda giusto;
  - non faccia domande inutili;
  - non dimentichi cosa si stava facendo.
- Gemini vero e la chiamata non si possono provare nella sessione. Dimmi chiaramente cosa hai provato e cosa devo provare io sul telefono.

**File allegati**
- `PROMPT-capitano.md`: questo file.
- `progetto-C6322.json`: la lista cabine della nave, che le prove caricano (`PROG`). È privato: non va su GitHub.
- (opzionale) `PASSAGGIO.md`, che comunque sta anche su GitHub.
