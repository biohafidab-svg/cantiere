/* t59 · v0.27.0: il Capitano come un collega (tappe con nome al posto degli involucri, niente domande per offrire, conferme che cambiano, proposta solo se insisti, «quadretto 2», chi fa cosa). Solo dati finti. */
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

const QF={tipo:'cantiere-quadretti',versione:1,q:{S01:{pag:[9,10],var:{9:'',10:''},leg:[['ID02','127V SOCKETS']],kc:['S9'],
 comp:{9:{T:[{n:'ID02',xy:[900,230]}],R:[{n:'K2',xy:[890,355],tes:true}],M:[{c:'25',xy:[905,550]},{c:'27',xy:[927,550]}]},10:{T:[{n:'ID01',xy:[270,230]}],R:[{n:'K1',xy:[300,355],tes:false}],M:[{c:'29',xy:[350,550]}]}},
 cavi:{'25':{pag:9,xy:[905,550],lab:['T2','N2'],term:'ID02',rele:['K2'],tes:['K2']},'27':{pag:9,xy:[927,550],lab:['T2','N2'],term:'ID02',rele:['K2'],tes:['K2']},'29':{pag:10,xy:[350,550],lab:['R4'],term:'ID01',rele:['K1'],tes:[]}}}},
 img:{'img:9':{m:'image/png',b:PNG},'img:10':{m:'image/png',b:PNG}}};
await p.evaluate(async j=>{const f=new File([JSON.stringify(j)],'quadretti.json',{type:'application/json'});return await CAVI.importa(f,()=>{});},QF);
const t0=await p.evaluate(()=>TAPPE.nomi());console.log('tappe:',JSON.stringify(t0));
ok(t0.uscita.join()==='focus,voce,faiTesto,chiaro,doppioni','tappe di uscita in ordine, una per nome',t0.uscita);
ok(t0.capisco.includes('collega')&&t0.capisco.includes('percorso')&&t0.capisco.includes('scelta-cavo'),'tappe «capisco»',t0.capisco);
const src=await p.evaluate(()=>[...document.scripts].map(s=>s.textContent).join('\n'));ok(!/const o=(push|capisciPre|eseguiPre);\1=/.test(src),'niente più involucri su push, capisciPre, eseguiPre');
await p.evaluate(()=>{CH=[];disegnaTutto();});
const ult=()=>p.evaluate(()=>CH.filter(m=>m.k==='cap').slice(-1)[0].testo);
await p.evaluate(()=>cap('Il cavo 43 usa i morsetti 43-44 e il termico **ACB03**. Vuoi vedere un arrivo?'));let u=await ult();
ok(u==='Il cavo 43 usa i morsetti 43-44 e il termico <b>ACB03</b>.','niente asterischi e niente «vuoi vedere un arrivo?»',u);
await p.evaluate(()=>cap('Non posso farti vedere il cavo 27 nel quadretto. Ti serve una foto della centralina?'));u=await ult();ok(!/\?/.test(u),'via «ti serve una foto?»',u);
await p.evaluate(()=>cap('Quadretto aperto. Vuoi fare un controllo?'));u=await ult();ok(u==='Quadretto aperto.','via «vuoi fare un controllo?»',u);
await p.evaluate(()=>cap('Ci sono 3 cavi: 5, 7 e 9. Quale numero?'));u=await ult();ok(/Quale numero\?$/.test(u),'resta la domanda che serve',u);
await p.evaluate(()=>cap('Preparo il rapportino. Confermo?'));u=await ult();ok(/Confermo\?$/.test(u),'resta «confermo?»',u);
const oks=await p.evaluate(()=>{const r=[];for(let i=0;i<6;i++){push({k:'me',testo:'apri '+i});r.push(cap('Fatto.').testo);}return r;});console.log('conferme:',oks.join(' | '));
ok(oks.every((x,i)=>!i||x!==oks[i-1])&&new Set(oks).size>=3,'conferme che cambiano, mai due uguali di fila',oks);
/* «quadretto 2» e «apri quadro numero due» capiti dall'app, senza AI */
await p.evaluate(()=>CAVI.apri({tipo:'S01'}));await p.waitForTimeout(500);
const q2=async f=>{await p.evaluate(f=>{$('#t').value=f;manda();},f);await p.waitForTimeout(700);return p.evaluate(()=>({t:CH.filter(m=>m.k==='cap').slice(-1)[0].testo,pag:(CAVI.pianta()||{}).pagina,quad:!!(CAVI.pianta()||{}).quad}));};
let r2=await q2('quadretto due');console.log('quadretto due:',JSON.stringify(r2));ok(r2.quad&&+r2.pag===10&&/Quadretto 2 del S01/.test(r2.t),'«quadretto due» apre il secondo',r2);
r2=await q2('apri quadro numero 1');ok(r2.quad&&+r2.pag===9&&/Quadretto 1/.test(r2.t),'«apri quadro numero 1» apre il primo',r2);
r2=await q2('quadretto 5');ok(/ha 2 quadretti/.test(r2.t),'quadretto che non c\'è',r2.t);
/* il cavo nel quadretto dice quale quadretto */
const m29=await p.evaluate(()=>v21ApriSync('S01','29'));ok(/^Quadretto 2 del S01: il cavo 29/.test(m29),'il cavo dice su quale quadretto sta',m29);
/* proposta solo se insisti */
await p.evaluate(()=>{CAVI.chiudi();CH=[];CPT.offerti={};CPT.focus=null;CAVI.V.T='S01';});
await p.evaluate(()=>{push({k:'me',testo:'cosa fa il cavo 29?'});cap('Il 29 è la luce della camera, termico ID01.');});u=await ult();ok(!/\?/.test(u),'prima volta: nessuna proposta',u);
await p.evaluate(()=>{push({k:'me',testo:'e il 29 dove arriva?'});cap('Il 29 arriva alla lampada sopra il letto.');});u=await ult();console.log('insiste:',u);ok(/Te lo faccio vedere nel quadretto\?$/.test(u),'seconda volta sullo stesso cavo: propone il quadretto',u);
await p.evaluate(()=>{$('#t').value='sì';manda();});await p.waitForTimeout(800);u=await ult();const pq=await p.evaluate(()=>({pag:(CAVI.pianta()||{}).pagina,on:CAVI.V.on}));
ok(/Quadretto 2 del S01: il cavo 29/.test(u)&&+pq.pag===10,'«sì» apre il quadretto giusto col cavo',u,pq);
await p.evaluate(()=>{push({k:'me',testo:'il 29 ancora'});cap('Il 29 è protetto da ID01.');});u=await ult();ok(!/\?/.test(u),'la proposta si fa una volta sola',u);
/* chi fa cosa nella scheda del progetto */
const sc=await p.evaluate(()=>{DB.pers.op1={nome:'Noor Test',ruolo:'op',mansioni:[DNA().lavori[0].id]};return scheda('x');});ok(/CHI FA COSA: [^\n]*Noor/.test(sc),'chi fa cosa con i nomi',(sc.match(/CHI FA COSA[^\n]*/)||[''])[0].slice(0,120));
/* risposta della AI (finta) passa dalla stessa voce */
await p.evaluate(()=>{LS.set('cant-gem','AIzaFINTA');gemini=async()=>({candidates:[{content:{parts:[{text:'Il termico è **ACB10**. Ti serve altro?'}]}}]});});
await p.evaluate(()=>{$('#t').value='che termico ha la presa del bagno della suite grande';manda();});await p.waitForTimeout(1200);u=await ult();
ok(/termico è <b>ACB10<\/b>\.$/.test(u),'anche la risposta della AI: niente asterischi né «ti serve altro?»',u);

