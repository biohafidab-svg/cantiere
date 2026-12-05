/* t51 · v0.21.0: quadretto vero nel guasto (termico → relè → morsetti), striscia, importa del file dei quadretti, cavo non tracciato → morsetti, azione «quadretto». Solo dati finti. */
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
let r=await fa('guasti.cerca',{unita:[CS],cavo:'25'},'la presa 115 non va');console.log('1:',r);
ok(/Passo 1/.test(r)&&/relè K2 della tessera/.test(r),'passo 1 tessera col relè',r);await p.waitForTimeout(1500);
let v=await p.evaluate(()=>({quad:!!(CAVI.pianta()||{}).quad,box:document.querySelectorAll('#v8cv .ev rect').length,path:!!document.querySelector('#v8cv .ev polyline'),strip:(document.querySelector('#v8cv .sc')||{}).textContent||'',z:CAVI.V.VB[2]}));
ok(v.quad&&v.box>=3&&v.path&&/K2/.test(v.strip)&&v.z<600,'quadretto aperto con riquadri, percorso, striscia e zoom',JSON.stringify(v));
if(SH)await p.screenshot({path:SH+'s21-tessera.png'});
const TX=[r];let vic=0;for(let i=0;i<7;i++){r=await fa('guasti.risposta',{esito:'non va'},'non va');TX.push(r);console.log((i+2)+':',r.slice(0,110));await p.waitForTimeout(700);if(/accanto al 27/.test(r)){await p.waitForTimeout(900);vic=await p.evaluate(()=>[...document.querySelectorAll('#v8cv .ev rect')].filter(x=>x.getAttribute('stroke-dasharray')).length);}}
const T2=TX.join(' | ');ok(/termico ID02/.test(T2),'passo termico');ok(/Relè K2/.test(T2)&&!/Relè K2[^|]*A quadro senza tensione\. Ora/.test(T2),'passo relè senza «a quadro senza tensione» sbagliato');ok(/Morsetti 25-26/.test(T2),'passo morsetti');ok(/accanto al 27/.test(T2),'morsetto accanto vero (27)');ok(vic>=1,'il vicino è tratteggiato',vic);
if(SH)await p.screenshot({path:SH+'s21-morsetti.png'});
/* passo sulla pianta: linee spesse con alone e zoom sul cavo */
await fa('guasti.risposta',{esito:'riparti'},'riparti');
r=await fa('guasti.cerca',{unita:[CS],cavo:'29'},'la schuko 230 non va');await p.waitForTimeout(400);
await p.evaluate(()=>v9Punto('S01',{cavi:['29']},'prova'));await p.waitForTimeout(1200);
v=await p.evaluate(()=>{const l=[...document.querySelectorAll('#v8cv .ev polyline')];return {n:l.length,alone:l.filter(x=>+x.getAttribute('stroke-opacity')<.3).length,quad:!!(CAVI.pianta()||{}).quad,z:CAVI.V.VB[2],strip:/ID01/.test((document.querySelector('#v8cv .sc')||{}).textContent||'')};});
ok(v.alone>=1&&!v.quad&&v.z<900&&v.strip,'pianta: alone, zoom sul cavo, striscia',JSON.stringify(v));
/* azione quadretto */
r=await fa('guasti.quadretto',{unita:[CS],cavo:'27'},'dove sono i morsetti del 27');console.log('Q:',r);ok(/morsetti 27-28/.test(r)&&/K2/.test(r)&&/ID02/.test(r),'azione quadretto',r);
/* cavo non tracciato: va ai morsetti */
await p.evaluate(async()=>{const t=CAVI.TIPO.S01;t.cavi.push({cavo:'99',descrizione:'finto',morsetti:['99'],quad:{pag:9,xy:[905,550]},termico:'ID02',rele:[],releTes:[]});await v9Punto('S01',{cavi:['99']},'x');});await p.waitForTimeout(900);
ok(await p.evaluate(()=>!!(CAVI.pianta()||{}).quad),'non tracciato → quadretto');
const g=await p.evaluate(()=>ANIMA.trova('guasti.quadretto','fai')?1:0);ok(g,'azione registrata');
console.log(errs.length?'ERRORI '+errs.join(' | '):'nessun errore pagina');console.log(KO||errs.length?'KO '+KO:'TUTTO OK');await b.close();})();
