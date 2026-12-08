/* t55 · v0.25.x: penthouse solo pagine intere; conteggio dei disegni nel menu (le pagine divise in 3 non si vedono, il Capitano non le usa, sul server restano). Solo dati finti. */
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
const L_=(c,...pts)=>({tipo:'linea',cavo:c,colore:'g',pts});
const C_=(n,d)=>({cavo:n,descrizione:d,morsetti:[n],dubbi:[],fuoriKeyCard:false});
const PZ=(pag,parte,tit,liv)=>({pagina:pag,parte,titolo:tit,img:{x:0,y:0,w:1000,h:600},livelli:liv||[]});
const LIB={tipo:'cantiere-libretto',fonte:'finto',aspetto:{},tipi:{
 S01:{cavi:[C_('3','Key card finto')],piante:[PZ(1,'pavimento 1','',[L_('3',[10,10],[90,90])]),PZ(2,'soffitto 1','',[L_('3',[10,10],[50,90])])]},
 PENTHOUSE:{cavi:[C_('55','bus finto'),C_('57','bus finto 2'),C_('31','luce finta')],piante:[
  PZ(192,'DK8 pavimento 1','CABIN PENTHOUSE DK8 FLOOR - 1',[L_('55',[100,100],[300,100])]),
  PZ(195,'DK8 pavimento','CABIN PENTHOUSE DK8 FLOOR',[L_('31',[100,200],[400,200])]),
  PZ(196,'DK8 soffitto 1','CABIN PENTHOUSE DK8 CEILING - 1',[L_('57',[10,10],[20,20])]),
  PZ(198,'DK8 soffitto 3','CABIN PENTHOUSE DK8 CEILING - 3',[L_('57',[100,300],[500,300])]),
  PZ(199,'DK8 luci','CABIN PENTHOUSE DK8 LIGHTS'),
  PZ(201,'DK7 pavimento 2','CABIN PENTHOUSE DK7 FLOOR - 2'),
  PZ(203,'DK7 pavimento','CABIN PENTHOUSE DK7 - FLOOR'),
  PZ(205,'DK7 soffitto 2','CABIN PENTHOUSE DK 7 CEILING - 2',[L_('31',[1,1],[2,2])]),
  PZ(207,'DK7 luci','CABIN PENTHOUSE DK7 LIGHTS')]}},
 img:Object.fromEntries([1,2,192,195,196,198,199,201,203,205,207].map(n=>['img:'+n,{m:'image/png',b:PNG}])),binari:{}};
await p.evaluate(async j=>{const f=new File([JSON.stringify(j)],'lib.json',{type:'application/json'});await CAVI.importa(f,()=>{});},LIB);
const chips=()=>p.evaluate(()=>[...document.querySelectorAll('#v8cv .livs .ch:not(.fl27)')].map(b=>b.textContent+(b.classList.contains('on')?'*':'')));
await p.evaluate(()=>CAVI.apri({tipo:'PENTHOUSE'}));await p.waitForTimeout(300);
let c=await chips();console.log('tavole',c.join(' | '));
ok(c.length===5,'5 tavole intere visibili',c.length);
ok(!c.some(x=>/PAVIMENTO [123]|SOFFITTO [12]|DK7 SOFFITTO/.test(x)),'nessun pezzo visibile',c);
ok(c.some(x=>/DK8 SOFFITTO 3/.test(x)),'DK8 soffitto 3 (intero) resta');
ok(/DK8 PAVIMENTO\*/.test(c.join('|')),'si apre sulla prima pagina intera, non sul pavimento 1',c);
await p.evaluate(()=>CAVI.chiudi());
await p.evaluate(()=>CAVI.apri({tipo:'PENTHOUSE',cavo:'57'}));await p.waitForTimeout(300);
ok((await p.evaluate(()=>CAVI.pianta().parte))==='DK8 soffitto 3','cavo 57 → soffitto intero');await p.evaluate(()=>CAVI.chiudi());
await p.evaluate(()=>CAVI.apri({tipo:'PENTHOUSE',parte:'soffitto'}));await p.waitForTimeout(300);
ok((await p.evaluate(()=>CAVI.pianta().parte))==='DK8 soffitto 3','«soffitto» → soffitto intero');await p.evaluate(()=>CAVI.chiudi());
await p.evaluate(()=>CAVI.apri({tipo:'PENTHOUSE',pi:0}));await p.waitForTimeout(300);
ok(!/pavimento 1/.test(await p.evaluate(()=>CAVI.pianta().parte)),'una pagina tolta non si apre neanche chiedendola');await p.evaluate(()=>CAVI.chiudi());
const t=await p.evaluate(()=>CAVI.tipo('PENTHOUSE'));
ok(!t.piante[0].livelli.length&&t.piante[0]._liv.length===1,'il 55 sul pavimento 1 non conta più come tracciato (ma resta in memoria)');
const srv=await p.evaluate(()=>{const k=Object.keys(FSTORE).find(x=>/dis\/lib\/t\/PENTHOUSE$/.test(x));return k&&FSTORE[k].piante[0].livelli.length;});
ok(srv===1,'sul server la pagina tolta è intatta',srv);
const st=await p.evaluate(()=>{CAVI.V.T='PENTHOUSE';CAVI.V.on=1;const r=ANIMA.blocco('sapere').stato();CAVI.V.on=0;return r;});
ok(/solo le pagine intere/.test(st),'il Capitano sa di usare solo le pagine intere',st.slice(0,120));
await p.evaluate(()=>CAVI.apri({tipo:'S01'}));await p.waitForTimeout(300);c=await chips();
ok(c.length===2,'S01 non cambia: 2 tavole',c);await p.evaluate(()=>CAVI.chiudi());

