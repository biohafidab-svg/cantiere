/* t44 · v0.16.0: assegnazione in una schermata, segna del capo, PDF con le ruote, temi, Capitano (ponte/zona, «Confermo?») */
const {chromium}=require('playwright');const fs=require('fs');
const PROG=process.env.PROG||'/home/claude/an/piatt/progetto-C6322.json',SH=process.env.SHOT||'';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:820},hasTouch:true});
const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
await p.goto('file://'+process.cwd()+'/c.html');await p.waitForTimeout(500);
await p.click('text=Sono il capo');const ins=await p.$$('#start input');await ins[0].fill('PROVA');await ins[1].fill('Hafid Test');await ins[2].fill('1234');await p.click('#start >> text=Crea');await p.waitForTimeout(600);
await p.evaluate(t=>importa(leggiPacchetto(t,'x.json')),fs.readFileSync(PROG,'utf8'));await p.waitForTimeout(800);
let KO=0;const ko=(...a)=>{KO++;console.log('KO',...a);};const ok=(c,...a)=>{if(!c)ko(...a);};
await p.evaluate(()=>{DB.st=DB.st||{};DB.ass=DB.ass||{};DB.pers.op1={nome:'Noor Test',ruolo:'op',mansioni:['fru']};DB.pers.op2={nome:'Giovanni Test',ruolo:'op',mansioni:['fru']};
 const A=(n,p)=>{DB.ass[ku(n)]=Object.assign(DB.ass[ku(n)]||{},{fru:p});};['7031','7033','7034','7036'].forEach(n=>A(n,'op1'));['7037','7038'].forEach(n=>A(n,'op2'));
 (DB.st[ku('7041')]=DB.st[ku('7041')]||{}).fru={s:'fatta',chi:'op1',conf:1,t:Date.now()};IDXv=null;});
/* temi */
const t0=await p.evaluate(()=>({tema:ASP.tema,cls:document.documentElement.className,vg:PREF.vg,lv:PREF.lvF}));console.log('di base:',JSON.stringify(t0));
ok(t0.tema==='vetro'&&/t-vetro/.test(t0.cls)&&/tsf/.test(t0.cls),'tema vetro di base');ok(t0.vg===true&&t0.lv===true,'voce Gemini di base');
for(const t of ['oceano','petrolio','cemento','carta','sabbia','led','vetro']){const r=await p.evaluate(t=>{ASP.tema=t;aspApplica();return {c:document.documentElement.className,g:eGiorno(),bg:getComputedStyle(document.documentElement).getPropertyValue('--bg').trim()};},t);
 ok(t==='led'?!/tsf/.test(r.c):/t-/.test(r.c),'tema',t);ok(['cemento','carta','sabbia'].includes(t)===r.g,'giorno',t,r.g);}
const tb=await p.evaluate(async()=>{const r={};DB.cfg=Object.assign({},DB.cfg||{},{tema:'petrolio'});ASP.temaMio=0;v6Segui();r.segue=ASP.tema;
 ASP.temaMio=1;ASP.tema='sabbia';DB.cfg.tema='oceano';v6Segui();r.mio=ASP.tema;ASP.temaMio=0;v6Segui();r.torna=ASP.tema;r.capo=/data-tb="carta"/.test(aspHTML());DB.cfg.tema='vetro';v6Segui();return r;});
