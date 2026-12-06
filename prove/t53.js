/* t53 · v0.23.0: file «cantiere-penthouse» (cavi tracciati dal PDF, termici ACB, catene del cucito): importa solo il tipo, non tocca gli altri. Dati finti; con PH=<file> prova anche il file vero. */
const {chromium}=require('playwright');const fs=require('fs');
const PROG=process.env.PROG||'',PH=process.env.PH||'',APP=process.env.APP||process.cwd()+'/c.html',SH=process.env.SHOT||'';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:820},hasTouch:true});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
await p.goto('file://'+APP);await p.waitForTimeout(500);
await p.click('text=Sono il capo');const ins=await p.$$('#start input');await ins[0].fill('PROVA');await ins[1].fill('Hafid Test');await ins[2].fill('1234');await p.click('#start >> text=Crea');await p.waitForTimeout(600);
await p.evaluate(t=>importa(leggiPacchetto(t,'x.json')),PROG?fs.readFileSync(PROG,'utf8'):'numero,ponte,zona,tipo\n9001,8,1,PENTHOUSE\n9002,7,1,PENTHOUSE\n6001,6,1,S01\n');await p.waitForTimeout(800);
let KO=0;const ko=(...a)=>{KO++;console.log('KO',...a);};const ok=(c,...a)=>{if(!c)ko(...a);};
await p.evaluate(()=>{CFG.url='https://server.finto';window.FSTORE={};window.ROTTO=0;const vecchio=fb;fb=async(u,o)=>{const m=String(u).match(/_file\/[^/]+\/(.+)\.json/);if(!m)return vecchio(u,o);const k=decodeURIComponent(m[1]);
 if(o&&o.method==='PUT'){if(window.ROTTO&&k.includes('/img/')){window.ROTTO--;if(!window.ROTTO)return {ok:false,status:503,json:async()=>({})};}const v=JSON.parse(o.body);if(v===null){for(const x of Object.keys(FSTORE))if(x===k||x.startsWith(k+'/'))delete FSTORE[x];}else FSTORE[k]=v;return {ok:true,status:200,json:async()=>({})};}
 if(FSTORE[k]!==undefined)return {ok:true,status:200,json:async()=>JSON.parse(JSON.stringify(FSTORE[k]))};
 const sub=Object.keys(FSTORE).filter(x=>x.startsWith(k+'/'));if(sub.length){const o2={};for(const x of sub){const pz=x.slice(k.length+1).split('/');let c=o2;pz.slice(0,-1).forEach(q=>c=c[q]=c[q]||{});c[pz[pz.length-1]]=FSTORE[x];}return {ok:true,status:200,json:async()=>o2};}
 return {ok:true,status:200,json:async()=>null};};DB.pers.op1={nome:'Noor Test',ruolo:'op',mansioni:['fru']};});

const PNG='iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
const L_=(c,...pts)=>({tipo:'linea',cavo:c,colore:'g',pts});
const PI=(n,parte)=>({pagina:n,parte,titolo:'TAVOLA FINTA '+n,img:{x:0,y:0,w:2384,h:1684},livelli:[],senzaPercorso:[],altre:[]});
const LIB={tipo:'cantiere-libretto',fonte:'finto',aspetto:{},tipi:{
 S01:{cavi:[{cavo:'3',descrizione:'finto',morsetti:['3','4'],dubbi:[]}],piante:[{pagina:1,parte:'pavimento',img:{x:0,y:0,w:1000,h:600},livelli:[L_('3',[950,300],[900,300])]}]},
 PENTHOUSE:{cavi:[{cavo:'11',descrizione:'finto vecchio',morsetti:['11','12'],dubbi:[],termico:'ID01'}],piante:[PI(10,'DK8 pavimento'),PI(11,'DK8 soffitto 3'),PI(12,'DK8 luci')],termici:{leg:[['ID01','vecchia']]}}},
 img:{'img:1':PNG,'img:10':PNG,'img:11':PNG,'img:12':PNG},binari:{}};
