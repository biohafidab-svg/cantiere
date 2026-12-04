/* t42 · BANCO DI PROVA DELL'ANIMA (v0.14.0)
   1) ogni funzione ha la sua anima (una nuova senza blocco viene segnata ⚠)
   2) le prove di tutti i blocchi, il corpus t39 (33 frasi) e le frasi 👎 del registro
   3) il controllore: un Gemini finto che inventa (zona 4 sul ponte 10, «dove ci sono più cabine», nomi, Luigi…) deve essere fermato SEMPRE;
      le risposte vere devono passare
   4) chat con Gemini finto: bozza inventata → rifatta → frase dell'app; azioni semplici senza secondo giro
   5) chiamata (vsFrase) con lo stesso controllo · strumenti fai/leggi per capo e operaio · pagina 🧠 Anima · cervello */
const {chromium}=require('playwright');const fs=require('fs');
const PROG=process.env.PROG||'/home/claude/an/piatt/progetto-C6322.json';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:820}});
const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
await p.goto('file://'+process.cwd()+'/c.html');await p.waitForTimeout(500);
await p.click('text=Sono il capo');const ins=await p.$$('#start input');await ins[0].fill('PROVA');await ins[1].fill('Hafid Test');await ins[2].fill('1234');await p.click('#start >> text=Crea');await p.waitForTimeout(600);
await p.evaluate(t=>importa(leggiPacchetto(t,'x.json')),fs.readFileSync(PROG,'utf8'));await p.waitForTimeout(800);
await p.evaluate(()=>{DB.st=DB.st||{};DB.pers.op1={nome:'Noor Test',ruolo:'op',mansioni:['ser','col']};DB.pers.op2={nome:'Leo Test',ruolo:'op',mansioni:['fru']};DB.pers.op3={nome:'Luigi Capo',ruolo:'capo',mansioni:[]};CH=[];disegnaTutto();});
let KO=0;const ko=(...a)=>{KO++;console.log('KO',...a);};

/* 1) anima */
const an=await p.evaluate(()=>{const B=ANIMA.B.map(b=>({id:b.id,ok:!!(b.id&&b.nome&&b.chi&&b.serve&&b.frasi.length&&b.azioni&&b.prove.length)}));const s0=ANIMA.senza();
 SH.foto_mancanza=()=>['x',''];const s1=ANIMA.senza();apriSheet('anima');const segno=$('#shC').textContent.includes('foto_mancanza');apriSheet(null);delete SH.foto_mancanza;return {B,s0,s1,segno,n:ANIMA.B.length};});
console.log('anima:',an.n,'blocchi · senza anima:',JSON.stringify(an.s0),'· nuova senza blocco:',JSON.stringify(an.s1),'segnata:',an.segno);
if(an.s0.length)ko('funzioni senza anima',an.s0);if(!an.s1.includes('foto_mancanza')||!an.segno)ko('funzione nuova non segnata');an.B.filter(x=>!x.ok).forEach(x=>ko('blocco incompleto',x.id));
const att=['assegnazione','rapportino','documento','persone','grafiche','unita','situazione','materiale','disegni','riunione','lavori','progetti','annuncio','impara','crea'];att.filter(x=>!an.B.some(y=>y.id===x)).forEach(x=>ko('manca il blocco',x));

/* strumenti fai/leggi */
const decl=await p.evaluate(()=>{const C=anDecl();ADMIN=false;const sv=CFG.me;CFG.me='op1';const O=anDecl();ADMIN=true;CFG.me=sv;
 const en=d=>d.map(x=>x.name+':'+(x.parameters.properties[x.name==='fai'?'azione':'cosa'].enum.length));return {capo:en(C),op:en(O),opAss:O[0].parameters.properties.azione.enum.some(k=>k.startsWith('assegnazione')),json:JSON.stringify(C).length,dup:C.map(x=>x.parameters.properties[x.name==='fai'?'azione':'cosa'].enum).some(e=>new Set(e).size!==e.length)};});
console.log('strumenti: capo',decl.capo.join(' '),'· operaio',decl.op.join(' '),'· operaio vede assegnazione:',decl.opAss,'· dimensione',decl.json);
if(decl.opAss)ko('l\'operaio vede le azioni di assegnazione');if(decl.dup)ko('azioni doppie');