console.log('tema di base:',JSON.stringify(tb));ok(tb.segue==='petrolio'&&tb.mio==='sabbia'&&tb.torna==='oceano'&&tb.capo,'tema di base del capo');
if(process.env.TEMA)await p.evaluate(t=>{ASP.tema=t;aspApplica();},process.env.TEMA);
const asp=await p.evaluate(()=>aspHTML());ok(/v6tm/.test(asp)&&/data-at="petrolio"/.test(asp)&&/Vetro/.test(asp),'pannello temi');
/* Capitano: parole */
const cz=await p.evaluate(()=>[v6Chiaro('Al DK 8 MVZ 2 ci sono 12 libere.'),v6Chiaro('DK8: 3 cabine libere'),senzaChiusura('Ho preparato la scheda per Noor con 4 cabine. Confermo?'),senzaChiusura('Fatto per il ponte 8. Procedo con il 9?'),/mai le sigle/.test(costituzione('ciao'))]);
console.log('parole:',JSON.stringify(cz));ok(cz[0]==='Al ponte 8 zona 2 ci sono 12 da fare.','ponte/zona',cz[0]);ok(/^Ponte 8: 3 cabine da fare/.test(cz[1]),'maiuscola',cz[1]);ok(cz[2]==='Ho preparato la scheda per Noor con 4 cabine.','Confermo?');ok(cz[3]==='Fatto per il ponte 8.','Procedo?');ok(cz[4],'regola nel prompt');
const cp=await p.evaluate(()=>{cap('Al DK 7 MVZ 3 restano 5 libere.');return CH[CH.length-1].testo;});ok(cp==='Al ponte 7 zona 3 restano 5 da fare.','chat',cp);
/* Assegnazione */
await p.evaluate(()=>{CH=[];disegnaTutto();assApri({pid:'op1',lav:'fru',f:{l1:['7']}});});await p.waitForTimeout(400);
let a=await p.evaluate(()=>{const m=assAperta(),el=document.querySelector(`[data-m="${m.id}"] .v6a`);return {np:m.card.np,nz:m.card.nz,zone:el.querySelectorAll('.v6g').length,celle:el.querySelectorAll('.v6g .nc').length,r2:el.querySelectorAll('.v6r2 button').length,ruota:!!el.querySelector('.whs'),pb:(el.querySelector('.v6pb')||{}).textContent,dafare:/da fare/.test(el.textContent),libere:/libere/i.test(el.textContent)};});
console.log('assegnazione:',JSON.stringify(a));ok(a.zone===1&&a.celle>4,'una zona sola');ok(!a.ruota,'niente ruota');ok(/Noor/.test(a.pb),'persona in alto');ok(a.dafare&&!a.libere,'da fare / libere');
const mia=await p.evaluate(()=>{const m=assAperta();nvPonte(m,'7',1);nvZona(m,nvZone('7').find(z=>nvUn(m.card,'7',z).includes('7031')),true);return [...document.querySelectorAll('.v6g .nc')].filter(x=>x.classList.contains('mia')).map(x=>x.dataset.v);});ok(mia.includes('7031'),'cabine sue respirano',mia);
const al=await p.evaluate(()=>{const m=assAperta();return [...document.querySelectorAll('.v6g .nc.al')].map(x=>x.dataset.v+':'+x.querySelector('small').textContent);});console.log('di altri:',al.join(' '));
const libera=await p.evaluate(()=>{const m=assAperta();m.card.unita=[];nvAgg(m);return [...document.querySelectorAll('.v6g .nc')].find(x=>nvLib(m.card,x.dataset.v)).dataset.v;});
await p.click(`.v6g .nc[data-v="${libera}"]`);await p.waitForTimeout(150);
const vola=await p.evaluate(()=>!!document.querySelector('.v6vola'));ok(vola,'la cabina vola verso la persona');await p.waitForTimeout(600);
a=await p.evaluate(v=>{const m=assAperta();return {u:m.card.unita,g:document.querySelector(`.v6g .nc[data-v="${v}"]`).classList.contains('g'),em:document.querySelector('.v6pb em').textContent,prende:document.querySelector('.v6pb').classList.contains('prende'),piede:document.querySelector('.nvft').textContent};},libera);
console.log('scelta:',JSON.stringify(a));ok(a.u.includes(libera)&&a.g&&a.em==='+1','scelta segnata');ok(a.prende,'persona prende');
/* lato intero */
const lt=await p.evaluate(()=>{const m=assAperta(),r=v6Lato(m,1);return {r,n:m.card.unita.length};});console.log('lato:',JSON.stringify(lt));ok(lt.r.n>0&&lt.n>1,'prendi lato');
/* ↑ ↓ zona col dito (mouse) */
const z0=await p.evaluate(()=>assAperta().card.nz);const bx=await p.$eval('.v6a .nvw',e=>{const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2,sh:e.scrollHeight,ch:e.clientHeight};});
await p.mouse.move(bx.x,bx.y);await p.mouse.down();await p.mouse.move(bx.x,bx.y+120,{steps:5});await p.mouse.up();await p.waitForTimeout(300);
const z1=await p.evaluate(()=>assAperta().card.nz);console.log('zona col dito:',z0,'→',z1,'(alta',bx.sh,'vista',bx.ch,')');ok(z1!==z0||bx.sh>bx.ch+2,'zona su/giù');
/* tutto schermo */
await p.evaluate(()=>{const m=assAperta();assFs(m,true);});await p.waitForTimeout(300);
const fs1=await p.evaluate(()=>{const e=document.querySelector('#assfs .v6a .nvbo');const r=e.getBoundingClientRect();return {h:Math.round(r.height),bottom:Math.round(document.querySelector('#assfs .nvft').getBoundingClientRect().bottom),vh:innerHeight};});
console.log('tutto schermo:',JSON.stringify(fs1));ok(fs1.bottom<=fs1.vh+2,'piede dentro lo schermo');
if(SH)await p.screenshot({path:SH+'-ass.png'});
/* tendina mansione e persona */
await p.click('#assfs .v6pb');await p.waitForTimeout(200);let dd=await p.evaluate(()=>[...document.querySelectorAll('#assfs .v6dd button')].map(x=>x.textContent).join('|'));ok(/Giovanni/.test(dd),'tendina persone',dd);
await p.click('#assfs .v6dd [data-v="op2"]');await p.waitForTimeout(300);ok(await p.evaluate(()=>assAperta().card.pid==='op2'),'cambia persona');
await p.evaluate(()=>{const m=assAperta();const L=nvUn(m.card,m.card.np,m.card.nz).filter(n=>nvLib(m.card,n)).slice(0,2);m.card.unita=L;nvAgg(m);});
await p.click('#assfs .nvft .ok');await p.waitForTimeout(400);
const fat=await p.evaluate(()=>{const m=[...CH].reverse().find(x=>x.card&&x.card.tipo==='ass');return {s:m.card.stato,h:document.querySelector(`[data-m="${m.id}"]`).innerHTML};});
ok(fat.s==='fatto'&&/v6ok/.test(fat.h)&&/anim/.test(fat.h)&&/a Giovanni/.test(fat.h),'nome verde dopo l\'assegnazione');
/* SEGNA */
await p.evaluate(()=>{segApri({pid:'op1',lav:'fru'});});await p.waitForTimeout(400);
let s=await p.evaluate(()=>{const m=segAperta();return {fs:ASSFS===m.id,np:m.card.np,nz:m.card.nz,mie:[...document.querySelectorAll('#assfs .v6g .nc.mia')].map(x=>x.dataset.v),testa:document.querySelector('#assfs .v6r3').textContent};});
console.log('segna:',JSON.stringify(s));ok(s.fs&&s.mie.length,'segna aperto con le sue');
const n1=s.mie[0];await p.click(`#assfs .v6g .nc[data-v="${n1}"]`);await p.waitForTimeout(200);
ok(await p.evaluate(n=>segAperta().card.seg[n]==='ok'&&document.querySelector(`#assfs .nc[data-v="${n}"]`).classList.contains('sg'),n1),'tocca = fatta');
const n2=s.mie[1];if(n2){await p.evaluate(n=>{const m=segAperta();segProblema(m,n);},n2);await p.click('#v6pr .v6pz button');await p.fill('#v6nota','manca placca');await p.click('#v6pr [data-pzs]');await p.waitForTimeout(150);
 const g=await p.evaluate(n=>segAperta().card.seg[n],n2);ok(/manca placca/.test(g),'tieni premuto = cosa manca',g);}