const r1=await p.evaluate(async j=>{const f=new File([JSON.stringify(j)],'lib.json',{type:'application/json'});return await CAVI.importa(f,()=>{});},LIB);ok(r1&&r1.tipi===2,'libretto finto',JSON.stringify(r1));
/* 1 · file penthouse finto: 2 cavi in coppia sul soffitto, 1 sul pavimento, una catena di 4 punti */
const PHT=JSON.parse(JSON.stringify(LIB.tipi.PENTHOUSE));
PHT.termici={leg:[['ACB01','finto luci'],['ACB12','finto luci 2']],fonte:'finta'};
PHT.cavi=[{cavo:'11',descrizione:'finto pavimento',morsetti:['11','12'],dubbi:['da confermare'],termico:'ACB01'},{cavo:'51',descrizione:'finto luci',morsetti:['51','52'],dubbi:[],termico:'ACB12'},{cavo:'53',descrizione:'finto bus',morsetti:['53','54'],dubbi:[]}];
PHT.piante[0].livelli=[L_('11',[1700,800],[1700,1000],[600,1000])];PHT.piante[0].cavi={'11':[[1700,800],[600,1000]]};
PHT.piante[1].livelli=[L_('51',[1700,300],[400,400],[500,500],[600,400],[700,500]),L_('53',[1705,300],[402,404],[502,504],[602,404],[702,504])];PHT.piante[1].cavi={'51':[[700,500]],'53':[[702,504]]};
PHT.piante[1].altre=[{c:'b',pts:[[100,100],[200,100]]}];
PHT.catene=[{g:'LR9',ponte:'DK8',pag:11,cavi:['51','53'],punti:[[400,400],[500,500],[600,400],[700,500]],num:['1','2',null,'4']}];
const FPH={tipo:'cantiere-penthouse',versione:1,progetto:'PROVA',T:'PENTHOUSE',t:PHT};
const r2=await p.evaluate(async j=>{const f=new File([JSON.stringify(j)],'penthouse.json',{type:'application/json'});return await CAVI.importa(f,()=>{});},FPH);
ok(r2&&r2.penthouse===3&&r2.tipi===1,'importa penthouse',JSON.stringify(r2));
const st=await p.evaluate(async()=>{const I=await CAVI.indice(true);const t=await CAVI.tipo('PENTHOUSE');return {idx:Object.keys(I.tipi),pc:I.tipi.PENTHOUSE.piante.map(x=>x.cavi),s01:!!FSTORE['dis/lib/t/S01'],cav:t.cavi.map(c=>c.cavo),leg:t.termici.leg[0][0],cat:(t.catene||[]).length};});
ok(st.idx.includes('S01')&&st.idx.includes('PENTHOUSE'),'indice tiene gli altri tipi',JSON.stringify(st));
ok(st.s01,'tipo S01 non toccato');ok(JSON.stringify(st.pc)==='[1,2,0]','conteggio cavi per tavola',JSON.stringify(st.pc));
ok(st.cav.join()==='11,51,53'&&st.leg==='ACB01'&&st.cat===1,'tipo penthouse nuovo',JSON.stringify(st));
/* 2 · il visore apre la tavola del soffitto e accende il 51 */
await p.evaluate(async()=>{await CAVI.apri({tipo:'PENTHOUSE',pi:1});});await p.waitForTimeout(800);
const vs=await p.evaluate(()=>({cir:[...document.querySelectorAll('#v8cv .cir [data-c]')].map(b=>b.dataset.c)}));
ok(vs.cir.includes('51')&&vs.cir.includes('53'),'fila dei cavi del soffitto',JSON.stringify(vs));
await p.evaluate(()=>CAVI.evidenzia&&CAVI.evidenzia('51'));await p.waitForTimeout(500);
if(SH)await p.screenshot({path:SH+'s23-penthouse.png'});
/* 3 · errori chiari */
const e1=await p.evaluate(async()=>{try{await CAVI.importa(new File(['{"tipo":"cantiere-penthouse","t":{}}'],'x.json'),()=>{});return 'nessuno';}catch(e){return e.message;}});
ok(/senza tavole/.test(e1),'file penthouse vuoto',e1);
const r3=await p.evaluate(async j=>{const f=new File([JSON.stringify(j)],'lib.json',{type:'application/json'});return await CAVI.importa(f,()=>{});},LIB);ok(r3&&r3.tipi===2,'il libretto si importa ancora',JSON.stringify(r3));
/* 4 · file vero (solo in locale, mai su GitHub) */
if(PH){const big=fs.readFileSync(PH,'utf8');const j=JSON.parse(big);
 const L2=JSON.parse(JSON.stringify(LIB));L2.tipi.PENTHOUSE.piante=j.t.piante.map(x=>Object.assign({},x,{livelli:[]}));j.t.piante.forEach(x=>L2.img['img:'+x.pagina]=PNG);
 await p.evaluate(async j=>{await CAVI.importa(new File([JSON.stringify(j)],'lib2.json'),()=>{});},L2);
 const rv=await p.evaluate(async t=>{return await CAVI.importa(new File([t],'penthouse-vero.json'),()=>{});},big);ok(rv&&rv.penthouse>50,'file vero importato',JSON.stringify(rv));
 const pi=j.t.piante.findIndex(x=>x.pagina===198);await p.evaluate(async pi=>{await CAVI.apri({tipo:'PENTHOUSE',pi});},pi);await p.waitForTimeout(1500);
 const cv=await p.evaluate(()=>[...document.querySelectorAll('#v8cv .cir [data-c]')].map(b=>b.dataset.c));ok(cv.includes('51')&&cv.includes('59'),'vero: cavi del soffitto DK8',cv.join(','));console.log('vero soffitto DK8:',cv.length,'cavi');
 await p.evaluate(()=>CAVI.evidenzia&&CAVI.evidenzia('59'));await p.waitForTimeout(700);
 const ev=await p.evaluate(()=>document.body.innerText);ok(/59 · Spotlight bedroom bus DALI/.test(ev||''),'vero: scheda del 59',(ev||'').slice(0,200));
 if(SH)await p.screenshot({path:SH+'s23-vero.png'});}
console.log(errs.length?'ERRORI '+errs.join(' | '):'nessun errore pagina');console.log(KO||errs.length?'KO '+KO:'TUTTO OK');await b.close();})();