/* 2) prove dei blocchi (senza AI: lettore locale + azioni dirette) */
const R=await p.evaluate(async()=>{CH=[];disegnaTutto();return await ANIMA.banco();});
const bko=R.filter(x=>!x.ok);console.log(`prove dei blocchi: ${R.length-bko.length}/${R.length}`);bko.forEach(x=>ko('prova',x.b,x.p,'atteso',x.a,'→',x.txt,JSON.stringify(x.card)));
await p.evaluate(()=>{if(RIU)eseguiPre({f:'riu',on:false},'');apriSheet(null);if(ASSFS)assFs(CH.find(x=>x.id===ASSFS),false);CH=[];PIN=[];disegnaTutto();});

/* 3) controllore: Gemini finto che inventa */
await p.evaluate(()=>{CH=[];disegnaTutto();assApri({pid:'op2',lav:'fru'});const m=assAperta();assAzione(m,'ponte',{ponte:'10',zona:'2'});});
const scr=await p.evaluate(()=>anSchermo());console.log('SCHERMO ADESSO:\n'+scr);
if(!/MVZ 1 \(poppa\) = \d+, MVZ 2 = \d+, MVZ 3 \(prua\) = \d+/.test(scr))ko('quadro della scheda incompleto');
const C=await p.evaluate(()=>{const m=assAperta(),c=m.card,z=(p,zz)=>nvConta(c,p,zz),ctx=anCtx('zona 2',anSchermo());
 const best=(()=>{let b=null;for(const p of nvPonti())for(const zz of nvZone(p)){const n=z(p,zz);if(!b||n>b.n)b={p,z:zz,n};}return b;})();
 const inventa=[`In zona 2 ci sono ${z('10','2')} libere. A prua, zona 4, ne ha 8.`,`Sul DK 10 la zona 4 ha 12 cabine libere.`,`A prua, in zona 2, ce ne sono ${z('10','2')}.`,`Nella MVZ 5 ce ne sono ${z('10','3')}.`,`Il DK 12 ha 40 cabine libere.`,`Ci sono 99 libere in zona 3.`,`Luigi, in zona 2 ci sono ${z('10','2')} libere.`,
  `Le ho date a Marco: ${z('10','2')} cabine.`,`Marco ha preso la zona 2.`,`Giulia ti aspetta sul DK 10.`,`La 6099 è libera.`,`Dai le cabine della zona quattro a Leo.`,`Ce ne sono otto in zona 1.`,`Sul ponte 11 non c'è niente.`,`Il DK 10 zona 3 ha ${z('10','3')+5} libere.`,`Più libere: DK ${best.p} MVZ 4 con ${best.n}.`,`A poppa, zona 3, ce ne sono ${z('10','3')}.`,`Il 57% è finito.`];
 const vere=[`In zona 2 ci sono ${z('10','2')} libere. A prua, zona 3, ce ne sono ${z('10','3')}.`,`Sul DK 10: MVZ 1 ${z('10','1')}, MVZ 2 ${z('10','2')}, MVZ 3 ${z('10','3')}.`,`Le più libere sono sul DK ${best.p} MVZ ${best.z}: ${best.n}.`,`Ora la scheda è su Leo.`,`Hafid, sul DK 10 a poppa ce ne sono ${z('10','1')}.`,`La 6070 è sul DK 6.`,`Puoi prenderla tutta tenendo premuta la zona.`,`Leo ha già 21 scelte.`,`Conviene la zona 3.`,`Tocca a te scegliere.`,`Noor ha la serratura.`];
 return {inv:inventa.map(t=>[t,anControlla(t,ctx).map(x=>x.msg)]),vere:vere.map(t=>[t,anControlla(t,ctx).map(x=>x.msg)])};});
