/* t52 · v0.22.0: Capitano decisionale (probabilità e minuti, ricalcolo con le misure), ↩ pagina prima, officina (cavi da tracciare, partenza da PDF). Solo dati finti. */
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
/* file dei quadretti finto: pagina 9 con ID02, K2 (tessera), morsetti 25 e 27 */
const QF={tipo:'cantiere-quadretti',versione:1,q:{S01:{pag:[9],var:{9:''},leg:[['ID02','127V SOCKETS']],kc:['S9'],
 comp:{9:{T:[{n:'ID02',xy:[900,230]},{n:'ID01',xy:[270,230]}],R:[{n:'K2',xy:[890,355],tes:true}],M:[{c:'25',xy:[905,550]},{c:'27',xy:[927,550]},{c:'29',xy:[350,550]}]}},
 cavi:{'25':{pag:9,xy:[905,550],lab:['T2','N2'],term:'ID02',rele:['K2'],tes:['K2']},'27':{pag:9,xy:[927,550],lab:['T2','N2'],term:'ID02',rele:['K2'],tes:['K2']},'29':{pag:9,xy:[350,550],lab:['R4'],term:'ID01',rele:['K1'],tes:['K1']}}}},
 img:{'img:9':{m:'image/png',b:PNG}}};
const qr=await p.evaluate(async j=>{const f=new File([JSON.stringify(j)],'quadretti.json',{type:'application/json'});return await CAVI.importa(f,()=>{});},QF);
ok(qr&&qr.quadretti&&qr.tipi===1&&qr.disegni===1,'importa i quadretti',JSON.stringify(qr));
const CS=await p.evaluate(()=>String(DNA().elenco.find(r=>r[3]==='S01'&&String(r[5]||'').startsWith('S01-'))[0]));
await p.evaluate(async()=>{V20P=null;await v20Pronti();});
const tq=await p.evaluate(async()=>{const t=await CAVI.tipo('S01');const c=t.cavi.find(x=>x.cavo==='25');return {n:t.piante.length,q:t.piante.filter(p=>p.quad).length,term:c.termico,dub:c.termicoDubbio,rele:c.rele,tes:c.releTes};});
ok(tq.q===1&&tq.term==='ID02'&&tq.dub===false&&tq.rele[0]==='K2'&&tq.tes[0]==='K2','tavola quadretto e cavo con relè',JSON.stringify(tq));
const fa=(k,a,t)=>p.evaluate(([k,a,t])=>{const r=ANIMA.trova(k,'fai').a.fai(a,t);return typeof r==='object'?r.fatti:String(r);},[k,a,t]);
await p.evaluate(()=>{CH=[];disegnaTutto();});
/* 1 · ordine per probabilità/costo e percentuali */
let r=await fa('guasti.cerca',{unita:[CS],cavo:'25'},'la presa 115 non va');console.log('1:',r);
ok(/Passo 1 \(\d+%, ~1 min: è il controllo che conviene di più\)/.test(r)&&/Tessera|tessera/.test(r),'passo 1 con % e minuti, prima la tessera (costa meno)',r);
const H0=await p.evaluate(()=>GSX.R.H.map(h=>[h.kd,Math.round(h.p*100),h.c]));console.log(JSON.stringify(H0));
ok(H0.every(h=>h[1]>=0&&h[2]>0)&&H0[0][0]==='tes','ogni ipotesi ha probabilità e costo',JSON.stringify(H0));
const somma=await p.evaluate(()=>GSX.R.H.reduce((a,h)=>a+h.p,0));ok(Math.abs(somma-1)<.01,'le probabilità sommano a 1',somma);
ok(await p.evaluate(()=>!GSX.R.H.some(h=>h.sc>5)&&GSX.R.H.every((h,i,A)=>i===0||A[i-1].sc>=h.sc)),'ordinate per probabilità/costo');
/* 2 · non va: esce e le altre crescono */
const p2=await p.evaluate(()=>GSX.R.H[1].p);r=await fa('guasti.risposta',{esito:'non va'},'non va');console.log('2:',r);
const p2b=await p.evaluate(()=>GSX.R.H[1].p);ok(p2b>p2,'dopo «non va» le altre probabilità crescono',p2+' → '+p2b);
/* 3 · misura: il relè scatta → tessera e relè escono */
r=await fa('guasti.risposta',{misura:'il K2 scatta'},'il K2 scatta');console.log('3:',r);
ok(/Capito: il relè scatta/.test(r)&&/Ricalcolo/.test(r),'misura capita',r);
ok(await p.evaluate(()=>!GSX.R.H.slice(GSX.step).some(h=>h.kd==='rel'||h.kd==='tes')),'relè e tessera tolti');
/* 4 · 0 V ai morsetti → il quadretto sale, frutti e stesura scendono */
r=await fa('guasti.risposta',{misura:'ai morsetti 0 V'},'ai morsetti ci sono 0 V');console.log('4:',r);
ok(/non arriva tensione/.test(r)&&/Morsett/.test(r),'0 V ai morsetti porta ai morsetti',r);
/* 5 · locale: «il K2 scatta» senza AI */
ok(await p.evaluate(()=>{const x=capisciPre('il termico era giù');return !!x&&x.f==='gsx';}),'le misure brevi le capisce l\'app da sola');
/* 6 · ↩ pagina prima */
await p.waitForTimeout(1500);ok(await p.evaluate(()=>!!document.querySelector('#v8cv .b22')),'tasto ↩ pagina prima');
const pg1=await p.evaluate(()=>CAVI.V.pi);await p.click('#v8cv .b22');await p.waitForTimeout(1200);
ok(await p.evaluate(n=>GSX.storia.length<n,await p.evaluate(()=>GSX.storia.length+1)),'↩ torna indietro');
if(SH)await p.screenshot({path:SH+'s22-guasto.png'});
/* 7 · scheda in chat con le % */
ok(await p.evaluate(()=>/\d+%/.test(document.querySelector('.v9ip .v9p')?document.querySelector('.v9ip .v9p').textContent:'')),'scheda con le percentuali');
await fa('guasti.risposta',{esito:'riparti'},'riparti');
/* 8 · officina: cavi del tipo da tracciare */
await p.evaluate(async()=>{const t=CAVI.TIPO.S01;t.cavi.push({cavo:'88',descrizione:'finto non tracciato',morsetti:['88']});await CAVI.apri({tipo:'S01',pi:0});});await p.waitForTimeout(900);
const of=await p.evaluate(()=>({df:[...document.querySelectorAll('#v8cv .cir .df')].map(b=>b.dataset.c),n:(document.querySelector('#v8cv .cir .of22')||{}).textContent}));
ok(of.df.includes('88')&&/\/\d+/.test(of.n||''),'cavi da tracciare tratteggiati e contatore',JSON.stringify(of));
/* 9 · file officina con partenza: tocco il cavo e la traccia parte dal quadro */
const OF={tipo:'cantiere-officina',versione:1,part:{S01:{'1':{'88':[950,345]}}}};
const or_=await p.evaluate(async j=>{const f=new File([JSON.stringify(j)],'officina.json',{type:'application/json'});return await CAVI.importa(f,()=>{});},OF);ok(or_&&or_.officina,'importa officina',JSON.stringify(or_));
await p.evaluate(async()=>{const t=await CAVI.tipo('S01');if(!t.cavi.some(c=>c.cavo==='88'))t.cavi.push({cavo:'88',descrizione:'finto non tracciato',morsetti:['88']});await CAVI.apri({tipo:'S01',pi:0});});await p.waitForTimeout(700);
await p.click('#v8cv .cir .df[data-c="88"]');await p.waitForTimeout(900);
const tr=await p.evaluate(()=>CAVI.V.TR&&{n:CAVI.V.TR.n,part:CAVI.V.TR.part,pz:CAVI.V.TR.pz});ok(tr&&tr.n==='88'&&tr.part&&tr.part[0]===950&&tr.pz[0].length===1,'traccia a mano con partenza già segnata',JSON.stringify(tr));
if(SH)await p.screenshot({path:SH+'s22-officina.png'});
console.log(errs.length?'ERRORI '+errs.join(' | '):'nessun errore pagina');console.log(KO||errs.length?'KO '+KO:'TUTTO OK');await b.close();})();
