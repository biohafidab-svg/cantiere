/* t49 · v0.19.0: importa (un solo ascolto, ripresa, binari, barra), stili del cavo e spessore con lo zoom, curve senza pallini, segui le linee, cavo per nome, cerca guasti (punti frutti SN/DX, 127/230, consigli, risolto, ricalcolo), file «cerca guasti». Solo dati finti. */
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
  L_('35',[950,270],[805,270],[805,154]),P_('35','partenza',950,270),P_('35','arrivo',805,154)]}]},
 X99:{cavi:[],piante:[{pagina:3,parte:'pavimento',img:{x:0,y:0,w:10,h:10},livelli:[]}]}},
 img:{'img:1':{m:'image/png',b:PNG},'img:3':{m:'image/png',b:PNG}},
 binari:{'1':{c:['#ff0000','#0000ff'],s:[[100,500,400,500,0],[400,500,400,203,0],[400,200,400,100,0],[400,300,700,300,1]]},'3':{c:[],s:[]}}};
/* 1 · importa: si rompe a metà, poi riparte da dove si era fermato; un solo ascolto sul tasto */
const imp1=await p.evaluate(async j=>{ROTTO=1;const f=new File([JSON.stringify(j)],'lib.json',{type:'application/json',lastModified:1});try{await CAVI.importa(f,()=>{});return 'nessun errore';}catch(e){return String(e.message);}},LIB);
ok(/503/.test(imp1),'importa: errore del server',imp1);
const imp2=await p.evaluate(async j=>{const f=new File([JSON.stringify(j)],'lib.json',{type:'application/json',lastModified:1});const r=await CAVI.importa(f,()=>{});return {r,k:Object.keys(FSTORE).sort()};},LIB);
console.log('ripresa:',JSON.stringify(imp2.r));ok(imp2.r.ripresi>=1&&imp2.r.linee===1&&imp2.k.includes('dis/lib/bin/1'),'riparte e salva le linee',imp2);
const clic=await p.evaluate(async()=>{for(let i=0;i<4;i++){apriSheet(null);apriSheet('disegni');disegnaSheet();}window.NC=0;const f=$('#fIn');f.click=()=>{NC++;};const b=[...$('#shC').querySelectorAll('[data-v8="importa"]')][0];b.click();return {nc:NC,acc:f.accept};});
ok(clic.nc===1&&clic.acc==='','un tocco = una scelta file, qualsiasi file',clic);
const bar=await p.evaluate(async j=>{const f=new File([JSON.stringify(j)],'lib2.json',{type:'application/json'});apriSheet(null);const pr=v8Importa(f);await new Promise(r=>setTimeout(r,5));const vis=!!$('#v8imp')&&/on|fine/.test($('#v8imp').className);await pr;return {vis,fin:$('#v8imp').textContent};},LIB);
ok(bar.vis&&/caricato/.test(bar.fin),'barra fissa del caricamento',bar);
/* 2 · cavo per nome e dati del cavo aperto */
const CS=await p.evaluate(()=>String(DNA().elenco.find(r=>r[3]==='S01'&&String(r[5]||'').startsWith('S01-'))[0]));
const n1=await p.evaluate(c=>{CH=[];disegnaTutto();return String(ANIMA.trova('cavi.mostra','fai').a.fai({unita:[c],cavo:'specchio'},''));},CS);await p.waitForTimeout(2500);
const st=await p.evaluate(()=>({C:CAVI.V.C,s:ANIMA.blocco('cavi').stato()}));console.log('specchio:',st.C,'|',st.s.slice(0,140));ok(st.C==='39'&&/pulsanti luci specchio/.test(st.s)&&/morsetti 39-40/.test(st.s),'«specchio» = cavo 39, con descrizione',st);
const n2=await p.evaluate(async c=>v8Mostra({u:c,cavo:'prese'}),CS);ok(/Quale\?/.test(n2)&&/25/.test(n2)&&/29/.test(n2),'più cavi: chiede quale',n2);
/* 3 · stili e spessore con lo zoom */
const sti=await p.evaluate(async()=>{const el=$('#v8cv');el.querySelector('[data-8="stile"]').click();const n=el.querySelectorAll('.dd8 [data-st8]').length;el.querySelector('[data-st8="form"]').click();await new Promise(r=>setTimeout(r,3500));
 const ly=[...el.querySelectorAll('.ev .ly')];const w0=parseFloat(ly[ly.length-1].style.strokeWidth);const V=CAVI.V;CAVI.setVB([V.VB[0],V.VB[1],V.VB[2]/4,V.VB[3]/4]);const w1=parseFloat(ly[ly.length-1].style.strokeWidth);return {n,da:ly.some(x=>x.dataset.da),w0,w1,st:LS.get('cant-cvst')};});