const altro=await p.evaluate(()=>{const m=segAperta();return [...document.querySelectorAll('#assfs .v6g .nc.al')].map(x=>x.dataset.v)[0]||null;});
if(altro){await p.click(`#assfs .v6g .nc[data-v="${altro}"]`);ok(await p.evaluate(n=>!segAperta().card.seg[n],altro),'non segna quelle di un altro');}
if(SH)await p.screenshot({path:SH+'-segna.png'});
const sal=await p.evaluate(()=>{const m=segAperta(),S=Object.assign({},m.card.seg);const o=fai;let U=null;fai=(t,u,x)=>{U=u;return o(t,u,x);};v6MandaPer(m);fai=o;return {S,U,st:m.card.stato,fs:ASSFS};});
const ks=Object.keys(sal.U||{});console.log('segna salva:',ks.join(' '));const stk=ks.find(k=>k.startsWith('st/'));
ok(sal.st==='fatto'&&!sal.fs,'salvato e chiuso');ok(stk&&sal.U[stk].chi==='op1'&&sal.U[stk].conf===1&&sal.U[stk].da,'scritto per l\'operaio, confermato, segnato da capo');ok(ks.some(k=>k.startsWith('rap/op1/')),'rapportino dell\'operaio');
/* Capitano: segna */
const an=await p.evaluate(()=>{const r=[];const F=(k,d)=>{const x=ANIMA.trova(k,'fai');return x?String((x.a.fai(d||{},'')||'')):'manca '+k;};
 r.push(F('segna.apri',{persona:'Noor',lavoro:'frutti'}));r.push(F('segna.lato',{lato:'sinistra'}));r.push(F('segna.annulla'));r.push(F('segna.cabine',{unita:['7031','9999'],stato:'fatta'}));r.push(F('schermo.riduci'));r.push(F('schermo.fissa'));r.push(F('schermo.tutto'));return r;});
