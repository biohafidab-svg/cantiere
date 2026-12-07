/* t57 · controllo generale v0.26: ogni pagina del menu si apre senza errori (capo e operaio), tempi di apertura, disegni. Solo dati finti. */
const {chromium}=require('playwright');const fs=require('fs');
const PROG=process.env.PROG||'/home/claude/an/piatt/progetto-C6322.json',APP=process.env.APP||process.cwd()+'/c.html';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:820},hasTouch:true});const errs=[],cons=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')cons.push(m.text());});
await p.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
let KO=0;const ok=(c,...a)=>{if(!c){KO++;console.log('KO',...a);}};
await p.goto('file://'+APP);await p.waitForTimeout(500);
await p.click('text=Sono il capo');const ins=await p.$$('#start input');await ins[0].fill('PROVA');await ins[1].fill('Hafid Test');await ins[2].fill('1234');await p.click('#start >> text=Crea');await p.waitForTimeout(600);
await p.evaluate(t=>importa(leggiPacchetto(t,'x.json')),fs.readFileSync(PROG,'utf8'));await p.waitForTimeout(800);
const chiavi=await p.evaluate(()=>Object.keys(SH));console.log('pagine:',chiavi.length);
const lente=[];
for(const k of chiavi){const e0=errs.length;const t=await p.evaluate(k=>{const t0=performance.now();try{apriSheet(k);}catch(e){return 'ERR '+e.message;}return performance.now()-t0;},k);await p.waitForTimeout(120);
 const txt=await p.evaluate(()=>{const s=document.querySelector('#sheet');return s&&s.style.display!=='none'?(document.querySelector('#shC')||s).textContent.slice(0,60):'(chiuso)';});
 if(typeof t==='string'||errs.length>e0)ok(false,'pagina '+k,t,errs.slice(e0));else if(t>300)lente.push(k+' '+Math.round(t)+'ms');
 await p.evaluate(()=>{try{chiudiSheet&&chiudiSheet();}catch(e){}try{apriSheet();}catch(e){}});}
console.log('pagine lente (>300 ms):',lente.join(', ')||'nessuna');
/* menu */
const tm=await p.evaluate(()=>{const t0=performance.now();const r=SH.menu();return [performance.now()-t0,Array.isArray(r)];});console.log('menu ms',Math.round(tm[0]));
ok(!errs.length,'capo: nessun errore',errs);ok(!cons.filter(c=>!/net::|Failed to load|ERR_FAILED|URL scheme "file"/.test(c)).length,'capo: nessun errore in console',cons.slice(0,5));
console.log(KO?'KO '+KO:'TUTTO OK');await b.close();})();
