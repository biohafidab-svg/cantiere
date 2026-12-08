/* t61 · v0.27.3: un solo importa con tappe per nome, pacchetto di più file, «cosa c'è caricato», cervello sul server per tutti (risposte pronte, conferme, modo di parlare, sapere, versione di prima). Solo dati finti. */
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
const LIB={tipo:'cantiere-libretto',fonte:'finto',aspetto:{},tipi:{PENTHOUSE:{cavi:[{cavo:'43',descrizione:'prese finte',morsetti:['43','44'],dubbi:[]}],piante:[{pagina:195,parte:'DK8 pavimento',titolo:'FLOOR',img:{x:0,y:0,w:1000,h:640},livelli:[]}]}},img:{'img:195':{m:'image/png',b:PNG}},binari:{}};
await p.evaluate(async j=>{const f=new File([JSON.stringify(j)],'lib.json',{type:'application/json'});await CAVI.importa(f,()=>{});},LIB);
const nomi=await p.evaluate(()=>TAPPE.lista('importa').map(t=>t.nome).sort());console.log('importa:',nomi.join(', '));
ok(['cantiere-cervello','cantiere-etichette','cantiere-officina','cantiere-pacchetto','cantiere-penthouse','cantiere-quadretti','cantiere-sapere'].every(n=>nomi.includes(n)),'un solo importa con le tappe per nome',nomi);
const src=await p.evaluate(()=>[...document.scripts].map(s=>s.textContent).join('\n'));ok(!/=CAVI\.importa;\s*CAVI\.importa=async function\(file,avanz\)\{let testa=''[^]*?return \w+\(file,avanz\)/.test(src.replace(/\{const base=CAVI\.importa;[^]*?\};\}/,'')),'niente più involucri sull\'importa');
/* pacchetto: sapere + etichette in un file solo */
const parti=[{tipo:'cantiere-sapere',versione:1,T:{PENTHOUSE:{testo:'# Sapere finto del pacchetto\n- **LR12** · luce · biblioteca · DALI'}}},{tipo:'cantiere-etichette',T:'PENTHOUSE',versione:2,pag:{'195':{W:2000,H:1280,n:[[100,100,'43',0]],w:[],part:{'43':[1800,640],'15/1':[1700,600]}}}}];
const pac=await p.evaluate(async P=>{const enc=new TextEncoder();const corpi=P.map(x=>enc.encode(JSON.stringify(x)));let da=0;const idx=corpi.map((c,i)=>{const r={tipo:P[i].tipo,nome:P[i].tipo,da,a:da+c.length};da+=c.length;return r;});
 const H=JSON.stringify({tipo:'cantiere-pacchetto',versione:1,id:'prova',parti:idx})+'\n';const f=new File([H,...corpi],'pacchetto.json',{type:'application/json'});return await CAVI.importa(f,()=>{});},parti);
console.log('pacchetto:',JSON.stringify(pac));ok(pac&&pac.pacchetto&&pac.parti.join()==='cantiere-sapere,cantiere-etichette','pacchetto: le 2 parti caricate',pac);
ok(await p.evaluate(()=>{const k=Object.keys(FSTORE).find(x=>/dis\/lib\/of\/PENTHOUSE$/.test(x));return k&&FSTORE[k]['195']['15_1'];}),'partenza «15/1» salvata con un nome valido per il server');
ok(await p.evaluate(()=>{const k=Object.keys(FSTORE);return k.some(x=>/dis\/lib\/sap\/PENTHOUSE$/.test(x))&&k.some(x=>/dis\/lib\/et\/PENTHOUSE$/.test(x))&&k.some(x=>/dis\/lib\/of\/PENTHOUSE$/.test(x));}),'sul server: sapere, etichette e partenze');
const car=await p.evaluate(()=>{const k=Object.keys(FSTORE).find(x=>/dis\/lib\/carichi$/.test(x));return k?Object.keys(FSTORE[k]):[];});ok(car.includes('cantiere-libretto')&&car.includes('cantiere-sapere')&&car.includes('cantiere-etichette'),'registro dei caricamenti',car);
await p.evaluate(()=>apriSheet('caricato'));await p.waitForTimeout(900);const ct=await p.evaluate(()=>(document.getElementById('car27')||{}).textContent||'');console.log('caricato:',ct.slice(0,200));
ok(/● Libretto dei disegni/.test(ct)&&/● Sapere tecnico/.test(ct)&&/○ Quadretti/.test(ct)&&/l'operaio non carica niente/i.test(ct),'pagina «cosa c\'è caricato»',ct.slice(0,160));await p.evaluate(()=>apriSheet());
/* cervello sul server */
const CV={formato:'cantiere-cervello',versione:2,sin:[['la bobina','stesura cavi']],regole:['Le prese 115 sono sempre sul lato letto'],parla:['Chiama la persona per nome quando la saluti'],ok:['Oook.'],risposte:[['chi è il capo cantiere','Il capo cantiere è Mario Prova.']],sapere:{PENTHOUSE:'# Sapere dal cervello\n- **DR4** · lampadario · pranzo · DALI'}};
let r=await p.evaluate(async j=>{const f=new File([JSON.stringify(j)],'cervello.json',{type:'application/json'});return await CAVI.importa(f,()=>{});},CV);console.log('cervello:',JSON.stringify(r));
ok(r&&r.cervello&&r.risposte===1&&r.sapere===1,'cervello caricato per tutti',r);
ok(await p.evaluate(()=>Object.keys(FSTORE).some(x=>/dis\/cervello$/.test(x))),'cervello sul server');
await p.evaluate(()=>{CH=[];disegnaTutto();$('#t').value='chi è il capo cantiere';manda();});await p.waitForTimeout(600);
ok(await p.evaluate(()=>CH.filter(m=>m.k==='cap').slice(-1)[0].testo==='Il capo cantiere è Mario Prova.'),'risposta pronta del cervello, senza AI');
ok(await p.evaluate(()=>cptOk()==='Oook.'&&cptOk()==='Oook.'),'conferme dal cervello');
ok(await p.evaluate(()=>/Chiama la persona per nome quando la saluti/.test(costituzione('ciao'))&&/Le prese 115 sono sempre sul lato letto/.test(costituzione('ciao'))),'modo di parlare e regole nelle istruzioni');
ok(await p.evaluate(()=>anSin('la bobina')==='stesura cavi'),'sinonimi del cervello');
ok(await p.evaluate(()=>/DR4/.test((V24S.PENTHOUSE||{}).testo||'')),'sapere dal cervello');
/* versione di prima */
await p.evaluate(async j=>{j.risposte=[['chi è il capo cantiere','Nuova risposta.']];const f=new File([JSON.stringify(j)],'cervello2.json',{type:'application/json'});await CAVI.importa(f,()=>{});},CV);
ok(await p.evaluate(()=>cervSrv().risposte[0][1]==='Nuova risposta.'),'secondo cervello');
const pr=await p.evaluate(async()=>{const t=await cervPrima();return [t,cervSrv().risposte[0][1]];});ok(pr[1]==='Il capo cantiere è Mario Prova.','↩ cervello di prima',pr);
const fl=await p.evaluate(()=>cervFile());ok(fl.versione===2&&fl.risposte.length===1&&fl.sapere.PENTHOUSE,'⬇ scarica: il cervello completo',Object.keys(fl));
ok(!errs.length,'nessun errore',errs);
console.log(KO?'KO '+KO:'TUTTO OK');await b.close();})();
