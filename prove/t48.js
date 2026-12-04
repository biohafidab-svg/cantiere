/* t48 · v0.18.0: il Capitano mette TUTTI i filtri del PDF a voce (10 rulli), più valori, togli un filtro, togli tutto. Solo dati finti. */
const {chromium}=require('playwright');const fs=require('fs');
const PROG=process.env.PROG||'/home/claude/an/piatt/progetto-C6322.json',APP=process.env.APP||process.cwd()+'/c.html',SH=process.env.SHOT||'';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:820},hasTouch:true});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
await p.goto('file://'+APP);await p.waitForTimeout(500);
await p.click('text=Sono il capo');const ins=await p.$$('#start input');await ins[0].fill('PROVA');await ins[1].fill('Hafid Test');await ins[2].fill('1234');await p.click('#start >> text=Crea');await p.waitForTimeout(600);
await p.evaluate(t=>importa(leggiPacchetto(t,'x.json')),fs.readFileSync(PROG,'utf8'));await p.waitForTimeout(800);
let KO=0;const ko=(...a)=>{KO++;console.log('KO',...a);};const ok=(c,...a)=>{if(!c)ko(...a);};
await p.evaluate(()=>{DB.pers.op1={nome:'Noor Test',ruolo:'op',mansioni:['fru']};DB.pers.op2={nome:'Giovanni Test',ruolo:'op',mansioni:['fru']};for(const k of Object.keys(FG))delete FG[k];salvaFG();});
const S=(d)=>p.evaluate(d=>{const r=String(ANIMA.trova('documento.scegli','fai').a.fai(d,''));return {r,FG:JSON.parse(JSON.stringify(FG)),D:{e:DOCC.elenco,o:DOCC.or,s:DOCC.stile},rul:Object.fromEntries(V7K().map(k=>[k,v6Val(k)]))};},d);
const lav=await p.evaluate(()=>DNA().lavori[0]);
let x=await S({lavoro:lav.nome});console.log('lavoro:',x.r);ok(x.FG.lav===lav.id,'lavoro',x.FG);
x=await S({livello1:'8, 9'});ok(JSON.stringify(x.FG.l1)==='["8","9"]','ponti 8 e 9',x.FG.l1);
x=await S({livello2:'2 e 3'});ok((x.FG.l2||[]).length===2,'zone 2 e 3',x.FG.l2);
x=await S({stato:'fatte, da fare e con nota'});console.log('stati:',x.r);ok(['fatta','libera','manca'].every(s=>(x.FG.st||[]).includes(s))&&x.FG.st.length===3,'tre stati',x.FG.st);ok(x.rul.st.length===3,'rullo stato 3 valori',x.rul.st);
x=await S({stato:'da finire'});ok(JSON.stringify(x.FG.st)==='["manca"]','stato singolo',x.FG.st);
x=await S({operaio:'Noor e Giovanni'});ok(JSON.stringify((x.FG.op||[]).slice().sort())==='["op1","op2"]','due operai',x.FG.op);
x=await S({operaio:'nessuno'});ok(JSON.stringify(x.FG.op)==='["nessuno"]','operaio nessuno',x.FG.op);
const tp=await p.evaluate(()=>[...new Set(DNA().elenco.map(r=>String(r[3])))].slice(0,2));
x=await S({tipo:tp.join(', ')});ok((x.FG.tipo||[]).length===2,'due tipi',x.FG.tipo);
x=await S({lato:'sinistra'});ok((x.FG.lato||[]).length===1,'lato',x.FG.lato);
x=await S({elenco:'griglia compatta'});ok(x.D.e==='gri','elenco griglia',x.D);
x=await S({elenco:'solo statistiche'});ok(x.D.e==='no','elenco statistiche',x.D);
x=await S({elenco:'tabella'});ok(x.D.e==='tab','elenco tabella',x.D);
x=await S({foglio:'orizzontale'});ok(x.D.o==='o','foglio',x.D);
const st=await p.evaluate(()=>{const k=Object.keys(STILI)[1];return [k,STILI[k].n];});
x=await S({stile:st[1]});ok(x.D.s===st[0],'stile',x.D,st);
/* togli un filtro alla volta */
x=await S({togli:'il ponte'});ok(!x.FG.l1&&(x.FG.l2||[]).length===2,'togli ponte, zona resta',x.FG);
x=await S({operaio:'tutti'});ok(!x.FG.op,'operaio tutti = togli',x.FG);
x=await S({togli:'stato e tipo'});ok(!x.FG.st&&!x.FG.tipo&&(x.FG.lato||[]).length===1,'togli stato e tipo',x.FG);
x=await S({togli:'tutti i filtri'});console.log('tutto via:',x.r);ok(!x.FG.lav&&!x.FG.l1&&!x.FG.l2&&!x.FG.op&&!x.FG.st&&!x.FG.tipo&&!x.FG.lato,'togli tutti',x.FG);ok(x.D.o==='o','il foglio resta',x.D);
await p.waitForTimeout(2500);const fin=await p.evaluate(()=>JSON.parse(JSON.stringify(FG)));ok(!fin.l1&&!fin.st&&!fin.tipo&&!fin.op&&!fin.lato,'dopo i giri resta tutto tolto',fin);
/* togli + metti nella stessa frase */
x=await S({togli:'tutto',livello1:'8',stato:'fatte'});ok(JSON.stringify(x.FG.l1)==='["8"]'&&JSON.stringify(x.FG.st)==='["fatta"]','togli e metti insieme',x.FG);
/* errori detti chiari */
x=await S({livello1:'99'});ok(/^Non cambiato/.test(x.r),'ponte che non esiste',x.r);
x=await S({operaio:'Marziano'});ok(/non trovata/.test(x.r),'persona sconosciuta',x.r);
/* anche elenco e grafici capiscono più stati */
const el=await p.evaluate(()=>{const sc=[];return filtroAI({stato:'fatte o da finire',operaio:'nessuno, Noor'},sc);});ok((el.st||[]).length===2&&(el.op||[]).length===2,'filtroAI generale',el);
/* rulli girati sullo schermo */
await p.waitForTimeout(3000);const fz=await p.evaluate(()=>JSON.parse(JSON.stringify(FG)));ok(JSON.stringify(fz.l1)==='["8"]'&&JSON.stringify(fz.st)==='["fatta"]'&&!fz.tipo&&!fz.lato,'finale dopo le animazioni',fz);const vis=await p.evaluate(()=>!!document.querySelector('#v6pdf')&&V6D.on);ok(vis,'PDF aperto con i rulli');
if(SH)await p.screenshot({path:SH+'s18-filtri.png'});
const sz=await p.evaluate(()=>ANIMA.senza());ok(!sz.length,'ANIMA.senza',sz);
ok(!errs.length,'errori pagina',errs);
console.log(KO?'KO '+KO:'TUTTO OK');await b.close();process.exit(KO?1:0);})();
