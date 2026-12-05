/* prova del Capitano: ogni frase va nel posto giusto (regole dell'app, senza AI) */
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:400,height:860}});
const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
await p.goto('file://'+process.cwd()+'/c.html');await p.waitForTimeout(500);
await p.click('text=Sono il capo');const ins=await p.$$('#start input');await ins[0].fill('PROVA');await ins[1].fill('Hafid Test');await ins[2].fill('1234');await p.click('#start >> text=Crea');await p.waitForTimeout(600);
await p.evaluate(t=>importa(leggiPacchetto(t,'x.json')),fs.readFileSync('/home/claude/an/piatt/progetto-C6322.json','utf8'));await p.waitForTimeout(800);
await p.evaluate(()=>{DB.pers.op1={nome:'Noor Test',ruolo:'op',mansioni:['ser','col']};DB.pers.op2={nome:'Leo Test',ruolo:'op',mansioni:['fru']};CH=[];disegnaTutto();});
const C=[ // frase, cosa ci si aspetta
 ['situazione nave','g:stati'],['situazione della nave','g:stati'],['com\'è la nave','g:stati'],['situazione generale','g:stati'],
 ['situazione nave modalità riunione','riu'],['fine riunione','doc'],
 ['mostra il cablaggio','g'],['come va l\'avanzamento','g'],['avanzamento DK 8','g'],
 ['apri scheda assegnazione','ass'],['passa a collaudo','ass'],['a Leo','ass'],['ponte 8','ass'],['zona 2','ass'],['prendi tutta la zona 3','ass'],['togli tutto','ass'],['assegnazione a tutto schermo','fs'],['riduci','ass'],['annulla','ass:no'],
 ['manda lavoro a Noor','ass'],['6070 fatta','rap'],['6071 manca presa','rap'],['cosa mi manca?','mie'],
 ['pdf solo statistiche','doc'],['pdf compatto','doc'],['modalità riunione','riu'],['come va il DK 8?','pres'],['zona 3 del DK 7','pres'],['e il cablaggio?','pres'],['cosa manca al DK 10?','pres'],['6','ripeti'],['avanti','pres'],['fine riunione','doc']];
let ok=0;const ko=[];
for(const [f,att] of C){const n0=await p.evaluate(()=>CH.length);await p.fill('#t',f);await p.keyboard.press('Enter');await p.waitForTimeout(1100);const r=await p.evaluate(async n0=>{const nuovi=CH.slice(n0).filter(m=>m.k!=='me');const card=nuovi.map(m=>m.card&&m.card.tipo).filter(Boolean);const last=nuovi[nuovi.length-1]||{};
  const ass=CH.filter(x=>x.card&&x.card.tipo==='ass').pop();return {card,g:(nuovi.find(m=>m.card&&m.card.tipo==='g')||{card:{}}).card.g,testo:String(last.testo||'').replace(/<[^>]+>/g,'').slice(0,70),RIU,pres:!!(window.RIUP&&RIUP.attiva()),fs:typeof ASSFS!=='undefined'&&!!ASSFS,ast:ass&&ass.card.stato,slide:(document.querySelector('#pres .rsl.on h2')||{}).textContent};},n0);
 let v=false;if(att==='g:stati')v=r.g==='stati';else if(att==='g')v=r.card.includes('g');else if(att==='riu')v=r.RIU&&r.card.includes('riu');else if(att==='doc')v=r.card.includes('doc');else if(att==='ass')v=r.card.includes('ass')||/Fatto|Ora|Prese|Tolte|tolte|Scheda|DK|MVZ|Ponte|ponte|Zona|zona|Tornata|aperta|È già/.test(r.testo);else if(att==='fs')v=r.fs;else if(att==='ass:no')v=r.ast==='no';else if(att==='rap')v=r.card.includes('rap')||(r.card.includes('scegli')&&/quale lavoro/i.test(r.testo));else if(att==='mie')v=r.card.length>0;else if(att==='pres')v=r.card.includes('g')||r.card.includes('riu');else if(att==='ripeti')v=/Ripeti/.test(r.testo);
 if(v)ok++;else ko.push(f+' → '+JSON.stringify(r));}
console.log(`PROVA CAPITANO: ${ok}/${C.length}`);ko.forEach(x=>console.log('KO',x));
console.log('chiusura:',await p.evaluate(()=>[senzaChiusura('Adesso la scheda è su Leo. Procediamo?'),senzaChiusura('Quale ponte intendi?'),senzaChiusura('In totale 461 cabine. Vuoi sapere altro su questi ponti?')].join(' | ')));
console.log('guardia:',await p.evaluate(()=>{const n=CH.length;guardiaMostra('mostra situazione nave',[]);const a=CH.slice(n).map(m=>m.card&&m.card.g).join();const n2=CH.length;guardiaMostra('mostra il collaudo',[]);return a+' / '+CH.slice(n2).map(m=>m.card&&m.card.tipo+':'+m.card.g+':'+m.card.f.lav).join();}));
console.log('istruzioni:',await p.evaluate(()=>{const t=costituzione('ciao');return t.length+' caratteri · '+t.split('\n').filter(l=>l.startsWith('# ')).join(' ')+' · chiamalo: '+(t.match(/Chiamalo solo «[^»]*»/)||[''])[0];}));
console.log(errs.join('\n'));await b.close();})();
