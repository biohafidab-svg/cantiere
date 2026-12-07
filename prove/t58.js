/* t58 · v0.26.0: cabine tolte all'operaio (scheda «le mie» e riga fissata si aggiornano subito; niente rapportino su cabine tolte dal capo). Solo dati finti. */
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

const info=await p.evaluate(()=>{const d=DNA();const U=d.elenco.slice(0,3).map(r=>String(r[0]));return {U,lav:d.lavori.map(l=>l.id),capo:CFG.me};});console.log(JSON.stringify(info));
const [u1,u2,u3]=info.U,lav=info.lav.includes('fru')?'fru':info.lav[0];
/* divento operaio */
await p.evaluate(([u1,u2,u3,lav,capo])=>{ADMIN=false;DB.pers.op1.mansioni=[lav];DB.pers.op2={nome:'Altro Test',ruolo:'op',mansioni:[lav]};CFG.me='op1';DB.ass=DB.ass||{};DB.ass[ku(u1)]={[lav]:'op1'};DB.ass[ku(u2)]={[lav]:'op1'};DB.ass[ku(u3)]={[lav]:'op2'};
 mieArriva({da:capo,u:[u1,u2],lav,ass:1,t:Date.now(),testo:'Ti ho assegnato 2 cabine'});},[u1,u2,u3,lav,info.capo]);
await p.waitForTimeout(400);
ok(await p.evaluate(()=>!isCapo()),'ora sono operaio');
let st=await p.evaluate(()=>{const m=CH.filter(x=>x.card&&x.card.tipo==='mie').slice(-1)[0];return m?{u:m.card.unita,pin:PIN.includes(m.id),id:m.id}:null;});console.log('mie:',JSON.stringify(st));
ok(st&&st.u.length===2,'scheda «le mie» con 2 cabine',st);
/* il capo toglie u1 */
await p.evaluate(([u1,lav,capo])=>{delete DB.ass[ku(u1)];DB.msg=DB.msg||{};DB.msg.op1=DB.msg.op1||{};DB.msg.op1['k'+Date.now()]={da:capo,t:Date.now(),testo:'✂ Ti ho tolto 1 cabine: '+u1,rit:1,u:[u1],lin:'it'};dopoCambio();},[u1,lav,info.capo]);
await p.waitForTimeout(800);
st=await p.evaluate(id=>{const m=CH.find(x=>x.id===id);const el=document.querySelector(`[data-id="${id}"]`);return {u:m.card.unita,dom:el?el.textContent:''};},st.id);console.log('dopo togli:',JSON.stringify(st.u));
ok(st.u.length===1&&st.u[0]===u2,'la cabina tolta sparisce dalla scheda',st.u);
ok(!st.dom.includes(u1),'e anche dallo schermo (scheda ridisegnata)',st.dom.slice(0,120));
const pinTxt=await p.evaluate(()=>{const e=document.querySelector('#pin');return e?e.textContent:'';});ok(!pinTxt.includes(u1),'riga fissata aggiornata',pinTxt.slice(0,100));
/* rapportino con la cabina tolta, una sua e una di un collega */
const r=await p.evaluate(([u1,u2,u3,lav])=>{const m=push({k:'cap',testo:'',card:{tipo:'rap',lav,righe:[{u:u1,s:'fatta'},{u:u2,s:'fatta'},{u:u3,s:'fatta'}]}});const prima=Object.keys((DB.rap||{}).op1||{}).length;let up=null;const vs=scrivi;scrivi=x=>{up=x;return vs(x);};mandaRap(m);scrivi=vs;
 const k=up&&Object.keys(up).find(x=>/^rap\//.test(x));return {righe:k?up[k].righe.map(x=>x.u):null,toast:(document.querySelector('#toast')||{}).textContent||''};},[u1,u2,u3,lav]);
console.log('rapportino:',JSON.stringify(r));ok(r.righe&&r.righe.length===2&&r.righe.includes(u2)&&r.righe.includes(u3)&&!r.righe.includes(u1),'il rapportino parte senza la cabina tolta (quella del collega resta: «vuoi farla tu?»)',r);
/* solo cabine non sue: non parte */
const r2=await p.evaluate(([u1,lav])=>{const n0=CH.length;const m=push({k:'cap',testo:'',card:{tipo:'rap',lav,righe:[{u:u1,s:'fatta'}]}});let up=null;const vs=scrivi;scrivi=x=>{up=x;return vs(x);};mandaRap(m);scrivi=vs;return {up:!!(up&&Object.keys(up).some(x=>/^rap\//.test(x))),ult:CH.slice(-1)[0].testo};},[u1,lav]);
ok(!r2.up&&/non è partito/.test(r2.ult),'rapportino con sole cabine tolte: non parte e lo dice',r2);
/* riassegnata: torna possibile */
await p.evaluate(([u1,lav,capo])=>{DB.ass[ku(u1)]={[lav]:'op1'};mieArriva({da:capo,u:[u1],lav,ass:1,t:Date.now(),testo:'di nuovo'});},[u1,lav,info.capo]);
const r3=await p.evaluate(([u1,lav])=>{const m=push({k:'cap',testo:'',card:{tipo:'rap',lav,righe:[{u:u1,s:'fatta'}]}});let up=null;const vs=scrivi;scrivi=x=>{up=x;return vs(x);};mandaRap(m);scrivi=vs;return !!(up&&Object.keys(up).some(x=>/^rap\//.test(x)));},[u1,lav]);
ok(r3,'riassegnata: il rapportino parte');
ok(!errs.length,'nessun errore',errs);
console.log(KO?'KO '+KO:'TUTTO OK');await b.close();})();