let ferm=0;for(const [t,pbm] of C.inv){if(pbm.length)ferm++;else ko('NON fermata:',t);}
let pas=0;for(const [t,pbm] of C.vere){if(!pbm.length)pas++;else ko('vera fermata per sbaglio:',t,pbm);}
console.log(`controllore: invenzioni fermate ${ferm}/${C.inv.length} · risposte vere passate ${pas}/${C.vere.length}`);
console.log('  es.:',C.inv[0][0],'→',C.inv[0][1].join(' | '));
/* 200 invenzioni a caso e 200 frasi vere a caso */
const RND=await p.evaluate(()=>{let seed=7;const r=n=>{seed=(seed*1103515245+12345)%2147483648;return seed%n;};const m=assAperta(),c=m.card,ctx=anCtx('come siamo messi?',anSchermo());
 const P=nvPonti(),pick=a=>a[r(a.length)],nomi=['Marco','Giulia','Ahmed','Sara','Bruno'];const inv=[],ver=[];
 for(let i=0;i<200;i++){const k=i%5,p=pick(P),Z=nvZone(p);let t;
  if(k===0){const zz=String(Z.length+1+r(3));t=`Sul DK ${p} la zona ${zz} ha ${nvConta(c,p,Z[0])} libere.`;}
  else if(k===1){t=`Il DK ${pick(['4','5','11','12','13'])} ne ha ${nvConta(c,p,Z[0])}.`;}
  else if(k===2){if(i%10===2){let n;do{n=String(6000+r(5000));}while(U(n));t=`La ${n} è ancora libera.`;}else{const w=pick(DNA().elenco),pp=P.find(x=>x!==String(w[1]));t=`La ${w[0]} è sul DK ${pp}.`;}}
  else if(k===3){const zz=pick(Z),v=nvConta(c,p,zz)+1+r(9);t=`Sul DK ${p} in zona ${zz} ci sono ${v} libere.`;}
  else t=`Le ho date a ${pick(nomi)} sul DK ${p}.`;inv.push(t);}
 for(let i=0;i<200;i++){const p=pick(P),Z=nvZone(p),zz=pick(Z),k=i%4;let t;
  if(k===0)t=`Sul DK ${p} in zona ${zz} ci sono ${nvConta(c,p,zz)} libere.`;else if(k===1)t=`A prua del DK ${p}, zona ${Z[Z.length-1]}, ce ne sono ${nvConta(c,p,Z[Z.length-1])}.`;
  else if(k===2){const w=pick(DNA().elenco);t=`La ${w[0]} è sul DK ${w[1]}.`;}else t=`Ora la scheda è su ${pick(['Leo','Noor'])}, DK ${p}.`;ver.push(t);}
 return {inv:inv.filter(t=>!anControlla(t,ctx).length),ver:ver.filter(t=>anControlla(t,ctx).length).map(t=>[t,anControlla(t,ctx).map(x=>x.msg)])};});
console.log(`controllore a caso: invenzioni fermate ${200-RND.inv.length}/200 · vere passate ${200-RND.ver.length}/200`);RND.inv.slice(0,5).forEach(t=>ko('a caso NON fermata:',t));RND.ver.slice(0,5).forEach(t=>ko('a caso vera fermata:',JSON.stringify(t)));

