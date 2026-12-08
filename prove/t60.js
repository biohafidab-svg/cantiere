/* t60 · v0.27.2: disegni per ponte in fila (DK8, DK7, quadro), un tocco = un disegno solo, sovrapposti solo col permesso del capo, il Capitano naviga (sul soffitto nello stesso punto, luci del DK7, quadro, torna al ponte) e conosce le sigle delle luci. Solo dati finti. */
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
const PZ=(pag,parte,tit)=>({pagina:pag,parte,titolo:tit,img:{x:0,y:0,w:1000,h:640},livelli:[]});
const LIB={tipo:'cantiere-libretto',fonte:'finto',aspetto:{},tipi:{PENTHOUSE:{cavi:[{cavo:'43',descrizione:'prese finte',morsetti:['43','44'],dubbi:[]}],piante:[
 PZ(192,'DK8 pavimento 1','CABIN PENTHOUSE DK8 FLOOR - 1'),PZ(195,'DK8 pavimento','CABIN PENTHOUSE DK8 FLOOR'),PZ(198,'DK8 soffitto 3','CABIN PENTHOUSE DK8 CEILING - 3'),PZ(199,'DK8 luci','CABIN PENTHOUSE DK8 LIGHTS'),PZ(203,'DK7 pavimento','CABIN PENTHOUSE DK7 - FLOOR'),PZ(207,'DK7 luci','CABIN PENTHOUSE DK7 LIGHTS')]}},
 img:Object.fromEntries([192,195,198,199,203,207,183,184,185].map(n=>['img:'+n,{m:'image/png',b:PNG}])),binari:{}};
await p.evaluate(async j=>{const f=new File([JSON.stringify(j)],'lib.json',{type:'application/json'});await CAVI.importa(f,()=>{});},LIB);
const ET={tipo:'cantiere-etichette',T:'PENTHOUSE',versione:2,pag:{
 '195':{W:2000,H:1280,n:[],w:[],al:{base:195,sc:1,dx:0,dy:0}},'198':{W:2000,H:1280,n:[],w:[],al:{base:195,sc:1,dx:100,dy:0}},
 '199':{W:2000,H:1280,n:[],w:[],sig:[[600,400,'LR12'],[900,500,'VE1']],al:{base:195,sc:.5,dx:200,dy:100}},'203':{W:2000,H:1280,n:[],w:[],al:{base:203,sc:1,dx:0,dy:0}},'207':{W:2000,H:1280,n:[],w:[],al:{base:203,sc:1,dx:0,dy:0}}}};
