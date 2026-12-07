/* t47 · v0.18.0: libretto dei disegni (importa, visore, rami, correggi, controllato), scheda cavo in chat, Capitano, cabine al centro/estrema poppa, reset A/B, nave nuova. Solo dati finti. */
const {chromium}=require('playwright');const fs=require('fs');
const PROG=process.env.PROG||'/home/claude/an/piatt/progetto-C6322.json',APP=process.env.APP||process.cwd()+'/c.html',SH=process.env.SHOT||'';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:820},hasTouch:true});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
await p.goto('file://'+APP);await p.waitForTimeout(500);
await p.click('text=Sono il capo');const ins=await p.$$('#start input');await ins[0].fill('PROVA');await ins[1].fill('Hafid Test');await ins[2].fill('1234');await p.click('#start >> text=Crea');await p.waitForTimeout(600);
await p.evaluate(t=>importa(leggiPacchetto(t,'x.json')),fs.readFileSync(PROG,'utf8'));await p.waitForTimeout(800);
let KO=0;const ko=(...a)=>{KO++;console.log('KO',...a);};const ok=(c,...a)=>{if(!c)ko(...a);};
/* server finto in memoria per i file (dis/...) */
await p.evaluate(()=>{CFG.url='https://server.finto';window.FSTORE={};const vecchio=fb;fb=async(u,o)=>{const m=String(u).match(/_file\/[^/]+\/(.+)\.json/);if(!m)return vecchio(u,o);const k=decodeURIComponent(m[1]);
 if(o&&o.method==='PUT'){const v=JSON.parse(o.body);if(v===null){for(const x of Object.keys(FSTORE))if(x===k||x.startsWith(k+'/'))delete FSTORE[x];}else FSTORE[k]=v;return {ok:true,status:200,json:async()=>({})};}
 if(FSTORE[k]!==undefined)return {ok:true,status:200,json:async()=>JSON.parse(JSON.stringify(FSTORE[k]))};
 const sub=Object.keys(FSTORE).filter(x=>x.startsWith(k+'/'));if(sub.length){const o2={};for(const x of sub){const pz=x.slice(k.length+1).split('/');let c=o2;pz.slice(0,-1).forEach(q=>c=c[q]=c[q]||{});c[pz[pz.length-1]]=FSTORE[x];}return {ok:true,status:200,json:async()=>o2};}
 return {ok:true,status:200,json:async()=>null};};});
/* libretto finto: S01 con il cavo 57 a rami + un tipo non usato */
const PNG='iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
const L_=(c,...pts)=>({tipo:'linea',cavo:c,colore:'g',pts}),P_=(c,r,x,y)=>({tipo:'punto',cavo:c,ruolo:r,xy:[x,y]});
const LIB={tipo:'cantiere-libretto',fonte:'finto',aspetto:{},tipi:{S01:{cavi:[{cavo:'57',morsetti:['57','58'],descrizione:'Pulsanti luci finti'}],segnali:{P1:'Altoparlante finto'},piante:[{pagina:1,parte:'pavimento',img:{x:0,y:0,w:1000,h:600},livelli:[
 L_('57',[900,370],[820,370],[820,520],[520,520],[520,120]),L_('57',[519,121],[480,121],[480,110],[250,110],[250,120]),L_('57',[520,300],[700,300],[700,290]),P_('57','partenza',900,370),P_('57','arrivo',520,120),P_('57','arrivo',250,120),P_('57','arrivo',700,290),
 L_('P1',[880,300],[600,300]),P_('P1','partenza',880,300),P_('P1','arrivo',600,300)]},{pagina:2,parte:'soffitto',img:{x:0,y:0,w:1000,h:600},livelli:[L_('17',[860,352],[430,300])]}]},
 X99:{cavi:[],piante:[{pagina:3,parte:'pavimento',img:{x:0,y:0,w:10,h:10},livelli:[]}]}},img:{'img:1':{m:'image/png',b:PNG},'img:2':{m:'image/png',b:PNG},'img:3':{m:'image/png',b:PNG}},correzioni:{conf:{'S01|17|2':'ok'}}};
