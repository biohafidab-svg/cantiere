/* t56 · v0.26.0: correggere i percorsi col Capitano (togli automatico, «è sbagliato», ✗ non da qui / ● passa di qui, arrivo per nome, numeri dei cavi sul disegno, togli della tavola e rimetti, navigazione veloce). Solo dati finti. */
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

const PNG='iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
/* rete finta come nell'esempio: corridoi a griglia; il 55 vero va dal quadro Q giù a sinistra, l'automatico ha seguito il 35 */
const XS=[60,180,300,420,540,660,780,900],YS=[80,200,320,440,560],S=[];
XS.forEach((x,i)=>YS.forEach((y,j)=>{if(i<XS.length-1&&!(y===320&&x===420))S.push([x,y,XS[i+1],y,0]);if(j<YS.length-1&&!(x===660&&y===200))S.push([x,y,x,YS[j+1],0]);}));
const C35=[[900,320],[900,200],[540,200],[540,80],[180,80],[180,320],[60,320],[60,560]];
const pezzi=[];for(let i=1;i<C35.length;i++)pezzi.push({tipo:'linea',cavo:'55',colore:'g',pts:[C35[i-1],C35[i]]});
const L_=(c,...pts)=>({tipo:'linea',cavo:c,colore:'g',pts});
const LIB={tipo:'cantiere-libretto',fonte:'finto',aspetto:{},tipi:{
 PENTHOUSE:{cavi:[{cavo:'55',descrizione:'bus finto',morsetti:['55'],dubbi:[]},{cavo:'35',descrizione:'altro finto',morsetti:['35'],dubbi:[]},{cavo:'7',descrizione:'fan coil finto',morsetti:['7','8'],dubbi:[]},{cavo:'9',descrizione:'ok finto',morsetti:['9'],dubbi:[]}],
  piante:[{pagina:195,parte:'DK8 pavimento',titolo:'CABIN PENTHOUSE DK8 FLOOR',img:{x:0,y:0,w:1000,h:640},livelli:pezzi.concat([{tipo:'punto',cavo:'55',ruolo:'partenza',xy:[900,320]},{tipo:'punto',cavo:'55',ruolo:'arrivo',xy:[60,560]},
    L_('35',[900,320],[900,200],[540,200]),L_('7',[900,320],[780,320],[780,560]),L_('9',[900,320],[900,440])])}]}},
 img:{'img:195':{m:'image/png',b:PNG}},binari:{'195':{c:[],s:S}}};
await p.evaluate(async j=>{const f=new File([JSON.stringify(j)],'lib.json',{type:'application/json'});await CAVI.importa(f,()=>{});},LIB);
/* etichette (file privato): «55» sul percorso vero, «35» sull'altro, la scritta FAN COIL, le partenze dal quadro */
const ET={tipo:'cantiere-etichette',T:'PENTHOUSE',fonte:'finto',pag:{'195':{W:2000,H:1280,
 n:[[1680,660,'55',0],[1580,780,'55',1],[1320,860,'55',0],[1096,1000,'55',1],[840,1100,'55',0],[360,1104,'55',0],[1820,520,'35',1],[1440,380,'35',0],[1080,280,'35',0],[720,180,'35',0],[380,400,'35',1],[220,660,'35',0],[140,900,'35',1]],
 w:[[360,1150,'FANCOIL',0],[1700,200,'MAIL BOX',1]],part:{'7':[1800,640],'55':[1800,640]}}}};