/* velocità: frasi brevi capite dall'app, modello lento scavalcato, tempo nel registro */
await p.evaluate(()=>{CAVI.chiudi();CAVI.V.T='S01';});
await p.evaluate(()=>{$('#t').value='evidenzia il 27';manda();});await p.waitForTimeout(900);
ok(await p.evaluate(()=>CAVI.V.on&&CAVI.V.C==='27'),'«evidenzia il 27» senza AI',await ult());
await p.evaluate(()=>{CAVI.chiudi();$('#t').value='penthouse';manda();});await p.waitForTimeout(900);
ok(await p.evaluate(()=>CAVI.V.on&&CAVI.V.T==='PENTHOUSE'),'«penthouse» apre il disegno senza AI',await ult());await p.evaluate(()=>CAVI.chiudi());
const gl=await p.evaluate(()=>{LS.set('cant-gt',{});const a=gLista({}).slice(0,2);gTempo(GM1,12000,true);gTempo(GM1,11000,true);gTempo(GM1,13000,true);const b=gLista({}).slice(0,2);LS.set('cant-gt',{});return [a,b];});
ok(gl[0][0]!==gl[1][0]&&gl[1][1]===gl[0][0],'modello principale lento: si parte dalla riserva',JSON.stringify(gl));
const tc=await p.evaluate(()=>JSON.parse(gCorpo({generationConfig:{thinkingConfig:{}}},'gemini-flash-latest')).generationConfig.thinkingConfig);ok(tc&&tc.thinkingLevel==='minimal','pensiero al minimo nella chat',JSON.stringify(tc));
ok(await p.evaluate(()=>NLOG.some(x=>x.k==='ai-tempo')),'tempo della risposta nel registro');
ok(!errs.length,'nessun errore',errs);
console.log(KO?'KO '+KO:'TUTTO OK');await b.close();})();