console.log('stili:',JSON.stringify(sti));ok(sti.n===8&&sti.da&&sti.st==='form','7 stili + si adatta',sti);ok(sti.w1<sti.w0,'più zoom = linea più sottile',sti);
if(SH)await p.screenshot({path:SH+'s19-stile.png'});
/* 4 · correzione: le curve non sono pallini; segui le linee */
const tr=await p.evaluate(async()=>{CAVI.trApri();await new Promise(r=>setTimeout(r,300));const g=$('#v8cv .trc');return {rect:g.querySelectorAll('rect').length,cerchi:g.querySelectorAll('circle').length,seg:!!$('#v8cv [data-k="trG"]')};});
ok(tr.rect>=1&&tr.seg,'curve = quadratini, tasto segui',tr);
const sg=await p.evaluate(async()=>{await CAVI.bin(1);return CAVI.segui(1,[110,495],[402,150],20);});console.log('segui:',JSON.stringify(sg));
ok(sg&&sg.length===3&&Math.abs(sg[1][0]-400)<1&&Math.abs(sg[1][1]-500)<1,'segue le linee e tiene solo l\'angolo',sg);
await p.evaluate(()=>{$('#v8cv [data-k="trX"]').click();});
/* 5 · cerca guasti */
const R1=await p.evaluate(async c=>{const R=await v9Ipotesi({u:c,cavo:'29',sint:'tens'});return {k:R.k,T:R.T,h:R.H.slice(0,4).map(h=>h.liv+'|'+h.f+'|'+h.t+'|'+h.s)};},CS);
console.log('guasto 127/230:',JSON.stringify(R1.h.slice(0,2)));ok(R1.k==='29'&&/FRUTTI/.test(R1.h[0])&&/letto (SN|DX)/.test(R1.h[0])&&/127 V e 230 V/.test(R1.h[0])&&/^alta/.test(R1.h[0]),'127/230 nel punto letto in cima',R1);
const pt=await p.evaluate(async()=>{const A=await v9Analisi('S01');return A.tav[0].punti.map(x=>x.nome+':'+x.cavi.join('-')+':'+x.xy.map(Math.round).join(','));});console.log('punti:',pt.join(' | '));
ok(pt.some(x=>/^letto SN:25-29-37:50\d,50\d/.test(x))&&pt.some(x=>/^letto DX:25-29-37:50\d,10\d/.test(x))&&pt.some(x=>/^specchio:35-39/.test(x)),'punti frutti: letto SN/DX (dalla porta verso il balcone), specchio',pt);
const R2=await p.evaluate(async c=>{const R=await v9Ipotesi({u:c,testo:'il pulsante luci letto non va'});return R.H?R.H.map(h=>h.f+'|'+h.t).join(' / '):JSON.stringify(R);},CS);
ok(/CENTRALINO\|Morsetto accanto: 35/.test(R2)&&/QUADRETTO\|Termico ID01/.test(R2),'37: morsetto accanto 35 e termico',R2);
const cs=await p.evaluate(async c=>{const r=ANIMA.trova('guasti.consiglio','fai').a.fai({testo:'nella S01 il 37 e il 35 li scambiano spesso',tipo:'S01',cavo:'37'},'');await new Promise(r=>setTimeout(r,200));const R=await v9Ipotesi({u:c,cavo:'37',sint:'non'});return {r,h0:R.H[0].f+'|'+R.H[0].t};},CS);
ok(/Ricordato/.test(cs.r)&&/CONSIGLIO DEL CAPO/.test(cs.h0),'consiglio del capo in cima',cs);
const es=await p.evaluate(async c=>{const R=await v9Ipotesi({u:c,cavo:'29',sint:'non'});const h=R.H.find(x=>/Morsetto accanto: 27/.test(x.t));const prima=h.sc;await v9Risolto(R,h);const R2=await v9Ipotesi({u:c,cavo:'29',sint:'non'});const h2=R2.H.find(x=>x.key===h.key);return {prima,dopo:h2.sc,s:h2.s,fs:Object.keys(FSTORE).filter(k=>k.includes('gs/esiti')).length};},CS);
ok(es.dopo>es.prima&&/già risolto così 1 volta/.test(es.s)&&es.fs===1,'impara dai risultati',es);
const cap1=await p.evaluate(async c=>{CH=[];disegnaTutto();const r=ANIMA.trova('guasti.cerca','fai').a.fai({unita:[c],cavo:'specchio',sintomo:'non va'},'');await new Promise(r=>setTimeout(r,600));const m=CH.find(x=>x.card&&x.card.tipo==='gs');return {r,card:!!m,k:m&&m.card.R.k,btn:document.querySelectorAll('#flow [data-a="gsD"],.v9card [data-a="gsD"]').length,stato:ANIMA.blocco('guasti').stato()};},CS);
ok(cap1.card&&cap1.k==='39'&&cap1.btn>0&&/Ultimo guasto|GUASTO APERTO/.test(cap1.stato),'Capitano: scheda guasto in chat',cap1);
if(SH){await p.evaluate(()=>CAVI.chiudi());await p.waitForTimeout(300);await p.screenshot({path:SH+'s19-guasto.png'});}
/* il punto sul disegno */
const pd=await p.evaluate(async()=>{const b=[...document.querySelectorAll('[data-a="gsD"]')][0];b.click();await new Promise(r=>setTimeout(r,1500));return {on:CAVI.V.on,ly:document.querySelectorAll('#v8cv .ev .ly').length};});ok(pd.on&&pd.ly>0,'◎ disegno: apre il punto',pd);
if(SH)await p.screenshot({path:SH+'s19-punto.png'});
/* ricalcolo dopo una correzione del tracciato */
const rc=await p.evaluate(async()=>{const t=await CAVI.tipo('S01'),pp=t.piante[0];pp.livelli=pp.livelli.map(x=>x.tipo==='punto'&&x.cavo==='35'?Object.assign({},x,{xy:[300,450]}):x);const A=await v9Analisi('S01');return A.tav[0].punti.map(x=>x.cavi.join('-'));});
ok(!rc.includes('35-39'),'cambia il tracciato = cambiano i punti',rc);
/* pagina Cerca guasti */
await p.evaluate(()=>{CAVI.chiudi();apriSheet('guasti');});await p.waitForTimeout(600);
const pg=await p.evaluate(async c=>{$('#v9u').value=c;$('#v9u').dispatchEvent(new Event('change',{bubbles:true}));await new Promise(r=>setTimeout(r,300));$('#v9q').value='il fan coil non va';$('[data-9="cerca"]').click();await new Promise(r=>setTimeout(r,300));const t1=$('#shC').textContent;
 $('#v9q').value='presa 127 scatta il termico';$('#v9k').value='';$('[data-9="cerca"]').click();await new Promise(r=>setTimeout(r,300));const ch=!!$('[data-9k="25"]');if(ch)$('[data-9k="25"]').click();await new Promise(r=>setTimeout(r,300));return {t1,ch,t2:$('#shC').textContent};},CS);