await p.evaluate(async j=>{const f=new File([JSON.stringify(j)],'et.json',{type:'application/json'});return await CAVI.importa(f,()=>{});},ET);
const SAP={tipo:'cantiere-sapere',versione:1,T:{PENTHOUSE:{testo:'# Sapere finto\n## Sigle delle luci DK8\n- **LR12** · luce · biblioteca · DALI\n- **DR4** · lampadario · pranzo · DALI\n'}}};
await p.evaluate(async j=>{const f=new File([JSON.stringify(j)],'sap.json',{type:'application/json'});return await CAVI.importa(f,()=>{});},SAP);
const QF={tipo:'cantiere-quadretti',versione:1,q:{PENTHOUSE:{pag:[183,184,185],var:{},leg:[],kc:[],comp:{183:{T:[],R:[],M:[{c:'43',xy:[300,500]}]},184:{T:[],R:[],M:[]},185:{T:[],R:[],M:[]}},cavi:{'43':{pag:183,xy:[300,500],lab:[],term:'ACB03',rele:[],tes:[]}}}},img:{}};
await p.evaluate(async j=>{const f=new File([JSON.stringify(j)],'q.json',{type:'application/json'});return await CAVI.importa(f,()=>{});},QF);
await p.evaluate(()=>{CH=[];disegnaTutto();});
const ult=()=>p.evaluate(()=>CH.filter(m=>m.k==='cap').slice(-1)[0].testo);
const scrivi=async(f,w)=>{await p.evaluate(f=>{$('#t').value=f;manda();},f);await p.waitForTimeout(w||900);};
const parte=()=>p.evaluate(()=>(CAVI.pianta()||{}).parte);
await p.evaluate(()=>CAVI.apri({tipo:'PENTHOUSE'}));await p.waitForTimeout(800);
const ch=await p.evaluate(()=>[...document.querySelectorAll('#v8cv .livs .fl27')].map(b=>b.textContent));console.log('ponti:',ch.join(' | '));
ok(ch.includes('▦ DK8')&&ch.includes('▦ DK7')&&ch.includes('▦ quadro'),'bottoni dei ponti e del quadro',ch);
await p.click('#v8cv .livs [data-fila="DK8"]');await p.waitForTimeout(500);
let f=await p.evaluate(()=>{const o=document.getElementById('fila27');return o?{n:o.querySelectorAll('.f27c').length,t:[...o.querySelectorAll('.f27t')].map(x=>x.textContent),s:!!o.querySelector('[data-f27="s"]'),img:o.querySelectorAll('.f27c img[src^="data:"]').length}:null;});
console.log('fila DK8:',JSON.stringify(f));ok(f&&f.n===3&&f.t.join()==='DK8 PAVIMENTO,DK8 SOFFITTO 3,DK8 LUCI'&&f.img===3,'DK8: 3 disegni in fila (il pezzo tolto non c\'è)',f);
ok(f&&!f.s,'sovrapposti spento di partenza: niente ◫',f);
await p.click('#fila27 .f27c:nth-child(2)');await p.waitForTimeout(600);ok(!(await p.$('#fila27'))&&/soffitto 3/.test(await parte()),'tocco su un disegno: si apre solo quello',await parte());
await p.evaluate(()=>{PREF.sovr27=true;});await p.click('#v8cv .livs [data-fila="DK8"]');await p.waitForTimeout(400);await p.click('#fila27 [data-f27="s"]');await p.waitForTimeout(500);
ok(await p.evaluate(()=>document.querySelectorAll('#fila27 .f27s image').length===3),'il capo accende ◫: i 3 disegni sovrapposti');
await p.click('#fila27 [data-f27="x"]');await p.evaluate(()=>{PREF.sovr27=false;});
/* il Capitano naviga */
await p.evaluate(()=>CAVI.apri({tipo:'PENTHOUSE',parte:'DK8 pavimento'}));await p.waitForTimeout(500);await p.evaluate(()=>CAVI.setVB([400,250,200,100]));
await scrivi('sul soffitto',1300);const vb=await p.evaluate(()=>CAVI.V.VB.map(Math.round));console.log('soffitto:',await parte(),vb,await ult());
ok(/soffitto 3/.test(await parte()),'«sul soffitto» apre il soffitto dello stesso ponte');ok(Math.abs(vb[0]+vb[2]/2-450)<6&&Math.abs(vb[1]+vb[3]/2-300)<6,'nello stesso punto del pavimento',vb);
await scrivi('apri le luci del dk7');ok(/DK7 luci/.test(await parte()),'«apri le luci del dk7»',await parte());
await scrivi("cos'è lr12");let u=await ult();ok(/^LR12: luce · biblioteca · DALI\.$/.test(u),'sigla dal sapere',u);
await scrivi("dov'è ve1",1200);u=await ult();ok(/VE1 è sul disegno delle luci ma non è nelle tabelle/.test(u)&&/DK8 luci/.test(await parte())&&await p.evaluate(()=>document.querySelectorAll('#v8cv .ev .sg27').length===1),'«dov\'è VE1»: segnata sul disegno luci, e dice che non è in tabella',u);
await scrivi('lr12');await scrivi('lr12',1200);u=await ult();ok(/Te l'ho segnata/.test(u),'se insisti sulla sigla te la segna sul disegno',u);
await scrivi('quadro',1000);f=await p.evaluate(()=>{const o=document.getElementById('fila27');return o?o.querySelectorAll('.f27c').length:0;});ok(f===3,'«quadro»: i 3 quadretti in fila',f);
await p.click('#fila27 .f27c:nth-child(2)');await p.waitForTimeout(600);ok(/quadretto 2/.test(await parte()),'tocco sul quadretto 2',await parte());
await scrivi('torna al ponte');ok(await p.evaluate(()=>!!document.getElementById('fila27')),'«torna al ponte»: i disegni in fila');
ok(await p.evaluate(()=>!!ANIMA.trova('disegni.vai','fai')&&!!ANIMA.trova('disegni.sigla','fai')&&!!ANIMA.trova('disegni.fila','fai')),'azioni per l\'AI: disegni.vai, fila, sigla');
if(SH){await p.click('#fila27 [data-f27="x"]').catch(()=>{});await p.evaluate(()=>CAVI.apri({tipo:'PENTHOUSE'}));await p.waitForTimeout(500);await p.click('#v8cv .livs [data-fila="DK8"]');await p.waitForTimeout(500);await p.screenshot({path:SH});}
ok(!errs.length,'nessun errore',errs);
console.log(KO?'KO '+KO:'TUTTO OK');await b.close();})();
