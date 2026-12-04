/* t46 · v0.17.0: lucchetto nel PDF (scelte multiple che restano), combinazioni, grafico zona/cabina, Sposta assegnazioni, Capitano */
const {chromium}=require('playwright');const fs=require('fs');
const PROG=process.env.PROG||'/home/claude/an/piatt/progetto-C6322.json',APP=process.env.APP||process.cwd()+'/c.html',SH=process.env.SHOT||'';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:820},hasTouch:true});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
await p.goto('file://'+APP);await p.waitForTimeout(500);
await p.click('text=Sono il capo');const ins=await p.$$('#start input');await ins[0].fill('PROVA');await ins[1].fill('Hafid Test');await ins[2].fill('1234');await p.click('#start >> text=Crea');await p.waitForTimeout(600);
await p.evaluate(t=>importa(leggiPacchetto(t,'x.json')),fs.readFileSync(PROG,'utf8'));await p.waitForTimeout(800);
let KO=0;const ko=(...a)=>{KO++;console.log('KO',...a);};const ok=(c,...a)=>{if(!c)ko(...a);};
await p.evaluate(()=>{DB.st=DB.st||{};DB.ass=DB.ass||{};DB.pers.op1={nome:'Leo Prova',ruolo:'op',mansioni:['fru']};DB.pers.op2={nome:'Ivo Prova',ruolo:'op',mansioni:['fru']};
 let i=0;for(const r of DNA().elenco){const n=String(r[0]);i++;if(String(r[1])==='7'){(DB.ass[ku(n)]=DB.ass[ku(n)]||{}).fru='op1';}const x=i%7;if(x<2)(DB.st[ku(n)]=DB.st[ku(n)]||{}).fru={s:'fatta',chi:'op1',conf:1,t:Date.now()};else if(x===2)(DB.st[ku(n)]=DB.st[ku(n)]||{}).fru={s:'manca',nota:'manca presa',chi:'op1',t:Date.now()};}IDXv=null;});
