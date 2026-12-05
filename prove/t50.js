/* t50 · v0.20.0: Capitano tecnico (guasto passo per passo), disegni dal libretto, penthouse a voce, comandi scritti come testo, riunione in chat. Base presa da t49: importa (un solo ascolto, ripresa, binari, barra), stili del cavo e spessore con lo zoom, curve senza pallini, segui le linee, cavo per nome, cerca guasti (punti frutti SN/DX, 127/230, consigli, risolto, ricalcolo), file «cerca guasti». Solo dati finti. */
const {chromium}=require('playwright');const fs=require('fs');
const PROG=process.env.PROG||'/home/claude/an/piatt/progetto-C6322.json',APP=process.env.APP||process.cwd()+'/c.html',SH=process.env.SHOT||'';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:820},hasTouch:true});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
await p.goto('file://'+APP);await p.waitForTimeout(500);
await p.click('text=Sono il capo');const ins=await p.$$('#start input');await ins[0].fill('PROVA');await ins[1].fill('Hafid Test');await ins[2].fill('1234');await p.click('#start >> text=Crea');await p.waitForTimeout(600);
await p.evaluate(t=>importa(leggiPacchetto(t,'x.json')),fs.readFileSync(PROG,'utf8'));await p.waitForTimeout(800);
let KO=0;const ko=(...a)=>{KO++;console.log('KO',...a);};const ok=(c,...a)=>{if(!c)ko(...a);};
await p.evaluate(()=>{CFG.url='https://server.finto';window.FSTORE={};window.ROTTO=0;const vecchio=fb;fb=async(u,o)=>{const m=String(u).match(/_file\/[^/]+\/(.+)\.json/);if(!m)return vecchio(u,o);const k=decodeURIComponent(m[1]);
 if(o&&o.method==='PUT'){if(window.ROTTO&&k.includes('/img/')){window.ROTTO--;if(!window.ROTTO)return {ok:false,status:503,json:async()=>({})};}const v=JSON.parse(o.body);if(v===null){for(const x of Object.keys(FSTORE))if(x===k||x.startsWith(k+'/'))delete FSTORE[x];}else FSTORE[k]=v;return {ok:true,status:200,json:async()=>({})};}
 if(FSTORE[k]!==undefined)return {ok:true,status:200,json:async()=>JSON.parse(JSON.stringify(FSTORE[k]))};
 const sub=Object.keys(FSTORE).filter(x=>x.startsWith(k+'/'));if(sub.length){const o2={};for(const x of sub){const pz=x.slice(k.length+1).split('/');let c=o2;pz.slice(0,-1).forEach(q=>c=c[q]=c[q]||{});c[pz[pz.length-1]]=FSTORE[x];}return {ok:true,status:200,json:async()=>o2};}
 return {ok:true,status:200,json:async()=>null};};DB.pers.op1={nome:'Noor Test',ruolo:'op',mansioni:['fru']};});
/* libretto finto: una cabina con ingresso, balcone, due punti letto (127 V e 230 V insieme), specchio; binari a L con un buco */
const PNG='iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
const L_=(c,...pts)=>({tipo:'linea',cavo:c,colore:'g',pts}),P_=(c,r,x,y)=>({tipo:'punto',cavo:c,ruolo:r,xy:[x,y]});
const C_=(n,d,m,x)=>Object.assign({cavo:n,descrizione:d,morsetti:m,dubbi:[],fuoriKeyCard:false},x||{});
const LIB={tipo:'cantiere-libretto',fonte:'finto',aspetto:{},tipi:{S01:{cavi:[C_('3','Key card power supply finto',['3','4'],{fuoriKeyCard:true,termico:'ID01'}),C_('25','127V cabin sockets finto',['25','26'],{termico:'ID02'}),C_('27','127V cabin sockets finto',['27','28'],{termico:'ID02'}),C_('29','220V cabin sockets finto',['29','30'],{termico:'ID01'}),C_('35','Toilet heated floor finto',['35','36'],{termico:'ID01'}),C_('37','Bed lights local switch button finto',['37','38'],{termico:'ID01'}),C_('39','Vanity lights local switch button finto',['39','40'],{termico:'ID01'}),C_('43','Balcony light local switch button finto',['43','44'],{termico:'ID01'})],
 piante:[{pagina:1,parte:'pavimento',img:{x:0,y:0,w:1000,h:600},livelli:[
  L_('3',[950,300],[900,300]),P_('3','partenza',950,300),P_('3','arrivo',900,300),
  L_('43',[950,310],[100,310]),P_('43','partenza',950,310),P_('43','arrivo',100,310),
  L_('25',[950,320],[600,320],[600,100],[500,100]),L_('25',[600,320],[600,500],[500,500]),P_('25','partenza',950,320),P_('25','arrivo',500,100),P_('25','arrivo',500,500),
  L_('29',[950,325],[605,325],[605,104],[503,104]),L_('29',[605,325],[605,504],[503,504]),P_('29','partenza',950,325),P_('29','arrivo',503,104),P_('29','arrivo',503,504),
  L_('37',[950,330],[610,330],[610,108],[506,106]),L_('37',[610,330],[610,508],[506,506]),P_('37','partenza',950,330),P_('37','arrivo',506,106),P_('37','arrivo',506,506),
  L_('39',[950,280],[800,280],[800,150]),P_('39','partenza',950,280),P_('39','arrivo',800,150),
  L_('35',[950,270],[805,270],[805,154]),P_('35','partenza',950,270),P_('35','arrivo',805,154),
  L_('27',[950,335],[300,335],[300,450]),P_('27','partenza',950,335),P_('27','arrivo',300,450)]}]},
 PENTHOUSE:{cavi:[C_('1','Cabin power supply finto',['1','2'])],piante:[{pagina:3,parte:'pavimento',img:{x:0,y:0,w:10,h:10},livelli:[]}]}},
 img:{'img:1':{m:'image/png',b:PNG},'img:3':{m:'image/png',b:PNG}},
 binari:{'1':{c:['#ff0000','#0000ff'],s:[[100,500,400,500,0],[400,500,400,203,0],[400,200,400,100,0],[400,300,700,300,1]]},'3':{c:[],s:[]}}};