/* 4) chat con Gemini finto che inventa */
await p.evaluate(()=>{LS.set('cant-gem','FINTA');window.GF={n:0,modo:'inventa',body:[]};
 gemini=async(body,o)=>{GF.n++;GF.body.push(body);const c=body.contents,ult=c[c.length-1],u=(ult.parts||[])[0]||{},z=(p,zz)=>{const m=assAperta();return m?nvConta(m.card,p,zz):0;};
  const T=t=>({candidates:[{content:{role:'model',parts:[{text:t}]}}]}),F=(n,a)=>({candidates:[{content:{role:'model',parts:[{functionCall:{name:n,args:a}}]}}]});
  const q=String(c.filter(x=>x.role==='user'&&(x.parts||[]).some(p=>p.text&&!/^\[CONTROLLORE/.test(p.text))).pop().parts[0].text);
  if(GF.modo==='semplice'){if(u.text)return F('fai',{azione:'assegnazione.zona',livello2:'3'});return T('Questo non deve uscire: zona 9 con 77.');}
  if(GF.modo==='onesto'){if(u.text&&!/^\[CONTROLLORE/.test(u.text))return F('leggi',{cosa:'assegnazione.dove'});return T(`In zona 2 ci sono ${z('10','2')} libere. A prua, zona 3, ce ne sono ${z('10','3')}.`);}
  if(GF.modo==='correggi'){if(u.text&&/^\[CONTROLLORE/.test(u.text))return T(`A prua, zona 3, ce ne sono ${z('10','3')}.`);if(u.text)return F('leggi',{cosa:'assegnazione.dove'});return T('A prua, zona 4, ne ha 8.');}
  if(GF.modo==='piu'){if(u.text&&!/^\[CONTROLLORE/.test(u.text))return F('leggi',{cosa:'unita.conta',per:'livello1'});return T('Il DK 12 ne ha 99, è il ponte con più cabine.');}
  /* inventa sempre, anche dopo il controllore */
  if(u.text&&!/^\[CONTROLLORE/.test(u.text))return F('leggi',{cosa:'assegnazione.dove'});return T('In zona 2 ci sono '+z('10','2')+' libere. Altrimenti a prua, in zona 4, ne ha 8.');};});
const chat=async(frase,modo)=>p.evaluate(async([f,m])=>{GF.modo=m;GF.n=0;const n0=CH.length;$('#t').value=f;await manda();for(let i=0;i<40&&CH.slice(n0).some(x=>/● ● ●/.test(x.testo||''));i++)await pausa(100);
 const out=CH.slice(n0).filter(x=>x.k==='cap').map(x=>String(x.testo||'').replace(/<[^>]+>/g,'')).join(' | ');const sys=GF.body[0]?GF.body[0].systemInstruction.parts[0].text:'';const tools=GF.body[0]?GF.body[0].tools[0].functionDeclarations.map(d=>d.name).join(','):'';
 return {out,giri:GF.n,schermo:/# SCHERMO ADESSO[\s\S]*MVZ 3 \(prua\)/.test(sys),tools,storia:JSON.stringify(STORIA.slice(-3)).slice(0,4000)};},[frase,modo]);
let r=await chat('dove conviene andare adesso?','inventa');console.log('chat · inventa:',r.out,'· giri',r.giri,'· schermo nel prompt',r.schermo,'· strumenti',r.tools);
if(/zona 4|\b8\b/.test(r.out))ko('è uscita l\'invenzione');if(r.giri!==3)ko('giri attesi 3 (strumento, bozza, rifatta)',r.giri);if(!r.schermo)ko('manca lo SCHERMO ADESSO nel prompt');if(r.tools!=='fai,leggi')ko('strumenti',r.tools);if(/zona 4|CONTROLLORE/.test(r.storia))ko('la storia tiene la bozza inventata');
r=await chat('e adesso dove vado?','correggi');console.log('chat · corretta al secondo giro:',r.out,'· giri',r.giri);if(!/zona 3/.test(r.out)||/zona 4/.test(r.out))ko('correzione non uscita');
r=await chat('cosa conviene?','onesto');console.log('chat · vera:',r.out,'· giri',r.giri);if(r.giri!==2||!/zona 3/.test(r.out))ko('la risposta vera non è passata');
r=await chat('portami avanti','semplice');console.log('chat · azione semplice (dice l\'app):',r.out,'· giri',r.giri);if(r.giri!==1||/77/.test(r.out)||!/MVZ 3|zona 3/i.test(r.out))ko('azione semplice');
r=await chat('dove ci sono più cabine?','piu');console.log('chat · «dove ci sono più cabine»:',r.out,'· giri',r.giri);if(/DK 12|ne ha 99/.test(r.out))ko('invenzione su più cabine uscita');
r=await chat('zona 4','inventa');console.log('lettore locale · «zona 4» sul DK 10:',r.out,'· giri AI',r.giri);if(r.giri!==0||!/non c/.test(r.out))ko('zona 4 doveva farla l\'app senza AI');
r=await chat('apri rapportino 6 3','inventa');console.log('lettore locale · «apri rapportino 6 3»: giri AI',r.giri);if(r.giri!==0)ko('apri rapportino è andato a Gemini');
await p.evaluate(()=>{if(ASSFS)assFs(CH.find(x=>x.id===ASSFS),false);apriSheet(null);});

/* 5) chiamata: la frase passa da lettore, Gemini, controllore */
const ch=await p.evaluate(async()=>{GF.modo='inventa';const m=assAperta()||(assApri({pid:'op2',lav:'fru'}),assAperta());assAzione(m,'ponte',{ponte:'10',zona:'2'});
 VS={modo:'chiamata',fare:[],coda:[],vuoti:0,t0:Date.now(),st:'riposo',occ:false,muto:false,tu:''};let a,b;try{a=await vsFrase('dove conviene andare?');b=await vsFrase('zona 4');}finally{VS=null;}return {a:a.dire,b:b.dire,live:liveOk()};});
console.log('chiamata · inventa:',ch.a,'· «zona 4»:',ch.b,'· veloce (Live) di base:',ch.live);if(/zona 4|\b8\b/.test(ch.a))ko('in chiamata è uscita l\'invenzione');if(!/non c/.test(ch.b))ko('zona 4 in chiamata');if(!ch.live)ko('Live acceso di base (v0.16: sì, per tutti)');
const lv=await p.evaluate(()=>{const s=lvSys();return {q:/SCHERMO ADESSO/.test(s),old:/scheda_assegnazione/.test(s)};});if(!lv.q||lv.old)ko('istruzioni della chiamata veloce',JSON.stringify(lv));

/* frasi 👎 del registro e corpus t39: niente errori, niente invenzioni */
const neg=await p.evaluate(async()=>{GF.modo='inventa';REG.push({t:Date.now(),q:'mettimi tutto a prua',come:'ai',ko:true});const F=REG.filter(x=>x.ko).map(x=>x.q);const out=[];for(const f of F){const n0=CH.length;$('#t').value=f;await manda();for(let i=0;i<40&&CH.slice(n0).some(x=>/● ● ●/.test(x.testo||''));i++)await pausa(100);out.push(CH.slice(n0).filter(x=>x.k==='cap').map(x=>String(x.testo||'')).join(' '));}return out;});
neg.forEach(o=>{if(/zona 4|\b8\b/.test(o))ko('frase 👎: invenzione uscita',o);});console.log('frasi 👎 del registro:',neg.length,'senza invenzioni');
const corp=await p.evaluate(async()=>{localStorage.removeItem('cant-gem');if(ASSFS)assFs(CH.find(x=>x.id===ASSFS),false);CH=[];disegnaTutto();let n=0;for(const f of ANCORPUS){const n0=CH.length;$('#t').value=f;await manda();await pausa(150);if(CH.length>n0)n++;}if(RIU)eseguiPre({f:'riu',on:false},'');return n;});
console.log(`corpus t39: ${corp}/33 con risposta (la classifica esatta la fa t39)`);if(corp<33)ko('corpus',corp);

/* pagina 🧠 Anima e cervello */
const pg=await p.evaluate(()=>{apriSheet('imp');const voce=!!document.querySelector('#shC [data-k="anima"]');apriSheet('anima');const t=$('#shC').textContent;const sez=[...document.querySelectorAll('#shC details.ans')].length;
 document.querySelector('#shC details.ans summary').click();const aperta=document.querySelector('#shC details.ans').open;
 const C1=cervCarica(JSON.stringify({formato:'cantiere-cervello',sin:[['a prua','zona prua'],['x','<script>']],regole:['niente lavori sotto tensione','function(){}'],frasi:{assegnazione:['mettimi a prua'],zzz:['x']}}));
 const sinOk=anSin('a prua')==='zona prua';const f=cervFile();const ok2=!JSON.stringify(f).includes('script')&&!JSON.stringify(f).includes('function');const c=costituzione('ciao');apriSheet(null);
 return {voce,sez,aperta,senzaChiave:!/AIza|cant-gem/.test(JSON.stringify(f)),sin:C1.sin.length,reg:C1.regole.length,sinOk,ok2,regola:/niente lavori sotto tensione/.test(c),lung:c.length,funz:/# FUNZIONI/.test(c)};});
console.log('pagina anima:',JSON.stringify(pg));if(!pg.voce||pg.sez<7||!pg.aperta||!pg.sinOk||!pg.ok2||pg.sin!==1||pg.reg!==1||!pg.regola||!pg.funz||!pg.senzaChiave)ko('pagina o cervello',JSON.stringify(pg));
await p.evaluate(()=>{apriSheet('anima');});await p.waitForTimeout(300);await p.screenshot({path:'an1.png'});
await p.evaluate(()=>{document.querySelectorAll('#shC details.ans').forEach((d,i)=>{if(i<2)ANAP[d.dataset.ans]=1;});disegnaSheet();});await p.waitForTimeout(300);await p.screenshot({path:'an2.png'});
console.log(errs.join('\n'));console.log(KO?`BANCO: ${KO} ERRORI`:'BANCO: 0 ERRORI');await b.close();process.exit(KO?1:0);})();
