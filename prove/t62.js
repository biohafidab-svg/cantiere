/* t62 · v0.27.4: frasi vere di Hafid (8/12) — capite dall'app senza AI dove sono sicure, e le risposte della AI passano dalla stessa voce (niente domande per offrire, niente asterischi). Solo dati finti. */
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
await p.evaluate(()=>{CH=[];disegnaTutto();CAVI.V.T='PENTHOUSE';});
const ult=()=>p.evaluate(()=>CH.filter(m=>m.k==='cap').slice(-1)[0].testo);
const scrivi=async(f,w)=>{await p.evaluate(f=>{$('#t').value=f;manda();},f);await p.waitForTimeout(w||900);};
let AIchiamate=0;await p.evaluate(()=>{LS.set('cant-gem','AIzaFINTA');window.__ai=0;gemini=async()=>{window.__ai++;return {candidates:[{content:{parts:[{text:'Quadretto aperto. Vuoi fare un controllo?'}]}}]};};});
const parte=()=>p.evaluate(()=>(CAVI.pianta()||{}).parte);
/* frasi sicure: niente AI */
const sicure=[['Apre il disegno della penthouse.',async()=>p.evaluate(()=>CAVI.V.on&&CAVI.V.T==='PENTHOUSE')],
 ['quadretto due',async()=>/quadretto 2/.test(await parte())],['quadro numero due',async()=>/quadretto 2/.test(await parte())],['apri quadro numero due',async()=>/quadretto 2/.test(await parte())],
 ['evidenzia il cavo 43',async()=>/cavo 43/.test(await ult())],['nel quadretto',async()=>/quadretto 1/.test(await parte())&&/Quadretto 1 del PENTHOUSE: il cavo 43/.test(await ult())],
 ['sul soffitto',async()=>/soffitto/.test(await parte())],['torna al ponte',async()=>p.evaluate(()=>!!document.getElementById('fila27'))],["cos'è LR12",async()=>/^LR12: luce · biblioteca/.test(await ult())]];
for(const [f,c] of sicure){const n0=await p.evaluate(()=>window.__ai);await scrivi(f,1200);const n1=await p.evaluate(()=>window.__ai);const v=await c();console.log((v&&n1===n0?'ok ':'KO ')+f+' → '+(await ult()).replace(/<[^>]+>/g,'').slice(0,70));ok(v&&n1===n0,'senza AI: '+f);await p.evaluate(()=>{const o=document.getElementById('fila27');if(o)o.remove();});}
/* risposte vere della AI viste sul telefono: passano dalla voce */
const viste=['Quadretto aperto. Vuoi fare un controllo?','Il cavo 43 del PENTHOUSE alimenta le prese della cabina. Usa i morsetti 43-44 e il termico **ACB03**. Vuoi vedere un arrivo?','Non posso leggere il sapere per questa domanda. Comunque, per il cavo 27, i morsetti sono 27-28 e il termico è **ACB10**. Altro?','Non posso evidenziare il cavo 27 nel quadretto, ma puoi vederlo collegato ai morsetti 27-28 e al termico ACB10 sul disegno aperto. Ti serve una foto della centralina?','Cerco il disegno della PENTHOUSE e se c\'è lo metto in chat. Altrimenti apro l\'elenco.'];
for(const t of viste){const u=await p.evaluate(t=>cap(t).testo,t);console.log('  ',u.replace(/<[^>]+>/g,''));ok(!/\?\s*$/.test(u)&&!/\*/.test(u),'voce: '+t.slice(0,40),u);}
ok(!errs.length,'nessun errore',errs);
console.log(KO?'KO '+KO:'TUTTO OK');await b.close();})();