await p.evaluate(async j=>{const f=new File([JSON.stringify(j)],'lib.json',{type:'application/json'});await CAVI.importa(f,()=>{});},LIB);
const CS=await p.evaluate(()=>String(DNA().elenco.find(r=>r[3]==='S01'&&String(r[5]||'').startsWith('S01-'))[0]));
const ok1=await p.evaluate(async()=>{V20P=null;return await v20Pronti();});ok(ok1,'dati pronti all\'avvio');
const fa=(k,a,t)=>p.evaluate(([k,a,t])=>String(ANIMA.trova(k,'fai').a.fai(a,t)),[k,a,t]);
/* 1 · presa 115 che non va: due candidati, li mostra e chiede */
await p.evaluate(()=>{CH=[];disegnaTutto();});
let r=await fa('guasti.cerca',{unita:[CS]},'ho una presa 115 nella '+CS+' che non va');console.log('1:',r);
ok(/sono 2/.test(r)&&/il 25/.test(r)&&/il 27/.test(r)&&/Quale non va\?/.test(r)&&/S01/.test(r),'chiede quale, con i due cavi 127',r);
await p.waitForTimeout(1800);const v1=await p.evaluate(()=>({on:CAVI.V.on,T:CAVI.V.T,et:document.querySelectorAll('#v8cv .ev g[data-mx] text').length}));ok(v1.on&&v1.T==='S01'&&v1.et>=3,'disegno aperto con i cavi numerati',v1);
if(SH)await p.screenshot({path:SH+'s20-candidati.png'});
/* 2 · «quella del letto» → il 25, primo controllo */
r=await fa('guasti.risposta',{scelta:'quella del letto'},'quella del letto');console.log('2:',r);
ok(/cavo 25/.test(r)&&/Passo 1\b/.test(r)&&/Ora va\?/.test(r)&&/letto/.test(r),'sceglie il 25 e dà il passo 1',r);
const c1=await p.evaluate(()=>CH.some(m=>m.card&&m.card.tipo==='gs'&&m.card.R.k==='25'));ok(c1,'scheda del guasto in chat');
await p.waitForTimeout(1200);if(SH)await p.screenshot({path:SH+'s20-passo1.png'});
/* 3 · «no» (senza AI, dalla chat) → passo 2 */
const r3=await p.evaluate(()=>{const x=capisciPre('no ancora niente');const n=CH.length;eseguiPre(x,'no ancora niente');return {f:x&&x.f,t:CH.slice(n).map(m=>m.testo).join(' ')};});console.log('3:',r3.t);
ok(r3.f==='gsx'&&/Passo 2\b/.test(r3.t),'«no» senza AI → passo 2',r3);
/* 4 · «ora va» → risolto e ricordato */
r=await fa('guasti.risposta',{esito:'va'},'ora va');console.log('4:',r);ok(/Risolto al passo 2/.test(r),'risolto',r);
await p.waitForTimeout(300);const es=await p.evaluate(()=>Object.keys(FSTORE).filter(k=>k.includes('gs/esiti')).length);ok(es>=1,'esito salvato',es);
const r5=await fa('guasti.cerca',{unita:[CS],cavo:'25'},'presa 115 non va');ok(/già risolto così 1 volta/.test(await p.evaluate(()=>JSON.stringify(GSX.R.H)))||/Passo 1:/.test(r5),'la seconda volta usa l\'esperienza',r5);
const top=await p.evaluate(()=>GSX.R.H.findIndex(h=>h.fatti>0));ok(top>=0&&top<=1,'l\'ipotesi che ha funzionato sale in cima',top);
/* 5 · stato per il Capitano: metodo da tecnico */
const st=await p.evaluate(()=>ANIMA.blocco('guasti').stato());ok(/GUASTO APERTO/.test(st)&&/guasti\.risposta/.test(st)&&/Una domanda alla volta/.test(st),'stato con il metodo',st.slice(0,200));
/* 6 · fatti controllati e comandi scritti come testo */
const fc=await p.evaluate(()=>{const m=cap('Controlla il cavo 99 nel quadretto.');return m.testo;});ok(/⚠ nel S01 il cavo 99 non c'è/.test(fc),'cavo inventato segnalato',fc);
const lk=await p.evaluate(async()=>{const m=cap("call:fai{azione:'cavi.mostra',tipo:'S01',cavo:'39'}");await new Promise(r=>setTimeout(r,2500));return {t:m.testo,C:CAVI.V.C};});console.log('6:',lk.t);
ok(!/call:fai/.test(lk.t)&&lk.C==='39','comando scritto come testo: eseguito',lk);
/* 7 · «apri disegni e pentole» → penthouse dal libretto; «apri il disegno» durante il guasto */
await p.evaluate(()=>{GSX=null;CAVI.chiudi();});const ph=await p.evaluate(async()=>{disChat('mostra disegno e pentole');await new Promise(r=>setTimeout(r,1500));return {on:CAVI.V.on,T:CAVI.V.T,ult:CH[CH.length-1].testo};});
ok(ph.on&&ph.T==='PENTHOUSE','pentole = penthouse',ph);
const md=await p.evaluate(async c=>{CAVI.chiudi();const t=ANIMA.trova('disegni.mostra','fai');const r=t?String(t.a.fai({cosa:c},'')):String(anS('mostra_disegno',{cosa:c}));await new Promise(r=>setTimeout(r,1500));return {r,on:CAVI.V.on,T:CAVI.V.T,no:CH.slice(-3).some(m=>/Non ci sono ancora disegni/.test(m.testo||''))};},CS);
ok(md.on&&md.T==='S01'&&!md.no,'«apri il disegno della cabina» → libretto',md);
const tu=await p.evaluate(async c=>{CAVI.chiudi();CAVI.V.C=null;v20Cerca({u:c,cavo:'25',testo:'presa 115'});await new Promise(r=>setTimeout(r,1200));CAVI.V.C=null;const r=String(ANIMA.trova('cavi.tutto','fai').a.fai({},'seguilo'));await new Promise(r=>setTimeout(r,1500));return {r,C:CAVI.V.C};},CS);
ok(/Apro il cavo 25/.test(tu.r)&&tu.C==='25','«seguilo» durante il guasto',tu);
/* 8 · riunione: grafici in chat, niente presentazione a parte */
const ru=await p.evaluate(async()=>{CAVI.chiudi();CH=[];const n=CH.length;eseguiPre({f:'riu',on:true},'modalità riunione');await new Promise(r=>setTimeout(r,500));const c=CH.slice(n).filter(m=>m.card);
 const pr=String(ANIMA.trova('riunione.presenta','fai').a.fai({schermata:'ponte',livello1:'8'},''));const fine=(eseguiPre({f:'riu',on:false},'fine riunione'),CH[CH.length-1]);
 return {g:c.filter(m=>m.card.tipo==='g').length,q:c.some(m=>m.card.tipo==='riu'),js:!!document.querySelector('script[src*="riunione.js"]'),pr,fine:fine.card&&fine.card.tipo};});
console.log('8:',JSON.stringify(ru).slice(0,300));ok(ru.g>=4&&ru.q&&!ru.js&&/Grafico in chat/.test(ru.pr)&&ru.fine==='doc','riunione in chat',ru);
if(SH){await p.evaluate(()=>{const f=document.querySelector('#flow');if(f)f.scrollTop=1e6;});await p.waitForTimeout(400);await p.screenshot({path:SH+'s20-riunione.png'});}
/* 9 · senza progetto aperto niente si rompe */
const sz=await p.evaluate(()=>ANIMA.senza());ok(!sz.length,'ANIMA.senza',sz);
ok(!errs.length,'errori pagina',errs);
console.log(KO?'KO '+KO:'TUTTO OK');await b.close();process.exit(KO?1:0);})();