const imp=await p.evaluate(async j=>{const f=new File([JSON.stringify(j)],'lib.json',{type:'application/json'});const passi=[];const r=await CAVI.importa(f,(n,t,c)=>passi.push(c));return {r,passi:passi.length,chiavi:Object.keys(FSTORE).sort()};},LIB);
console.log('importa:',JSON.stringify(imp.r),'passi',imp.passi,imp.chiavi.join(' '));ok(imp.r.tipi===1&&imp.r.tolti===1&&imp.r.disegni===2,'importa solo i tipi del progetto');ok(imp.chiavi.includes('dis/lib/_i')&&imp.chiavi.includes('dis/lib/t/S01')&&imp.chiavi.includes('dis/lib/img/1'),'salvato in dis/lib');
const CS=await p.evaluate(()=>String(DNA().elenco.find(r=>r[3]==='S01'&&String(r[5]||'').startsWith('S01-'))[0]));console.log('cabina S01 di prova:',CS);
ok(await p.evaluate(c=>CAVI.tipoDi(c)==='S01'&&CAVI.tipoDi('7031')===null,CS),'cabina → tipo (S02 senza disegno = niente)');
/* il Capitano apre il cavo 57 della 7031 */
const t1=await p.evaluate(c=>{CH=[];disegnaTutto();return String(ANIMA.trova('cavi.mostra','fai').a.fai({unita:[c],cavo:'57'},''));},CS);console.log('Capitano:',t1);
await p.waitForTimeout(1500);await p.waitForTimeout(500);let s=await p.evaluate(()=>({on:(document.getElementById('v8cv')||{}).className,card:(CH.find(m=>m.card&&m.card.tipo==='cv')||{}).card,cir:[...document.querySelectorAll('#v8cv .cir button')].map(x=>x.dataset.c).join(',')}));
console.log('visore:',JSON.stringify(s));ok(/on/.test(s.on),'visore aperto');ok(s.card&&s.card.cavo==='57'&&s.card.T==='S01'&&s.card.narr===3,'scheda cavo in chat');
await p.evaluate(()=>{CAVI.V.VEL=3;});await p.waitForTimeout(5500);
s=await p.evaluate(()=>({arr:CAVI.V.ARR.length,acc:document.querySelectorAll('#v8cv .ev .arr[opacity="1"]').length,tit:document.querySelector('#v8cv .tit').textContent,sc:document.querySelector('#v8cv .sc').textContent}));
console.log('giro:',JSON.stringify(s));ok(s.arr===3&&s.acc===3,'tre arrivi accesi');ok(/Pulsanti luci finti/.test(s.tit)&&/57-58/.test(s.tit),'titolo con descrizione e morsetti');
if(SH)await p.screenshot({path:SH+'-cavo.png'});
const ar=await p.evaluate(()=>String(ANIMA.trova('cavi.arrivo','fai').a.fai({numero:'2'},'')));ok(/Arrivo 2 di 3/.test(ar),'arrivo 2',ar);
/* controllato ✓ */
await p.click('#v8cv .sc [data-k="ok"]');await p.waitForTimeout(300);ok(await p.evaluate(()=>!!FSTORE['dis/lib/conf/S01|57|1']),'✓ controllato salvato');
/* correggi: aggiungo un ramo e salvo */
await p.evaluate(()=>CAVI.trApri());await p.waitForTimeout(300);
const co=await p.evaluate(()=>{const T=CAVI.V.TR;T.sel={p:0,i:1};T.pz.push([T.pz[0][1].slice(),[820,200],[880,200]]);T.arr.push([880,200,'presa finta']);return [T.pz.length,T.arr.length];});
await p.click('#v8cv .sc [data-k="trS"]');await p.waitForTimeout(1200);
const sv=await p.evaluate(()=>{const L=FSTORE['dis/lib/t/S01/piante/0/livelli'];return L?{linee:L.filter(x=>x.tipo==='linea'&&x.cavo==='57').length,arr:L.filter(x=>x.tipo==='punto'&&x.ruolo==='arrivo'&&x.cavo==='57').map(x=>x.nome||'')}:null;});
console.log('correzione salvata:',JSON.stringify(sv));ok(sv&&sv.linee>=3&&sv.linee<=4&&sv.arr.includes('presa finta'),'ramo nuovo salvato sul server (v0.26: i pezzi che continuano uno nell\'altro diventano una linea)');
await p.waitForTimeout(3500);if(SH)await p.screenshot({path:SH+'-ramo.png'});
await p.evaluate(()=>CAVI.chiudi());
/* cavo non tracciato / cabina senza disegno */
const nt=await p.evaluate(async c=>v8Mostra({u:c,cavo:'999'}),CS);const ns=await p.evaluate(async()=>v8Mostra({u:'7031',cavo:'57'}));ok(/non c'è il disegno nel libretto/.test(ns),'cabina S02 senza disegno',ns);ok(/Nel S01 non c'è il cavo 999/.test(nt),'cavo che non c\'è',nt);
await p.evaluate(()=>CAVI.chiudi());
/* ---- cabine: penthouse al centro, estrema poppa ---- */
await p.evaluate(()=>{v8Cabina({n:'PH-DK8',l1:'8',l2:'1',tipo:'PENTHOUSE',lato:'C',pos:'poppa'});v8Cabina({n:'PH-DK7',l1:'7',l2:'1',tipo:'PENTHOUSE',lato:'C',pos:'poppa'});});await p.waitForTimeout(500);
s=await p.evaluate(()=>({u:U('PH-DK8'),pos:v8Pos('PH-DK8'),n:DNA().elenco.length}));console.log('penthouse:',JSON.stringify(s));ok(s.u&&s.u[4]==='C'&&s.pos==='poppa','penthouse al centro, estrema poppa');
const cen=await p.evaluate(()=>{const m=assApri({pid:null,lav:'fru',f:{l1:['8']}});const c=assAperta().card;nvPonte(assAperta(),'8',1);nvZona(assAperta(),'1',true);return {cen:document.querySelectorAll('.v8cen .nc.v8w').length,txt:(document.querySelector('.v8cen')||{}).textContent||'',sx:[...document.querySelectorAll('.v6g .col')].map(c=>c.textContent.includes('PH-DK8')).join()};});
console.log('griglia:',JSON.stringify(cen));ok(cen.cen>=1&&/PH-DK8/.test(cen.txt)&&/estrema poppa/.test(cen.txt)&&!/true/.test(cen.sx),'cella larga al centro');
if(SH){await p.evaluate(()=>assFs(assAperta(),true));await p.waitForTimeout(300);await p.screenshot({path:SH+'-centro.png'});await p.evaluate(()=>assFs(assAperta(),false));}
const ca=await p.evaluate(()=>String(ANIMA.trova('cabine.cambia','fai').a.fai({unita:['PH-DK8','8100']},'')));ok(/Cambiata: 8100/.test(ca)&&await p.evaluate(()=>!!U('8100')&&v8Pos('8100')==='poppa'&&U('8100')[4]==='C'),'Capitano cambia il numero',ca);
await p.evaluate(()=>{apriSheet('cabine');});await p.waitForTimeout(200);ok(await p.evaluate(()=>/Cabine/.test(document.body.textContent)),'pagina cabine');await p.evaluate(()=>apriSheet(null));
/* ---- nave nuova ---- */
await p.evaluate(()=>apriSheet('nave'));await p.waitForTimeout(200);const nv=await p.evaluate(()=>document.getElementById('shC').textContent);ok(/Progetto/.test(nv)&&/Libretto/.test(nv)&&/Reset/.test(nv),'nave nuova');await p.evaluate(()=>apriSheet(null));
const mn=await p.evaluate(()=>SH.menu()[1]);ok(/Nave nuova/.test(mn)&&/Cabine/.test(mn)&&/Reset/.test(mn),'menu del capo');
/* ---- reset ---- */
await p.evaluate(()=>{DB.pers.op9={nome:'Prova Finta',ruolo:'op',mansioni:['fru']};DB.pers.op8={nome:'Tieni Finto',ruolo:'op',mansioni:['fru']};DB.st=DB.st||{};DB.ass=DB.ass||{};(DB.st[ku('7031')]={}).fru={s:'fatta',chi:'op8',t:1};(DB.ass[ku('7033')]={}).fru='op8';DB.rap=DB.rap||{};DB.rap.op8={r1:{chi:'op8'}};});
const rs=await p.evaluate(async()=>{let U2=null,F=null;const o=fai,os=scarica;fai=(t,u,x)=>{U2=u;return o(t,u,x);};scarica=(n,c)=>{F=n;};const n=await v8Reset('A',['op8']);fai=o;scarica=os;return {n,U:U2,F,CH:CH.length};});
const k=Object.keys(rs.U);console.log('reset A:',rs.n,'voci · file',rs.F);ok(rs.F&&/backup-/.test(rs.F),'backup scaricato');ok(k.includes(`st/${'7031'}/fru`)||k.some(x=>x.startsWith('st/')),'cancella gli stati');ok(k.includes('pers/op9')&&!k.includes('pers/op8')&&!k.some(x=>x==='pers/'+'X'),'toglie solo chi non tieni');ok(!k.includes('dna')&&k.includes('cfg/reset'),'A tiene il progetto');
const rb=await p.evaluate(async()=>{let U2=null;const o=fai,os=scarica;fai=(t,u,x)=>{U2=u;return o(t,u,x);};scarica=()=>{};await v8Reset('B',[]);fai=o;scarica=os;return {dna:'dna' in U2&&U2.dna===null,lib:Object.keys(FSTORE).filter(x=>x.startsWith('dis/lib')).length};});
ok(rb.dna&&rb.lib===0,'B toglie progetto e libretto',JSON.stringify(rb));
await p.evaluate(()=>apriSheet('reset'));await p.waitForTimeout(200);const rh=await p.evaluate(()=>document.getElementById('shC').textContent);ok(/scrivi/i.test(rh)&&/Ripristina/.test(rh),'pagina reset con conferma scritta e ripristino');
const senza=await p.evaluate(()=>ANIMA.senza());ok(!senza.length,'funzioni senza blocco',senza.join(','));
console.log(errs.length?'ERRORI '+errs.join(' | '):'nessun errore pagina');if(errs.length)KO++;
console.log(KO?'KO '+KO:'TUTTO OK');await b.close();process.exit(KO?1:0);})();