await p.evaluate(()=>CAVI.indice(true));
const menu=await p.evaluate(()=>{const r=SH.menu();return Array.isArray(r)?r[1]:String(r);});
const md=(menu.match(/Disegni e cavi<\/b>[\s\S]{0,200}/)||[''])[0].replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');console.log('menu:',md.slice(0,90));
ok(/2 tipi · 7 tavole/.test(menu),'il menu conta il libretto (2 tipi · 7 tavole), non «0 disegni»',md);
await p.evaluate(()=>apriSheet('disegni'));await p.waitForTimeout(300);
const el=await p.evaluate(()=>{const d=document.querySelector('#shC .v25el');if(!d)return '';d.open=true;return d.textContent;});console.log('elenco:',el);
ok(/PENTHOUSE\s*5 tavole/.test(el)&&/S01\s*2 tavole/.test(el),'elenco per tipo',el);
if(SH)await p.screenshot({path:'s25b.png'});
await p.evaluate(()=>apriSheet());

await p.evaluate(()=>{CAVI.chiudi();});
const rd=await p.evaluate(()=>anS('mostra_disegno',{cosa:'il disegno della penthouse'},'apri il disegno della penthouse'));console.log('Live:',rd);
ok(/^Fatto: apro il disegno della PENTHOUSE/.test(rd),'Live: risposta sicura, niente «se c\'è…altrimenti»',rd);
await p.waitForTimeout(800);
ok(await p.evaluate(()=>CAVI.V.on&&CAVI.V.T==='PENTHOUSE'),'il disegno della penthouse è aperto al primo colpo');await p.evaluate(()=>CAVI.chiudi());
const rs=await p.evaluate(()=>anS('mostra_disegno',{cosa:'S01'},''));ok(/del tipo S01/.test(rs),'tipo S01',rs);await p.waitForTimeout(500);await p.evaluate(()=>CAVI.chiudi());
const rip=await p.evaluate(()=>{CH.length=0;const a=v25Ripresa();push({k:'me',testo:'apri il disegno'});push({k:'cap',testo:'Fatto'});const b=v25Ripresa();CH.forEach(m=>m.t-=10*60000);const c=v25Ripresa();return [a,b,c];});
ok(JSON.stringify(rip)==='[false,true,false]','saluto solo se la chiamata è nuova (non entro 5 minuti)',rip);

await p.evaluate(()=>CAVI.apri({tipo:'S01'}));await p.waitForTimeout(300);
await p.evaluate(()=>document.querySelector('#v8cv [data-8="tipo"]').click());await p.waitForTimeout(200);
const btT=await p.$('#v8cv [data-t="PENTHOUSE"]');if(btT){await p.evaluate(()=>document.querySelector('#v8cv [data-t="PENTHOUSE"]').click());await p.waitForTimeout(500);}
ok(btT&&!/pavimento 1/.test(await p.evaluate(()=>CAVI.pianta().parte)),'scegliendo PENTHOUSE dal menu non si apre il pavimento 1',btT?await p.evaluate(()=>CAVI.pianta().parte):'nessun bottone');
await p.evaluate(()=>CAVI.chiudi());
if(SH){await p.evaluate(()=>CAVI.apri({tipo:'PENTHOUSE'}));await p.waitForTimeout(300);await p.screenshot({path:SH});}
ok(!errs.length,'nessun errore',errs);
console.log(KO?'KO '+KO:'OK t55');await b.close();})();
