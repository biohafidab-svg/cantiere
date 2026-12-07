/* t54 · v0.24.0: il Capitano non si ripete (scelta tra più cavi in una sola risposta, «sì» non riapre un cavo vecchio, niente doppioni, via le domande di cortesia), sapere tecnico per tipo. Solo dati finti. */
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
await p.evaluate(async()=>{V20P=null;try{await v20Pronti();}catch(e){}await CAVI.tipo('S01');});
const fa=(k,a,t)=>p.evaluate(([k,a,t])=>{const r=ANIMA.trova(k,'fai').a.fai(a,t);return typeof r==='object'?r.fatti:String(r);},[k,a,t]);
const ncap=()=>p.evaluate(()=>CH.filter(m=>m.k==='cap').length);
/* 1 · cavo vecchio aperto (43), poi domanda con più risposte: una sola risposta, con tutti i cavi */
await fa('cavi.mostra',{tipo:'S01',cavo:'43'},'mostrami il 43');await p.waitForTimeout(1200);
const n0=await ncap();let r=await fa('cavi.mostra',{tipo:'S01',cavo:'prese 127'},'fammi vedere le prese 127');console.log('1:',r);
ok(/ci sono 2 cavi/.test(r)&&/25 e 27/.test(r)&&/Quale numero\?/.test(r),'più cavi: elenco completo e raggruppato',r);
await p.waitForTimeout(1500);ok(await ncap()===n0,'nessuna seconda risposta che parte dopo',await ncap()-n0);
/* 2 · «sì» non riprende il 43 */
r=await fa('cavi.tutto',{},'sì');console.log('2:',r);ok(/Prima dimmi quale: 25, 27/.test(r)&&!/43/.test(r),'«tutto» con scelta in sospeso chiede quale',r);
ok(await p.evaluate(()=>{const x=capisciPre('sì');return x&&x.f==='v24q';}),'«sì» capito in locale: chiede il numero');
/* 3 · risposta col numero */
ok(await p.evaluate(()=>{const x=capisciPre('il 27');return x&&x.f==='v24k'&&x.k==='27';}),'«il 27» capito');
ok(await p.evaluate(()=>{const x=capisciPre('il secondo');return x&&x.f==='v24k'&&x.k==='27';}),'«il secondo» capito');
r=await fa('cavi.mostra',{tipo:'S01',cavo:'27'},'il 27');console.log('3:',r);ok(/Apro il cavo 27 del S01: .*morsetti 27-28.*termico ID02/.test(r),'apre il cavo scelto con i dati',r);
await p.waitForTimeout(1200);ok(await p.evaluate(()=>CAVI.V.C==='27'),'il disegno ha il 27');
/* 4 · niente doppioni e via le domande di cortesia */
const n1=await ncap();await p.evaluate(()=>{cap('Il cavo 29 è prese 230 V. Ti serve altro?');cap('Il cavo 29 è prese 230 V. Ti serve altro?');});
const ul=await p.evaluate(()=>CH.filter(m=>m.k==='cap').slice(-1)[0].testo);ok(await ncap()===n1+1,'la stessa risposta due volte esce una volta',await ncap()-n1);ok(!/Ti serve altro/.test(ul)&&/prese 230/.test(ul),'domanda di cortesia tolta',ul);
await p.evaluate(()=>cap('Apro il disegno. Vuoi vedere qualche arrivo?'));ok(await p.evaluate(()=>!/Vuoi vedere/.test(CH.filter(m=>m.k==='cap').slice(-1)[0].testo)),'«vuoi vedere qualche arrivo?» tolta');
/* 5 · sapere: importa e leggi */
const SAP={tipo:'cantiere-sapere',versione:1,T:{PENTHOUSE:{testo:'# Sapere finto\n## Termici\n- **ACB05** · 230 V fan coil\n- **ACB09** · 230 V luci di emergenza\n### FAN COIL\n- **5** · alimentazione fan coil 230 V · termico **ACB05**\n- **161** · contatto pulito fan coil · termico ⚠ non trovato\n### TENDE\n- **111** · oscurante soggiorno · termico **ACB10**'}}};
const sr=await p.evaluate(async j=>{const f=new File([JSON.stringify(j)],'sapere.json',{type:'application/json'});return await CAVI.importa(f,()=>{});},SAP);ok(sr&&sr.sapere,'importa il sapere',JSON.stringify(sr));
ok(await p.evaluate(()=>!!FSTORE['dis/lib/sap/'+CAVI.K('PENTHOUSE')]),'sapere salvato sul server');
r=await fa('sapere.leggi',{tipo:'PENTHOUSE',domanda:'che termico ha il fan coil'},'che termico ha il fan coil della penthouse');console.log('5:',r);
ok(/ACB05/.test(r)&&/fan coil/.test(r)&&!/oscurante/.test(r),'sapere.leggi trova le righe giuste',r);
r=await fa('sapere.leggi',{domanda:'cavo 161 penthouse'},'cosa fa il 161 della penthouse');ok(/161/.test(r)&&/contatto pulito/.test(r),'per numero di cavo',r);
ok(await p.evaluate(()=>{V24P={T:'PENTHOUSE',L:[],t:Date.now()};const s=ANIMA.blocco('sapere').stato();V24P=null;return /SAPERE PENTHOUSE/.test(s)&&/ACB05/.test(s);}),'il sapere entra nello stato del Capitano');
console.log(errs.length?'ERRORI '+errs.join(' | '):'nessun errore pagina');console.log(KO||errs.length?'KO '+KO:'TUTTO OK');await b.close();})();