ok(/Non trovo|non trovo|Quale cavo|Ci sono/.test(pg.t1),'pagina: cavo che non c\'è',pg.t1.slice(0,300));ok(pg.ch&&/Corto/.test(pg.t2)&&/Termico ID02/.test(pg.t2)&&/Punti frutti/.test(pg.t2)&&/Consigli del capo/.test(pg.t2),'pagina: termico e punti',pg.t2.slice(0,300));
if(SH)await p.screenshot({path:SH+'s19-pagina.png'});
/* 6 · file da mandare */
const fi=await p.evaluate(async()=>{const f=await v9File(['S01'],'Marco Prova','chiedi');const t=await f.text();return {n:f.name,len:t.length,t};});
console.log('file:',fi.n,(fi.len/1e3).toFixed(0)+' kB');ok(!/AIza[0-9A-Za-z_-]{30}|gsk_[0-9A-Za-z]{20}|"pin"/.test(fi.t)&&/Marco Prova/.test(fi.t),'file senza chiavi né PIN',fi.n);
fs.writeFileSync('/tmp/gs-prova.html',fi.t);
const p2=await b.newPage({viewport:{width:390,height:820}});const e2=[];p2.on('pageerror',e=>e2.push(e.message));await p2.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
await p2.goto('file:///tmp/gs-prova.html');await p2.waitForTimeout(400);
await p2.fill('#q','lo specchio non va');await p2.click('[data-g="cerca"]');await p2.waitForTimeout(300);const t3=await p2.textContent('body');
ok(/39/.test(t3)&&/specchio/.test(t3)&&/letto SN/.test(t3)&&/Chiedi al Capitano|⚙/.test(t3),'file: funziona da solo',t3.slice(0,200));
await p2.click('[data-d]');await p2.waitForTimeout(300);ok(await p2.evaluate(()=>document.querySelector('#vw').classList.contains('on')&&document.querySelectorAll('#sv polyline').length>0),'file: disegno');
if(SH)await p2.screenshot({path:SH+'s19-file.png'});ok(!e2.length,'errori nel file',e2);
/* menu e anima */
const mn=await p.evaluate(()=>{apriSheet('menu');return $('#shC').innerHTML.includes('data-go="guasti"');});ok(mn,'menu: Cerca guasti');
const sz=await p.evaluate(()=>ANIMA.senza());ok(!sz.length,'ANIMA.senza',sz);
ok(!errs.length,'errori pagina',errs);if(!errs.length)console.log('nessun errore pagina');
console.log(KO?'KO '+KO:'TUTTO OK');await b.close();process.exit(KO?1:0);})();