/* ---- PDF con il lucchetto ---- */
await p.evaluate(()=>{v6PdfApri({});V6D.ruote=1;v6PdfDisegna();});await p.waitForTimeout(400);
let d=await p.evaluate(()=>({rulli:[...document.querySelectorAll('#v6pdf .v7rul')].map(x=>x.dataset.r).join(','),riga:document.querySelectorAll('#v6pdf .v7riga').length,vecchie:document.querySelectorAll('#v6pdf .v6rw').length,pv:!!document.querySelector('#v6pdf .v6pv svg')}));
console.log('lucchetto:',JSON.stringify(d));ok(d.riga===1&&/lav,l1,l2,op,st,stile,elenco/.test(d.rulli)&&!d.vecchie&&d.pv,'rulli su una riga');
const pv0=await p.$eval('#v6pdf .v6pv',e=>e.getBoundingClientRect().top);await p.evaluate(()=>{V6D.ruote=0;v6PdfDisegna();});const pv1=await p.$eval('#v6pdf .v6pv',e=>e.getBoundingClientRect().top);ok(Math.abs(pv0-pv1)<2,'il PDF non si sposta',pv0,pv1);
await p.evaluate(()=>{V6D.ruote=1;v6PdfDisegna();});
/* tieni premuto: fatte + da fare + da finire */
for(const v of ['fatta','libera','manca']){await p.evaluate(v=>{const r=V7R.st;v7Tieni(r,v);},v);await p.waitForTimeout(80);}
ok(await p.evaluate(()=>arr(FG.st).slice().sort().join()==='fatta,libera,manca'),'tre stati',await p.evaluate(()=>JSON.stringify(FG.st)));
/* scorro il rullo dello stato col dito: le tre scelte devono restare */
const bx=await p.$eval('#v6pdf .v7rul[data-r="st"]',e=>{e.scrollIntoView();const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};});
await p.mouse.move(bx.x,bx.y);await p.mouse.down();await p.mouse.move(bx.x,bx.y-40,{steps:6});await p.mouse.up();await p.waitForTimeout(500);
ok(await p.evaluate(()=>arr(FG.st).slice().sort().join()==='fatta,libera,manca'),'le scelte restano dopo lo scorrere',await p.evaluate(()=>JSON.stringify(FG.st)));
if(SH)await p.screenshot({path:SH+'-lucchetto.png'});
/* il Capitano mette i filtri: i rulli girano e il valore vola */
const r1=await p.evaluate(()=>{const x=ANIMA.trova('documento.scegli','fai');return String(x.a.fai({livello1:['8','9'],foglio:'orizzontale'},''));});
await p.waitForTimeout(250);const gira=await p.evaluate(()=>!!document.querySelector('#v6pdf .v7rul.gira')||!!document.querySelector('.v7vola'));
console.log('Capitano scegli:',r1,'· gira:',gira);ok(/PDF:/.test(r1)&&!/Promise/.test(r1),'risposta subito con i numeri');ok(gira,'i rulli girano');
await p.waitForTimeout(2200);ok(await p.evaluate(()=>arr(FG.l1).join()==='8,9'&&DOCC.or==='o'),'valori messi');
const chiuso=await p.evaluate(()=>V6D.chiuso);ok(chiuso,'lucchetto chiuso alla fine');
/* combinazioni */
await p.evaluate(()=>{V6D.ruote=1;v6PdfDisegna();});
const sv=await p.evaluate(()=>String(ANIMA.trova('documento.salva_combinazione','fai').a.fai({nome:'33'},'salva come 33')));console.log('salva:',sv);ok(/Salvata «33»/.test(sv),'salva combinazione');
const svt=await p.evaluate(()=>{let U=null;const o=fai;fai=(t,u,x)=>{U=u;return o(t,u,x);};const r=String(ANIMA.trova('documento.salva_combinazione','fai').a.fai({nome:'controllo sera'},'salvala per tutti come controllo sera'));fai=o;return {r,U:JSON.stringify(U)};});
console.log('per tutti:',svt.r,svt.U.slice(0,90));ok(/squadra/.test(svt.r)&&/cfg\/comb\//.test(svt.U),'combinazione per tutti in cfg');
await p.evaluate(()=>{const x=ANIMA.trova('documento.scegli','fai');x.a.fai({livello1:['10']},'');});await p.waitForTimeout(2600);
const cb=await p.evaluate(()=>String(ANIMA.trova('documento.combinazione','fai').a.fai({nome:'33'},'')));console.log('metti 33:',cb);await p.waitForTimeout(2600);
ok(/Combinazione «33»/.test(cb)&&await p.evaluate(()=>arr(FG.l1).join()==='8,9'&&arr(FG.st).length===3),'rimette la combinazione');
const st33=await p.evaluate(()=>v7TrovaC('stile 33')&&v7TrovaC('stile 33').nome);ok(st33==='33','«stile 33» = combinazione');
const sblu=await p.evaluate(()=>v7TrovaC('stile blu'));ok(!sblu,'«stile blu» non è una combinazione');
await p.evaluate(()=>{V6D.ruote=1;v6PdfDisegna();});const cbh=await p.evaluate(()=>document.querySelector('#v6pdf .v7cb').textContent);ok(/33/.test(cbh)&&/controllo sera/.test(cbh)&&/squadra/.test(cbh),'riga combinazioni',cbh);
if(SH)await p.screenshot({path:SH+'-comb.png'});
await p.evaluate(()=>{v6PdfChiudi();});
/* ---- grafico: zona e cabina ---- */
const gz=await p.evaluate(()=>{CH=[];disegnaTutto();const t=strumento('grafico',{livello1:'8',livello2:'2'},'');const m=CH[CH.length-1];return {t,g:m.card.g,h:document.querySelector(`[data-m="${m.id}"]`).innerHTML.length};});
console.log('zona:',gz.g,gz.t.slice(0,80));ok(gz.g==='zona','grafico zona');
const gz2=await p.evaluate(()=>{CH=[];disegnaTutto();return String(strumento('grafico',{livello2:'2'},''));});console.log('zona senza ponte:',gz2.slice(0,110));ok(/Chiedi quale/.test(gz2),'zona senza ponte: chiede quale');
const gz3=await p.evaluate(()=>{segApri({pid:'op1',lav:'fru'});assFs(segAperta(),false);const t=String(strumento('grafico',{livello2:'2'},''));const m=CH[CH.length-1];return {t,f:JSON.stringify(m.card.f),g:m.card.g};});console.log('zona dal contesto:',gz3.f);ok(gz3.g==='zona'&&/"l1":\["7"\]/.test(gz3.f),'zona prende il ponte aperto');
const gc=await p.evaluate(()=>{const x=ANIMA.trova('grafiche.mostra','fai');const t=String(x.a.fai({unita:['7031']},''));const m=CH[CH.length-1];return {t,g:m.card.g,h:document.querySelector(`[data-m="${m.id}"]`).textContent};});
console.log('cabina:',gc.t.slice(0,120));ok(gc.g==='cabina'&&/7031/.test(gc.h)&&/Frutti/.test(gc.h),'grafico cabina');
const gx=await p.evaluate(()=>String(strumento('grafico',{unita:'99999'},'')));ok(/non esiste/.test(gx),'cabina che non esiste');
if(SH){await p.evaluate(()=>{flow.scrollTop=flow.scrollHeight;});await p.screenshot({path:SH+'-grafico.png'});}
/* ---- Sposta ---- */
const sp=await p.evaluate(()=>{const x=ANIMA.trova('sposta.apri','fai');return String(x.a.fai({persona:'Leo',verso:'Ivo',lavoro:'frutti'},'Leo è assente, dai le sue cabine dei frutti a Ivo'));});console.log('sposta:',sp);
ok(/Sposta aperto/.test(sp)&&/Ivo/.test(sp),'sposta.apri');
let s=await p.evaluate(()=>{const m=spoAperta();return {fs:ASSFS===m.id,n:m.card.unita.length,tot:segContaL('op1','fru'),fatte:m.card.unita.filter(n=>(st(n,'fru')||{}).s==='fatta').length};});console.log('scelte:',JSON.stringify(s));
ok(s.fs&&s.n===s.tot&&s.n>0&&!s.fatte,'assente = prende tutte, non le fatte');
if(SH)await p.screenshot({path:SH+'-sposta.png'});
await p.evaluate(()=>{const m=spoAperta();m.card.unita=m.card.unita.slice(0,5);spoAgg(m);});
const ap=await p.evaluate(()=>{const m=spoAperta(),U2=m.card.unita.slice();let U=null;const o=fai;fai=(t,u,x)=>{U=u;return o(t,u,x);};spoApplica(m);fai=o;return {U2,U,st:m.card.stato};});
const ks=Object.keys(ap.U||{});ok(ap.st==='fatto','sposta applicato');ok(ap.U2.every(n=>ap.U[`ass/${n}/fru`]==='op2'||Object.keys(ap.U).some(k=>k.endsWith('/fru')&&ap.U[k]==='op2')),'ass passate a Ivo');
ok(ks.filter(k=>k.startsWith('msg/op1/')).length===1&&ks.filter(k=>k.startsWith('msg/op2/')).length===1,'avvisati tutti e due',ks.filter(k=>k.startsWith('msg')).join(' '));
const nes=await p.evaluate(()=>{const m=spoApri({pid:'op1',lav:'fru',a:'nessuno'});const c=m.card;c.unita=DNA().elenco.map(r=>String(r[0])).filter(n=>spoOk(c,n)).slice(0,2);let U=null;const o=fai;fai=(t,u,x)=>{U=u;return o(t,u,x);};spoApplica(m);fai=o;return Object.entries(U).filter(([k])=>k.startsWith('ass/')).map(([k,v])=>v);});
ok(nes.length===2&&nes.every(v=>v===null),'rimettere da fare = toglie l\'assegnazione',JSON.stringify(nes));
const mn=await p.evaluate(()=>SH.menu()[1]);ok(/Sposta assegnazioni/.test(mn),'menu Sposta');
const senza=await p.evaluate(()=>ANIMA.senza());ok(!senza.length,'funzioni senza blocco',senza.join(','));
console.log(errs.length?'ERRORI '+errs.join(' | '):'nessun errore pagina');if(errs.length)KO++;
console.log(KO?'KO '+KO:'TUTTO OK');await b.close();process.exit(KO?1:0);})();
