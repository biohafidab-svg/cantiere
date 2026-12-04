/* t45 · v0.16.1: il Capitano trova tutte le mansioni e le persone al primo colpo (id, nome, plurale, errori della voce) */
const {chromium}=require('playwright');const fs=require('fs');
const PROG=process.env.PROG||'/home/claude/an/piatt/progetto-C6322.json',APP=process.env.APP||process.cwd()+'/cantiere.html';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:820}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
await p.goto('file://'+APP);await p.waitForTimeout(500);
await p.click('text=Sono il capo');const ins=await p.$$('#start input');await ins[0].fill('PROVA');await ins[1].fill('Hafid Test');await ins[2].fill('1234');await p.click('#start >> text=Crea');await p.waitForTimeout(600);
await p.evaluate(t=>importa(leggiPacchetto(t,'x.json')),fs.readFileSync(PROG,'utf8'));await p.waitForTimeout(800);
let KO=0;const ko=(...a)=>{KO++;console.log('KO',...a);};
await p.evaluate(()=>{DB.pers.op1={nome:'Giovanni Prova',ruolo:'op',mansioni:['fru']};DB.pers.op2={nome:'Gaetano Prova',ruolo:'op',mansioni:['col','ser']};});
const CASI={carp:'carp',Carpenteria:'carp',carpenteria:'carp','carpintería':'carp',ser:'ser',Serratura:'ser',Serrature:'ser','serrature':'ser',col:'col',Collaudo:'col',collaudi:'col',
 lod:'lod','Stesura cavi':'lod',stesura:'lod',cab:'cab',Cablaggio:'cab',fru:'fru','Frutti e faretti':'fru',Fruttivendoli:'fru',frutti:'fru',con:'con',Consegna:'con',consegne:'con',
 terra:null,ciao:null,ponte:null,zona:null,Giovanni:null,stato:null,'tutto schermo':null};
const r=await p.evaluate(C=>Object.fromEntries(Object.keys(C).map(k=>[k,trovaLav(k)])),CASI);
for(const [k,v] of Object.entries(CASI))if(r[k]!==v)ko('trovaLav',JSON.stringify(k),'→',r[k],'atteso',v);
console.log('lavori:',Object.entries(r).map(([k,v])=>k+'→'+v).join(' · '));
const PC={op1:'op1',Giovanni:'op1','Giovanni Prova':'op1',giovani:'op1',Gaetano:'op2',gaetano:'op2',carpenteria:null};
const rp=await p.evaluate(C=>Object.fromEntries(Object.keys(C).map(k=>[k,trovaPers(k)])),PC);
for(const [k,v] of Object.entries(PC))if(rp[k]!==v)ko('trovaPers',k,'→',rp[k],'atteso',v);console.log('persone:',JSON.stringify(rp));
/* come nella chiamata: scheda aperta, il Capitano manda l'id */
await p.evaluate(()=>{CH=[];disegnaTutto();assApri({pid:'op1',lav:'fru'});});await p.waitForTimeout(300);
for(const [dato,att] of [['carp','carp'],['ser','ser'],['col','col'],['Serrature','ser'],['carpintería','carp'],['frutti','fru']]){
 const o=await p.evaluate(d=>{const x=ANIMA.trova('assegnazione.mansione','fai');const t=String(x.a.fai({lavoro:d},''));return {t,lav:assAperta().card.lav};},dato);
 if(o.lav!==att||/non trovato/i.test(o.t))ko('mansione',dato,'→',o.lav,o.t);console.log('mansione',dato,'→',o.lav,'·',o.t.slice(0,70));}
const pe=await p.evaluate(()=>{const x=ANIMA.trova('assegnazione.persona','fai');return [String(x.a.fai({persona:'op2'},'')),assAperta().card.pid];});if(pe[1]!=='op2')ko('persona per id',pe);
console.log(errs.length?'ERRORI '+errs.join(' | '):'nessun errore pagina');if(errs.length)KO++;
console.log(KO?'KO '+KO:'TUTTO OK');await b.close();process.exit(KO?1:0);})();