const imp=await p.evaluate(async j=>{const f=new File([JSON.stringify(j)],'et.json',{type:'application/json'});return await CAVI.importa(f,()=>{});},ET);
ok(imp&&imp.etichette===1&&imp.partenze===2,'etichette importate con le partenze',imp);
ok(await p.evaluate(()=>!!FSTORE['C6322/dis/lib/et/PENTHOUSE']||Object.keys(FSTORE).some(k=>/dis\/lib\/et\/PENTHOUSE$/.test(k))),'etichette sul server');
const part=await p.evaluate(()=>{const k=Object.keys(FSTORE).find(k=>/dis\/lib\/of\/PENTHOUSE$/.test(k));return k&&FSTORE[k]['195'];});
ok(part&&part['7']&&Math.abs(part['7'][0]-900)<1&&Math.abs(part['7'][1]-320)<1,'partenza riportata sulla pianta (scala 2000→1000)',part);
/* apri il 55 e la correzione */
await p.evaluate(()=>CAVI.apri({tipo:'PENTHOUSE',cavo:'55'}));await p.waitForTimeout(1500);
const nly=await p.evaluate(()=>document.querySelectorAll('#v8cv .ev .ly').length);console.log('linee disegnate del 55:',nly);
ok(nly<=3,'i 7 pezzi automatici diventano una linea sola (meno elementi, più veloce)',nly);
await p.evaluate(()=>CAVI.trApri('55'));await p.waitForTimeout(600);
const T0=await p.evaluate(()=>CAVI.V.TR.pz.length);ok(T0===1,'in correzione: un tratto solo invece di 7',T0);
ok(await p.$('#v8cv [data-k="trE"]')&&await p.$('#v8cv [data-k="trN"]')&&await p.$('#v8cv [data-k="trV"]')&&await p.$('#v8cv [data-k="trT"]'),'bottoni nuovi nella correzione');
/* navigazione: spostare il disegno non ridisegna i pallini */
const fermo=await p.evaluate(()=>{const g=document.querySelector('#v8cv .trc');g.setAttribute('data-x','1');const V=CAVI.V;for(let i=0;i<30;i++)CAVI.setVB([V.VB[0]+i,V.VB[1],V.VB[2],V.VB[3]]);const a=g.firstElementChild;a&&a.setAttribute('data-y','1');CAVI.setVB([V.VB[0]+3,V.VB[1],V.VB[2],V.VB[3]]);return !!(g.firstElementChild&&g.firstElementChild.getAttribute('data-y'));});
ok(fermo,'spostando il disegno i pallini non vengono ridisegnati');
/* è sbagliato → proposta che passa sui «55» */
await p.click('#v8cv [data-k="trE"]');await p.waitForTimeout(500);
let st=await p.evaluate(()=>({m:CAVI.v26.msg(),pz:CAVI.V.TR.pz}));console.log('proposta:',st.m);
ok(/Proposta 1 di \d/.test(st.m)&&/vicino a [3-9] numeri «55»/.test(st.m),'prima proposta: quella vicino ai numeri 55',st.m);
const fl=st.pz.flat();ok(fl.some(q=>q[0]===780&&q[1]===440)&&!fl.some(q=>q[1]===80),'passa dal percorso vero, non da quello del 35',JSON.stringify(st.pz));
await p.click('#v8cv [data-k="trE"]');await p.waitForTimeout(300);st=await p.evaluate(()=>CAVI.v26.msg());ok(/Proposta 2 di/.test(st),'seconda proposta',st);
await p.click('#v8cv [data-k="trU"]');await p.waitForTimeout(200);ok(await p.evaluate(()=>CAVI.V.TR.pz.flat().some(q=>q[1]===80)&&!CAVI.V.TR.prop),'↩ torna al percorso di prima');
await p.click('#v8cv [data-k="trE"]');await p.waitForTimeout(300);
/* ✗ non da qui sul percorso proposto → ricalcola senza passare di lì */
await p.click('#v8cv [data-k="trN"]');
const tap=async(x,y)=>{const m=await p.evaluate(([x,y])=>{const sv=document.querySelector('#v8d'),pt=sv.createSVGPoint();pt.x=x;pt.y=y;const q=pt.matrixTransform(sv.getScreenCTM());return [q.x,q.y];},[x,y]);await p.mouse.click(m[0],m[1]);await p.waitForTimeout(400);};
const dsg=(q,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((q[0]-a[0])*dx+(q[1]-a[1])*dy)/L));return Math.hypot(a[0]+t*dx-q[0],a[1]+t*dy-q[1]);};
await tap(660,440);st=await p.evaluate(()=>({m:CAVI.v26.msg(),pz:CAVI.V.TR.pz,ev:CAVI.V.TR.ev}));console.log('dopo ✗:',st.m);
ok(st.ev&&st.ev.length===1,'✗ segnato',st.ev);ok(!st.pz.some(pp=>pp.some((q,i)=>i&&dsg([660,440],pp[i-1],q)<10)),'il percorso non passa più dal punto ✗',JSON.stringify(st.pz));
/* ● passa di qui */
await p.click('#v8cv [data-k="trZ"]');await p.click('#v8cv [data-k="trV"]');await tap(300,320);st=await p.evaluate(()=>CAVI.V.TR.pz);
ok(st.some(pp=>pp.some((q,i)=>i&&dsg([300,320],pp[i-1],q)<3)),'passa dal punto ●',JSON.stringify(st));
/* salva → linee del 55 segnate «a mano», poche */
await p.click('#v8cv [data-k="trZ"]');await p.click('#v8cv [data-k="trE"]');await p.waitForTimeout(200);
await p.click('#v8cv [data-k="trS"]');await p.waitForTimeout(1500);
let L=await p.evaluate(()=>CAVI.pianta().livelli.filter(x=>x.tipo==='linea'&&x.cavo==='55'));ok(L.length===1&&L[0].man===1&&L[0].pts.length<=8,'salvato: una linea, segnata a mano',L.length,L[0]&&L[0].man,L[0]&&L[0].pts.length);
/* togli in correzione e salva senza percorso */
await p.evaluate(()=>CAVI.trApri('55'));await p.waitForTimeout(300);await p.click('#v8cv [data-k="trT"]');ok(await p.evaluate(()=>CAVI.V.TR.pz.length===0&&CAVI.V.TR.tolto),'togli: percorso vuoto');
await p.click('#v8cv [data-k="trS"]');await p.waitForTimeout(800);
L=await p.evaluate(()=>CAVI.pianta().livelli.filter(x=>String(x.cavo)==='55'));ok(!L.some(x=>x.tipo==='linea')&&L.some(x=>x.ruolo==='partenza')&&L.some(x=>x.ruolo==='arrivo'),'salvato senza percorso, partenza e arrivo restano',JSON.stringify(L));
/* a voce / scritto: «è sbagliato» rifà la strada; «deve andare al fan coil» */
await p.evaluate(()=>CAVI.apri({tipo:'PENTHOUSE',cavo:'55'}));await p.waitForTimeout(600);
let r=await p.evaluate(()=>String(ANIMA.trova('percorso.sbagliato','fai').a.fai({cavo:'55'},'è sbagliato')));await p.waitForTimeout(800);console.log('voce:',r);
ok(await p.evaluate(()=>CAVI.V.TR&&CAVI.V.TR.pz.length>0),'a voce: aperta la correzione e proposta la strada',r);
await p.evaluate(()=>{$('#t').value='deve andare al fan coil';manda();});await p.waitForTimeout(900);
const ul=await p.evaluate(()=>CH.filter(m=>m.k==='cap').slice(-1)[0].testo);console.log('fan coil:',ul);
ok(/Trovato «fan coil» in 1 punto/.test(ul),'trova la scritta FAN COIL e propone',ul);
ok(await p.evaluate(()=>{const z=CAVI.V.TR.pz.flat();const e=z[z.length-1];return Math.hypot(e[0]-180,e[1]-560)<5;}),'la strada arriva al fan coil');
await p.evaluate(()=>{$('#t').value='è sbagliato';manda();});await p.waitForTimeout(600);
ok(/Proposta 2/.test(await p.evaluate(()=>CH.filter(m=>m.k==='cap').slice(-1)[0].testo)),'«è sbagliato» scritto → proposta successiva');
await p.click('#v8cv [data-k="trX"]');await p.waitForTimeout(300);
/* togli automatici della tavola: restano ✓ e quelli salvati a mano */
await p.evaluate(()=>{const V=CAVI.V;V.C=null;});await p.evaluate(async()=>{await CAVI.conf();});
await p.evaluate(()=>CAVI.apri({tipo:'PENTHOUSE',cavo:'9'}));await p.waitForTimeout(600);await p.click('#v8cv .sc [data-k="ok"]');await p.waitForTimeout(500);
await p.evaluate(()=>{CAVI.V.C=null;CAVI.V.GIRO++;});await p.evaluate(()=>CAVI.disegna());await p.evaluate(()=>{document.querySelector('#v8cv .sc')&&0;});
await p.evaluate(()=>{CAVI.V.C=null;});await p.evaluate(()=>{const e=new Event('x');});
await p.evaluate(()=>{CAVI.chiudi();});await p.evaluate(()=>CAVI.apri({tipo:'PENTHOUSE'}));await p.waitForTimeout(600);
const bt=await p.$('#v8cv .sc [data-k="trTT"]');const btT=bt?await bt.textContent():'';console.log('bottone tavola:',btT);ok(/2 cavi/.test(btT),'tavola: 2 cavi automatici (35 e 7; il 9 ha ✓)',btT);
if(bt){await bt.click();await p.waitForTimeout(200);await p.click('#v8cv .sc [data-k="trTTsi"]');await p.waitForTimeout(1200);}
L=await p.evaluate(()=>[...new Set(CAVI.pianta().livelli.filter(x=>x.tipo==='linea').map(x=>x.cavo))].sort());ok(JSON.stringify(L)==='["9"]','tolti 35 e 7, resta il 9 con ✓',L);
ok(await p.evaluate(()=>Object.keys(FSTORE).some(k=>/dis\/lib\/tolti\/PENTHOUSE\/195\//.test(k))),'copia dei percorsi tolti sul server');
await p.click('#v8cv .sc [data-k="trRim"]');await p.waitForTimeout(1000);
L=await p.evaluate(()=>[...new Set(CAVI.pianta().livelli.filter(x=>x.tipo==='linea').map(x=>x.cavo))].sort());ok(JSON.stringify(L)==='["35","7","9"]','rimetti: tornano come prima',L);
r=await p.evaluate(()=>String(ANIMA.trova('percorso.tavola','fai').a.fai({},'togli i percorsi della tavola')));ok(/Li tolgo tutti\?/.test(r),'a voce chiede conferma prima di togliere la tavola',r);
if(SH){await p.evaluate(()=>CAVI.apri({tipo:'PENTHOUSE',cavo:'55'}));await p.waitForTimeout(800);await p.evaluate(()=>CAVI.trApri('55'));await p.waitForTimeout(300);await p.click('#v8cv [data-k="trE"]');await p.waitForTimeout(600);await p.screenshot({path:SH});}
ok(!errs.length,'nessun errore',errs);
console.log(KO?'KO '+KO:'TUTTO OK');await b.close();})();