console.log('Capitano segna/schermo:',JSON.stringify(an));ok(/Segna aperto/.test(an[0]),'segna.apri');ok(/9999 non esiste/.test(an[3]),'segna.cabine controlla');ok(/Ridotta|già/.test(an[4]),'riduci');ok(/Fissata/.test(an[5]),'fissa');ok(/tutto schermo/i.test(an[6]),'tutto');
const at=await p.evaluate(()=>{const F=(k,d)=>String(ANIMA.trova(k,'fai').a.fai(d||{},''));return [F('aspetto.metti',{nome:'carta tecnica'}),ASP.tema,F('aspetto.base',{nome:'petrolio'}),(DB.cfg||{}).tema,F('aspetto.segui'),ASP.tema];});
console.log('Capitano tema:',JSON.stringify(at));ok(at[1]==='carta'&&at[3]==='petrolio'&&at[5]==='petrolio','Capitano cambia tema');
await p.evaluate(()=>{DB.cfg.tema='vetro';v6Segui();});
const senza=await p.evaluate(()=>ANIMA.senza());ok(!senza.length,'funzioni senza blocco',senza.join(','));
/* PDF con le ruote */
await p.evaluate(()=>{assFs(segAperta(),false);v6PdfApri({l1:['7']});});await p.waitForTimeout(400);
let d=await p.evaluate(()=>({on:document.getElementById('v6pdf').className,pv:!!document.querySelector('#v6pdf .v6pv svg'),ch:document.querySelector('#v6pdf .v6ch').textContent}));console.log('pdf:',JSON.stringify(d));ok(/on/.test(d.on)&&d.pv,'pdf a tutto schermo');ok(/ponte 7|Ponte 7|DK 7/.test(d.ch),'chip filtro');
const pv0=await p.$eval('#v6pdf .v6pv',e=>e.getBoundingClientRect().top);
await p.click('#v6pdf [data-dx2="ruote"]');await p.waitForTimeout(300);const pv1=await p.$eval('#v6pdf .v6pv',e=>e.getBoundingClientRect().top);ok(Math.abs(pv1-pv0)<2,'il PDF non si sposta',pv0,pv1);
const ru=await p.evaluate(()=>[...document.querySelectorAll('#v6pdf .sc')].map(x=>x.dataset.r).join(','));console.log('ruote:',ru);ok(/lav,l1,l2,op,st/.test(ru)&&/stile,elenco/.test(ru)&&/or/.test(ru),'ruote');
if(SH)await p.screenshot({path:SH+'-pdf.png'});
/* scorri la ruota del ponte → sceglie 8 */
await p.evaluate(()=>{const sc=document.querySelector('#v6pdf .sc[data-r="l1"]'),i=[...sc.children].findIndex(x=>x.dataset.rv==='8');sc.scrollTop=i*32;sc.dispatchEvent(new Event('scroll'));});await p.waitForTimeout(500);
ok(await p.evaluate(()=>JSON.stringify(FG.l1)==='["8"]'),'ruota sceglie',await p.evaluate(()=>JSON.stringify(FG.l1)));
/* tieni premuto il 9 → due valori */
const b9=await p.$('#v6pdf .sc[data-r="l1"] [data-rv="9"]');await b9.scrollIntoViewIfNeeded().catch(()=>{});const bb=await b9.boundingBox();
await p.evaluate(()=>{const b=document.querySelector('#v6pdf .sc[data-r="l1"] [data-rv="9"]');b.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));});await p.waitForTimeout(600);await p.evaluate(()=>document.querySelector('#v6pdf').dispatchEvent(new PointerEvent('pointerup',{bubbles:true})));
ok(await p.evaluate(()=>arr(FG.l1).map(String).sort().join()==='8,9'),'tieni premuto = due valori',await p.evaluate(()=>JSON.stringify(FG.l1)));
/* Capitano: documento.scegli */
const ds=await p.evaluate(()=>{const x=ANIMA.trova('documento.scegli','fai');return String(x.a.fai({foglio:'orizzontale',elenco:'griglia'},''));});console.log('doc.scegli:',ds);ok(await p.evaluate(()=>DOCC.or==='o'&&DOCC.elenco==='gri'),'documento.scegli');
await p.click('#v6pdf [data-dx2="chiudi"]');await p.waitForTimeout(200);ok(await p.evaluate(()=>!/on/.test(document.getElementById('v6pdf').className)),'chiude il pdf');
/* menu: capo → Segna fatte */
const mn=await p.evaluate(()=>SH.menu()[1]);ok(/Segna fatte/.test(mn),'menu Segna fatte');
console.log(errs.length?errs.join('\n'):'nessun errore pagina');if(errs.length)KO++;
console.log(KO?'KO '+KO:'TUTTO OK');await b.close();process.exit(KO?1:0);})();
