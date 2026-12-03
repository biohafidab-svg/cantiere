/* Cantiere · Capitano — PRESENTAZIONE DELLA RIUNIONE (v0.13.0)
   Si carica solo quando parte la modalità riunione: gli operai non la scaricano mai.
   I numeri li calcola l'app con le sue funzioni (statoU, st, blocchiEsterni, mdTutte…): gli stessi del grafico, del PDF e di «conta».
   Regole: «fatta» = solo confermata · le ditte esterne non entrano nelle medie · le mancanze delle ditte (~) non sono cabine. */
(function(){'use strict';
const W=window,RP=W.RIUP={};
const $p=q=>document.querySelector('#pres '+q);
const clona=o=>JSON.parse(JSON.stringify(o));
const pid=()=>(DNA()||{}).id||'x';
/* ---------------- impostazioni: profili salvati (vanno sul server con le preferenze) ---------------- */
const PARTI=[['sit','Situazione'],['pz','Ponti e zone'],['lav','Avanzamento dei lavori'],['ditte','Ditte esterne'],['prob','Problemi aperti'],['ritmo','Ritmo e stima'],['ob','Obiettivi'],['msg','Messaggio del capo']];
const STILI=[['led','LED'],['uff','Ufficio'],['pla','Plancia'],['cin','Cinema']];
const BASE={vel:'svelta',stile:'led',durata:'normale',av:'auto',lin:'it',sub:1,nomi:1,ordine:PARTI.map(p=>p[0]),on:{sit:1,pz:1,lav:1,ditte:1,prob:1,ritmo:1,ob:1,msg:0},noLav:[],pr:{finire:1,conf:1,ditte:1},parole:[],ponti:[],msg:''};
function R0(){const P=PREF.riup||(PREF.riup={});if(!P.prof){P.prof={capi:Object.assign(clona(BASE),{nome:'Capi'}),comm:Object.assign(clona(BASE),{nome:'Committente',stile:'uff',nomi:0,pr:{finire:1,conf:0,ditte:1}}),squadra:Object.assign(clona(BASE),{nome:'Squadra',durata:'breve',on:Object.assign(clona(BASE.on),{ditte:0,ob:1})})};P.att='capi';}
 if(!P.prof[P.att])P.att=Object.keys(P.prof)[0];const c=P.prof[P.att];for(const k of Object.keys(BASE))if(c[k]===undefined)c[k]=clona(BASE[k]);for(const k of PARTI.map(p=>p[0]))if(!c.ordine.includes(k))c.ordine.push(k);return P;}
const CF=()=>{const P=R0();return P.prof[P.att];};
const salva=()=>{try{salvaPREF();}catch(e){}};
const OB=()=>{const o=PREF.riuob||(PREF.riuob={});return o[pid()]||(o[pid()]=[]);};
const SNAP=()=>(PREF.riusnap||{})[pid()]||null;
/* ---------------- parole nelle due lingue ---------------- */
const EN=()=>CF().lin==='en';const tx=(it,en)=>EN()?en:it;
const perc=v=>EN()?v+' percent':v+' per cento';
const al=v=>EN()?'':(+v===0?'allo ':/^(8|11|8\d)$/.test(String(v))?'all\'':'al ');
const art=v=>/^(8|11|8\d)$/.test(String(v))?'L\'':'Il ';
const MESI=['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'],MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
const quando=t=>{const d=new Date(t),g=d.getDate(),p=g<=10?tx('inizio','early'):g<=20?tx('metà','mid'):tx('fine','late');return EN()?`${p} ${MON[d.getMonth()]}`:`${p} ${MESI[d.getMonth()]}`;};
const L1=()=>DNA().livelli[0]||{},L2=()=>DNA().livelli[1]||null,b1=()=>L1().breve||L1().nome||'',b2=()=>{const l=L2();return l?(l.breve||l.nome):'';};
/* ---------------- I NUMERI (solo dall'app) ---------------- */
function dati(c){c=c||CF();const d=DNA(),LL=LAVN().filter(l=>!c.noLav.includes(l.id)),ids=LL.map(l=>l.id);
 const rows=d.elenco.filter(r=>!c.ponti.length||c.ponti.includes(String(r[1])));
 const F=(n,l)=>statoU(n,l)==='fatta';
 const pc=(R,I)=>{I=I||ids;if(!R.length||!I.length)return 0;let k=0;for(const r of R)for(const l of I)if(F(String(r[0]),l))k++;return Math.round(k/(R.length*I.length)*100);};
 const fin=rows.filter(r=>ids.length&&ids.every(l=>F(String(r[0]),l))).length;
 /* ritmo: lavori confermati per settimana (ultime 4), solo lavori nostri e mostrati */
 const g0=new Date();g0.setHours(0,0,0,0);const T0=+g0+864e5,sett=[0,0,0,0];let tot=0;
 for(const r of rows){const n=String(r[0]);for(const l of ids){if(!F(n,l))continue;tot++;const s=st(n,l);if(!s||!s.t)continue;const w=Math.floor((T0-s.t)/(7*864e5));if(w>=0&&w<4)sett[w]++;}}
 const resto=rows.length*ids.length-tot,rate=sett[0]/7;let stima=null;if(resto<=0)stima={fatto:1};else if(rate>0){const g=Math.ceil(resto/rate);stima={t:+g0+g*864e5,g};}
 /* ponti e zone */
 const P1=[...new Set(rows.map(r=>String(r[1])))].sort(natur),P2=L2()?[...new Set(rows.map(r=>String(r[2]??'')))].sort(natur):[''];
 const celle=[];for(const a of P1)for(const z of P2){const R=rows.filter(r=>String(r[1])===a&&String(r[2]??'')===z);if(R.length)celle.push({p:a,z,v:pc(R),n:R.length});}
 const ponti=P1.map(a=>({p:a,v:pc(rows.filter(r=>String(r[1])===a))}));
 /* lavori e blocchi delle ditte */
 const BE=blocchiEsterni(rows);
 const lav=LL.map(l=>{const b=BE.filter(o=>o.lav===l.id);return {id:l.id,nome:l.nome,v:pc(rows,[l.id]),fermi:b.reduce((q,o)=>q+o.n,0),dove:[...new Set(b.flatMap(o=>Object.keys(o.dove)))].sort(natur),est:[...new Set(b.map(o=>lavNome(o.est)))]};});
 /* problemi (le parole escluse non si contano e non si dicono) */
 const via=t=>c.parole.some(w=>w&&norm(String(t||'')).includes(norm(w)));
 const manca=[];let attesa=0;for(const r of rows){const n=String(r[0]);for(const l of ids){const k=statoU(n,l);if(k==='attesa')attesa++;if(k==='manca'){const s=st(n,l)||{};if(!via(s.nota))manca.push({n,l,nota:String(s.nota||'').trim(),p:String(r[1]),z:String(r[2]??'')});}}}
 const set=new Set(rows.map(r=>String(r[0])));
 const ditte=DITTE().map(D=>{const pz=mdTutte({},D).filter(x=>set.has(x.n)&&!via(x.p));const est=d.lavori.find(l=>l.est&&l.nome===D);const bl=est?BE.filter(o=>o.est===est.id):[];
  return {D,pz:pz.length,pezzi:[...new Set(pz.map(x=>x.p))].slice(0,4),bl:bl.map(o=>({lav:lavNome(o.lav),n:o.n,dove:Object.keys(o.dove).sort(natur)}))};}).filter(x=>x.pz||x.bl.length);
 /* obiettivi */
 const ob=OB().map(o=>{const R=d.elenco.filter(r=>(!o.p||String(r[1])===String(o.p))&&(!o.z||String(r[2]??'')===String(o.z)));if(!R.length||!LAV(o.lav))return null;
  const fatte=R.filter(r=>F(String(r[0]),o.lav)).length,manc=R.length-fatte;let w=0;for(const r of R){const s=st(String(r[0]),o.lav);if(s&&s.s==='fatta'&&s.conf&&s.t>=T0-7*864e5)w++;}
  const gg=Math.max(0,Math.ceil((new Date(o.entro+'T23:59').getTime()-Date.now())/864e5)),serve=gg?manc/gg:manc,ora=w/7;
  return {o,v:Math.round(fatte/R.length*100),manc,gg,serve:Math.ceil(serve*10)/10,ora:Math.round(ora*10)/10,ok:!manc?'fatto':ora>=serve?'tempo':'rischio',dove:[o.p?b1()+' '+o.p:'',o.z?b2()+' '+o.z:''].filter(Boolean).join(' · ')||tx('tutta la nave','whole ship')};}).filter(Boolean);
 const med=pc(rows);
 return {rows,ids,LL,n:rows.length,fin,finP:rows.length?Math.round(fin/rows.length*100):0,med,sett,stima,P1,P2,celle,ponti,lav,manca,attesa,ditte,ob,pc,snap:SNAP()};}
RP.dati=dati;
/* ---------------- le schermate ---------------- */
const col=v=>`color-mix(in srgb,${v>=80?'#46d37e':v>=50?'#5b8cff':'#f5a524'} ${18+v*.5}%,transparent)`;
const freccia=(v,v0)=>v0==null?'':v>v0?` <span class="up">▲ +${v-v0}</span>`:v<v0?` <span class="dn">▼ ${v-v0}</span>`:' <span class="eq">=</span>';
const fdet=(v,v0)=>v0==null||v===v0?'':EN()?` (${v>v0?'+':''}${v-v0} since the last meeting)`:` (${v>v0?'+':''}${v-v0} dall'ultima riunione)`;
function tabPz(D,evid){const P2=D.P2;let h=`<table class="pz"><tr><th></th>${P2.map(z=>`<th>${esc((b2()+' '+z).trim())}</th>`).join('')}</tr>`;
 for(const a of D.P1){h+=`<tr><td class="l">${esc(b1()+' '+a)}</td>`;for(const z of P2){const c=D.celle.find(x=>x.p===a&&x.z===z);h+=c?`<td class="c fx" data-f="0" data-k="${esc(a+'_'+z)}" style="background:${col(c.v)}">${c.v}%</td>`:'<td class="c vu">—</td>';}h+='</tr>';}return h+'</table>';}
function kpi(D,c){const S=D.snap,K=[[D.finP,'%',tx('cabine finite del tutto','cabins fully finished'),'#46d37e',S&&S.fin],[D.med,'%',tx('media dei lavori','average of the works'),'#5b8cff',S&&S.med],[D.sett[0],'',tx(`lavori fatti in 7 giorni (prima: ${D.sett[1]})`,`works done in 7 days (before: ${D.sett[1]})`),'#f5a524',null]];
 if(c.stile==='pla')return `<div class="gg">${K.map((k,i)=>`<div class="ga fx" data-f="${i+1}"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="48" fill="none" stroke="#163a5e" stroke-width="10"/><circle class="gc" cx="60" cy="60" r="48" fill="none" stroke="${k[3]}" stroke-width="10" stroke-linecap="round" transform="rotate(-90 60 60)" stroke-dasharray="301.6" stroke-dashoffset="301.6" data-g="${k[1]?k[0]:Math.min(100,k[0]/Math.max(1,D.sett[1],k[0])*100)}"/><text x="60" y="66" text-anchor="middle" font-size="22" font-weight="700" fill="#e6f4ff"><tspan class="cnt" data-n="${k[0]}">0</tspan>${k[1]}</text></svg><small>${esc(k[2])}${freccia(k[0],k[4])}</small></div>`).join('')}</div>`;
 return K.map((k,i)=>`<div class="kpi fx" data-f="${i+1}"><b class="cnt" data-n="${k[0]}">0</b><b>${k[1]}</b>${freccia(k[0],k[4])}<small>${esc(k[2])}</small>${k[1]?`<div class="rbar"><i style="background:${k[3]}" data-w="${k[0]}"></i></div>`:''}</div>`).join('');}
function schermate(){const c=CF(),D=dati(c),S=[],dur=c.durata,brv=dur==='breve',det=dur==='dettagliata',un=uPlur().toLowerCase();
 const parte={
  sit:()=>({k:tx('SITUAZIONE','STATUS'),t:tx('Dove siamo','Where we are'),h:kpi(D,c),f:[tx('Situazione generale.','General status.'),
   D.fin?tx(`${art(D.finP)}${perc(D.finP)} delle ${un} è finito del tutto: ${D.fin} su ${D.n}${fdet(D.finP,D.snap&&D.snap.fin)}.`,`${perc(D.finP)} of the cabins are fully finished: ${D.fin} of ${D.n}${fdet(D.finP,D.snap&&D.snap.fin)}.`):tx(`Nessuna delle ${D.n} ${un} è ancora finita del tutto.`,`None of the ${D.n} cabins is fully finished yet.`),
   tx(`In media i lavori sono ${al(D.med)}${perc(D.med)}.`,`On average the works are at ${perc(D.med)}.`),
   ...(brv?[]:[tx(`Negli ultimi 7 giorni ${D.sett[0]} lavori fatti e confermati; la settimana prima ${D.sett[1]}.`,`In the last 7 days ${D.sett[0]} works done and confirmed; the week before ${D.sett[1]}.`)])]}),
  pz:()=>{if(!D.celle.length)return null;const v=D.celle.slice().sort((a,b)=>b.v-a.v),a=v[0],z=v[v.length-1],dz=x=>tx(`${L1().nome.toLowerCase()} ${x.p}${L2()?', '+L2().nome.toLowerCase()+' '+x.z:''}`,`deck ${x.p}${L2()?', zone '+x.z:''}`);
   const f=[tx(`${L1().plurale||'Ponti'} e ${(L2()&&L2().plurale||'zone').toLowerCase()}.`,'Decks and zones.'),tx(`Il più avanti è ${dz(a)}, ${al(a.v)}${perc(a.v)}.`,`The most advanced is ${dz(a)}, at ${perc(a.v)}.`)];
   if(a!==z)f.push(tx(`Il più indietro è ${dz(z)}, ${al(z.v)}${perc(z.v)}.`,`The furthest behind is ${dz(z)}, at ${perc(z.v)}.`));
   if(det)f.push(...D.ponti.map(p=>tx(`${L1().nome} ${p.p}: ${perc(p.v)}.`,`Deck ${p.p}: ${perc(p.v)}.`)));
   return {k:tx('PONTI E ZONE','DECKS AND ZONES'),t:tx('Media dei lavori','Average of the works'),h:tabPz(D),f,dopo:[null,()=>sel(`[data-k="${a.p}_${a.z}"]`,'hi'),()=>sel(`[data-k="${z.p}_${z.z}"]`,'lo')]};},
  lav:()=>{const S0=D.snap&&D.snap.lav||{},fini=D.lav.filter(l=>l.v===100),altri=D.lav.filter(l=>l.v<100);
   const h=D.lav.map(l=>`<div class="lv fx" data-f="${l.v===100?1:2+altri.indexOf(l)}"><span>${esc(l.nome)}</span><div class="t"><i style="background:${lavCol(l.id)}" data-w="${l.v}"></i></div><em>${l.v}%${freccia(l.v,S0[l.id])}</em></div>${l.fermi?`<div class="stop fx" data-f="${2+altri.indexOf(l)}">⛔ ${tx(`${l.fermi} ferme (${l.dove.join(', ')}): aspetta ${l.est.join(', ')}`,`${l.fermi} on hold (${l.dove.join(', ')}): waiting for ${l.est.join(', ')}`)}</div>`:''}`).join('');
   const f=[tx('Avanzamento dei lavori.','Progress of the works.'),fini.length?tx(`${fini.map(l=>l.nome).join(' e ')}: ${fini.length>1?'finiti':'finito'}.`,`${fini.map(l=>l.nome).join(' and ')}: finished.`):tx('Nessun lavoro è ancora finito.','No work is finished yet.')];
   if(brv)f.push(altri.map(l=>`${l.nome} ${perc(l.v)}`).join(', ')+'.');else f.push(...altri.map(l=>`${l.nome}: ${perc(l.v)}${fdet(l.v,S0[l.id])}${l.fermi?tx(`, ma ${l.fermi} sono ferme: aspettano ${l.est.join(', ')}`,`, but ${l.fermi} are on hold, waiting for ${l.est.join(', ')}`):''}.`));
   return {k:tx('AVANZAMENTO','PROGRESS'),t:tx('Avanzamento dei lavori','Progress of the works'),h,f};},
  ditte:()=>{if(!D.ditte.length)return null;const h=D.ditte.map((x,i)=>`<div class="pb fx" data-f="${i+1}" style="--c:var(--vi)"><b>${x.pz||x.bl.reduce((q,o)=>q+o.n,0)}</b><div>${esc(x.D)}<small>${x.pz?esc(tx(`pezzi da montare: ${x.pezzi.join(', ')}`,`parts to fit: ${x.pezzi.join(', ')}`)):''}${x.bl.length?(x.pz?' · ':'')+esc(x.bl.map(o=>tx(`blocca ${o.lav} su ${o.n}`,`holds ${o.lav} on ${o.n}`)).join(' · ')):''}</small></div></div>`).join('');
   return {k:tx('DITTE ESTERNE','CONTRACTORS'),t:tx('Cosa aspettiamo dalle ditte','Waiting for contractors'),h,f:[tx('Ditte esterne.','Contractors.'),...D.ditte.map(x=>tx(`${x.D}: ${x.pz?x.pz+(x.pz===1?' pezzo da montare':' pezzi da montare'):''}${x.pz&&x.bl.length?'; ':''}${x.bl.map(o=>`${o.lav} fermo su ${o.n} ${un}`).join(', ')}.`,`${x.D}: ${x.pz?x.pz+' parts to fit':''}${x.pz&&x.bl.length?'; ':''}${x.bl.map(o=>`${o.lav} on hold on ${o.n}`).join(', ')}.`))]};},
  prob:()=>{const h=[],f=[tx('Problemi aperti.','Open issues.')];let i=0;
   if(c.pr.finire){i++;const g={};D.manca.forEach(x=>g[x.l]=(g[x.l]||0)+1);h.push(`<div class="pb fx" data-f="${i}" style="--c:var(--ko)"><b>${D.manca.length}</b><div>${tx(`${un} da finire`,'cabins to finish')}<small>${esc(Object.entries(g).map(([l,n])=>lavNome(l)+' '+n).join(' · ')||tx('niente','none'))}</small></div></div>`);
    f.push(D.manca.length?tx(`${D.manca.length} da finire: ${Object.entries(g).map(([l,n])=>n+' '+lavNome(l).toLowerCase()).join(', ')}.`,`${D.manca.length} to finish: ${Object.entries(g).map(([l,n])=>n+' '+lavNome(l)).join(', ')}.`):tx('Niente da finire.','Nothing to finish.'));}
   if(c.pr.conf){i++;h.push(`<div class="pb fx" data-f="${i}" style="--c:var(--wa)"><b>${D.attesa}</b><div>${tx('lavori da confermare','works to confirm')}<small>${tx('segnati dagli operai, aspettano il capo','marked by the workers, waiting for the foreman')}</small></div></div>`);f.push(tx(`${D.attesa} lavori aspettano la conferma.`,`${D.attesa} works are waiting for confirmation.`));}
   if(c.pr.ditte&&!c.on.ditte){const n=D.ditte.reduce((q,x)=>q+x.pz,0);i++;h.push(`<div class="pb fx" data-f="${i}" style="--c:var(--vi)"><b>${n}</b><div>${tx('pezzi da montare per le ditte','parts to fit by contractors')}<small>${esc(D.ditte.map(x=>x.D+' '+x.pz).join(' · '))}</small></div></div>`);f.push(tx(`${n} pezzi da montare per le ditte.`,`${n} parts to fit by contractors.`));}
   if(!i)return null;if(brv)f.splice(1,f.length,f.slice(1).join(' '));return {k:tx('PROBLEMI APERTI','OPEN ISSUES'),t:tx('Da seguire','To follow'),h:h.join(''),f};},
  ritmo:()=>{const s=D.sett.slice().reverse(),mx=Math.max(1,...s),x=i=>40+i*106,y=v=>140-v/mx*110;
   const svg=`<svg viewBox="0 0 400 180" width="100%" class="fx" data-f="1">${s.map((v,i)=>`<text x="${x(i)}" y="170" font-size="11" fill="#8e97a8" text-anchor="middle">${i===3?tx('ultimi 7 gg','last 7 d'):tx(`${3-i} sett fa`,`${3-i} wk ago`)}</text><text x="${x(i)}" y="${y(v)-10}" font-size="12" fill="currentColor" text-anchor="middle" font-weight="700">${v}</text><circle cx="${x(i)}" cy="${y(v)}" r="4" fill="#5b8cff"/>`).join('')}<polyline class="ln" points="${s.map((v,i)=>x(i)+','+y(v)).join(' ')}" fill="none" stroke="#5b8cff" stroke-width="3" stroke-dasharray="600" stroke-dashoffset="600"/></svg>`;
   const st2=D.stima,fr=st2&&st2.fatto?tx('Il lavoro è tutto fatto.','All the work is done.'):st2?tx(`Se teniamo il ritmo di questa settimana, finiamo verso ${quando(st2.t)}.`,`At this week's pace we finish around ${quando(st2.t)}.`):tx('Questa settimana non c\'è ritmo per fare una stima.','This week there is no pace to estimate.');
   const su=s[3]>s[2]?tx('in salita','going up'):s[3]<s[2]?tx('in discesa','going down'):tx('stabile','steady');
   return {k:tx('RITMO','PACE'),t:tx('Quando finiamo','When we finish'),h:svg+`<div class="kpi fx" data-f="2"><b style="font-size:22px">${st2&&st2.fatto?'✓':st2?quando(st2.t):'—'}</b><small>${tx('fine stimata col ritmo degli ultimi 7 giorni','estimated end at the pace of the last 7 days')}</small></div>`,f:[tx('Il ritmo.','The pace.'),tx(`Le ultime settimane sono ${su}.`,`The last weeks are ${su}.`),fr]};},
  ob:()=>{if(!D.ob.length)return null;const h=D.ob.map((o,i)=>`<div class="obx fx" data-f="${i+1}"><div class="obt"><b>${esc(lavNome(o.o.lav))}</b> · ${esc(o.dove)} <small>${tx('entro','by')} ${new Date(o.o.entro).toLocaleDateString(EN()?'en-GB':'it-IT',{day:'numeric',month:'short'})}</small><em class="${o.ok}">${o.ok==='fatto'?'✓':o.ok==='tempo'?tx('in tempo','on time'):tx('a rischio','at risk')}</em></div><div class="rbar"><i style="background:${o.ok==='rischio'?'var(--wa)':'var(--ok)'}" data-w="${o.v}"></i></div></div>`).join('');
   return {k:tx('OBIETTIVI','TARGETS'),t:tx('I nostri obiettivi','Our targets'),h,f:[tx('Gli obiettivi.','The targets.'),...D.ob.map(o=>o.ok==='fatto'?tx(`${lavNome(o.o.lav)} in ${o.dove}: raggiunto.`,`${lavNome(o.o.lav)} in ${o.dove}: reached.`):tx(`${lavNome(o.o.lav)} in ${o.dove}: ${al(o.v)}${perc(o.v)}, ne mancano ${o.manc} in ${o.gg} giorni. ${o.ok==='tempo'?'Siamo in tempo.':`Serve ${String(o.serve).replace('.',',')} al giorno, adesso ne facciamo ${String(o.ora).replace('.',',')}: a rischio.`}`,`${lavNome(o.o.lav)} in ${o.dove}: at ${perc(o.v)}, ${o.manc} left in ${o.gg} days. ${o.ok==='tempo'?'We are on time.':`We need ${o.serve} a day, now we do ${o.ora}: at risk.`}`))]};},
  msg:()=>{const t=String(c.msg||'').trim();if(!t)return null;return {k:tx('DAL CAPO','FROM THE FOREMAN'),t:tx('Messaggio','Message'),h:`<div class="msg fx" data-f="1">${esc(t).replace(/\n/g,'<br>')}</div>`,f:[tx('Un messaggio dal capo.','A message from the foreman.'),...t.split(/(?<=[.!?])\s+/).filter(Boolean).slice(0,6)]};}};
 for(const k of c.ordine){if(!c.on[k]||!parte[k])continue;const s=parte[k]();if(!s)continue;if(brv&&s.f.length>2){s.f=[s.f.slice(1,3).join(' ')];s.tutto=1;}else if(brv){s.f=[s.f.join(' ')];s.tutto=1;}S.push(Object.assign(s,{id:k}));}
 S.forEach((s,i)=>s.k=(i+1)+' · '+s.k);
 S.push({id:'fine',k:'',t:tx('Quadro finito','End of the summary'),h:`<div class="fin"><div>✓</div><small>${tx('a fine riunione il verbale PDF è pronto · ora rispondo alle domande','the PDF minutes are ready at the end · now I answer questions')}</small></div>`,f:[tx('Quadro finito. Ora rispondo alle domande.','End of the summary. Now I answer your questions.')]});
 return {S,D};}
/* ---------------- le domande dopo il quadro: nuove schermate ---------------- */
function domandaS(q){const t=norm(q),D=dati(),c=CF();const mp=t.match(/\b(?:dk|ponte|deck|piano)\s*(\d+)/),mz=t.match(/\b(?:zona|mvz)\s*(\d+)/),p=mp?mp[1]:null,z=mz?mz[1]:null;
 let l=null;try{l=trovaLav(q);}catch(e){}if(l&&(!D.ids.includes(l)))l=LAV(l)&&LAV(l).est?null:l;
 const un=uPlur().toLowerCase();
 if(/\b(manca|mancano|problem|aperte|da finire|mancanze)\b/.test(t)){const M=D.manca.filter(x=>(!p||x.p===p)&&(!z||x.z===z)&&(!l||x.l===l));const dove=[p?b1()+' '+p:'',z?b2()+' '+z:''].filter(Boolean).join(' · ');
  return {k:tx('DOMANDA','QUESTION'),t:(dove||tx('Nave','Ship'))+tx(' · cosa manca',' · what is missing'),h:M.slice(0,8).map((x,i)=>`<div class="pb fx" data-f="${Math.min(i+1,6)}" style="--c:var(--ko)"><b style="font-size:16px">${esc(x.n)}</b><div>${esc(lavNome(x.l))}<small>${esc(x.nota||tx('mancanza','missing'))}</small></div></div>`).join('')+(M.length>8?`<div class="mut">+${M.length-8}</div>`:'')||`<div class="kpi fx in">${tx('niente di aperto ✓','nothing open ✓')}</div>`,
   f:[M.length?tx(`${dove||'Sulla nave'}: ${M.length} da finire.`,`${dove||'On the ship'}: ${M.length} to finish.`):tx(`${dove||'Sulla nave'}: niente di aperto.`,`${dove||'On the ship'}: nothing open.`),...M.slice(0,5).map(x=>tx(`La ${x.n}: ${lavNome(x.l).toLowerCase()}${x.nota?', '+x.nota:''}.`,`${x.n}: ${lavNome(x.l)}${x.nota?', '+x.nota:''}.`))]};}
 if(/\b(ditt[ae]|arredament\w*|esterne?)\b/.test(t)&&c){const s=schermateParte('ditte');if(s)return s;}
 if(/\b(quando|stima|ritmo|finiamo|finiremo|velocita)\b/.test(t))return schermateParte('ritmo');
 if(/\bobiettiv/.test(t))return schermateParte('ob');
 if(p&&z){const R=D.rows.filter(r=>String(r[1])===p&&String(r[2]??'')===z);if(!R.length)return null;const V=D.LL.map(x=>({n:x.nome,id:x.id,v:D.pc(R,[x.id])}));
  return {k:tx('DOMANDA','QUESTION'),t:`${b1()} ${p} · ${b2()} ${z}`,h:`<div class="mut" style="margin:-6px 0 6px">${R.length} ${un} · ${tx('media','average')} ${D.pc(R)}%</div>`+V.map((x,i)=>`<div class="lv fx" data-f="${i+1}"><span>${esc(x.n)}</span><div class="t"><i style="background:${lavCol(x.id)}" data-w="${x.v}"></i></div><em>${x.v}%</em></div>`).join(''),
   f:[tx(`${L1().nome} ${p}, ${(L2()||{}).nome||''} ${z}: ${R.length} ${un}, media ${perc(D.pc(R))}.`,`Deck ${p}, zone ${z}: ${R.length} cabins, average ${perc(D.pc(R))}.`),...V.map(x=>`${x.n} ${x.v===100?tx('finito','finished'):perc(x.v)}.`)]};}
 if(p){if(!D.P1.includes(p))return null;const Z=D.celle.filter(x=>x.p===p),pv=(D.ponti.find(x=>x.p===p)||{}).v;
  return {k:tx('DOMANDA','QUESTION'),t:`${b1()} ${p}`,h:tabPz(D)+(L2()?`<div style="margin-top:8px">${Z.map((x,i)=>`<div class="lv fx" data-f="${i+1}"><span>${esc(b2()+' '+x.z)}</span><div class="t"><i style="background:var(--ac)" data-w="${x.v}"></i></div><em>${x.v}%</em></div>`).join('')}</div>`:''),
   f:[tx(`${L1().nome} ${p}: in media ${al(pv)}${perc(pv)}.`,`Deck ${p}: average ${perc(pv)}.`),...Z.map(x=>tx(`${(L2()||{}).nome||''} ${x.z}: ${perc(x.v)}.`,`Zone ${x.z}: ${perc(x.v)}.`))],dopo:[()=>document.querySelectorAll('#pres .rsl.on td.c').forEach(e=>{if(!e.dataset.k||e.dataset.k.split('_')[0]!==p)e.style.opacity=.15;else e.classList.add('me');})]};}
 if(l){const D2=dati(Object.assign(clona(c),{noLav:LAVN().map(x=>x.id).filter(x=>x!==l)}));const x=D.lav.find(q=>q.id===l)||{v:D2.med,fermi:0,est:[],dove:[]};
  return {k:tx('DOMANDA','QUESTION'),t:lavNome(l)+tx(' per ponte e zona',' by deck and zone'),h:tabPz(D2),f:[`${lavNome(l)}: ${tx('in media al','average')} ${perc(x.v)}.`,...(x.fermi?[tx(`${x.fermi} sono ferme: aspettano ${x.est.join(', ')}.`,`${x.fermi} are on hold, waiting for ${x.est.join(', ')}.`)]:[]),tx('Le caselle più chiare sono quelle più indietro.','The lighter cells are further behind.')]};}
 if(/\b(quadro|riassunto|generale|situazione|come siamo|come va)\b/.test(t))return schermateParte('sit');
 return null;}
function schermateParte(id){const c=CF(),on=clona(c.on);const keep={ordine:c.ordine,on:c.on};c.on=Object.fromEntries(Object.keys(on).map(k=>[k,k===id?1:0]));c.ordine=[id];let s=null;try{s=schermate().S[0];}finally{c.on=keep.on;c.ordine=keep.ordine;}if(!s||s.id!==id)return null;s.k=tx('DOMANDA','QUESTION');return s;}
/* ---------------- il palco ---------------- */
const CSS=`#pres{display:none;margin:0 10px 6px;position:relative}#pres.on{display:block}#pres.min .stage,#pres.min .pctr{display:none}
#pres .pbar{display:flex;align-items:center;gap:6px;font-size:10px;letter-spacing:.16em;font-weight:800;color:var(--ac,#5b8cff);padding:2px 4px 5px}#pres .pbar .d{width:7px;height:7px;border-radius:50%;background:#ff5d6c;box-shadow:0 0 8px #ff5d6c;animation:prl 1.4s infinite}@keyframes prl{50%{opacity:.25}}
#pres .pbar .sp{flex:1}#pres .pbar button,#pres .pctr button{font:inherit;font-size:12px;letter-spacing:0;font-weight:600;color:var(--tx);background:none;border:1px solid rgba(var(--ln),.18);border-radius:999px;padding:2px 9px;min-height:0;line-height:1.5}
#pres .stage{position:relative;height:min(62vh,520px);border-radius:16px;background:radial-gradient(120% 80% at 50% 0%,#151a26 0%,#0b0d12 60%);color:#e9ecf2;box-shadow:0 0 0 1px rgba(255,255,255,.08),0 0 24px rgba(91,140,255,.12);overflow:hidden;--ok:#46d37e;--ac:#5b8cff;--wa:#f5a524;--ko:#ff5d6c;--vi:#a77bff;--mm:#8e97a8}
#pres .rsl{position:absolute;inset:14px 14px 78px;opacity:0;transform:translateY(16px) scale(.98);transition:opacity .6s,transform .6s;pointer-events:none;overflow:hidden}#pres .rsl.on{opacity:1;transform:none}#pres .rsl.via{opacity:0;transform:translateY(-12px) scale(.98)}
#pres .kick{font-size:10px;letter-spacing:.2em;color:var(--mm);font-weight:700}#pres h2{margin:3px 0 10px;font-size:20px;font-weight:800}
#pres .fx{opacity:0;transform:translateY(10px);transition:.45s}#pres .fx.in{opacity:1;transform:none}#pres .lv.fx{opacity:.22;transform:none}#pres .lv.fx.in{opacity:1}
#pres .kpi{border-radius:13px;padding:10px 13px;background:rgba(255,255,255,.03);box-shadow:inset 0 0 0 1px rgba(255,255,255,.07);margin-bottom:8px}#pres .kpi b{font-size:30px;font-weight:800;font-variant-numeric:tabular-nums}#pres .kpi small{display:block;color:var(--mm);font-size:11.5px}
#pres .rbar{height:5px;border-radius:3px;background:rgba(255,255,255,.08);margin-top:7px;overflow:hidden}#pres .rbar i{display:block;height:100%;width:0;transition:width 1.3s cubic-bezier(.2,.8,.2,1);border-radius:3px}
#pres .up{color:var(--ok);font-size:12px;font-weight:700}#pres .dn{color:var(--ko);font-size:12px;font-weight:700}#pres .eq{color:var(--mm);font-size:12px}
#pres table.pz{width:100%;border-collapse:separate;border-spacing:4px}#pres th{font-size:9.5px;color:var(--mm);font-weight:600}#pres td.c{height:32px;border-radius:7px;background:rgba(255,255,255,.04);font-weight:700;font-size:11.5px;text-align:center}#pres td.vu{text-align:center;color:var(--mm);opacity:.5}#pres td.l{font-weight:700;color:var(--mm);font-size:10.5px;white-space:nowrap}
#pres td.c.hi{outline:2px solid var(--ok);box-shadow:0 0 12px var(--ok)}#pres td.c.lo{outline:2px solid var(--wa);box-shadow:0 0 12px var(--wa)}#pres td.c.me{outline:2px solid #fff;box-shadow:0 0 12px #fff}
#pres .lv{display:flex;align-items:center;gap:8px;margin:6px 0;font-size:12.5px}#pres .lv span{width:104px;flex:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#pres .lv .t{flex:1;height:9px;border-radius:5px;background:rgba(255,255,255,.07);overflow:hidden}
#pres .lv .t i{display:block;height:100%;width:0;border-radius:5px;transition:width 1s cubic-bezier(.2,.8,.2,1)}#pres .lv em{min-width:40px;text-align:right;font-style:normal;font-weight:700}#pres .lv em span{font-size:10px}
#pres .stop{font-size:10.5px;color:var(--ko);margin:-2px 0 4px 112px}
#pres .pb{display:flex;align-items:center;gap:12px;border-radius:13px;padding:10px 13px;margin-bottom:8px;background:rgba(255,255,255,.03);box-shadow:inset 0 0 0 1px var(--c)}#pres .pb b{font-size:24px;min-width:42px;text-align:center;color:var(--c)}#pres .pb div{font-size:12.5px}#pres .pb small{display:block;color:var(--mm);font-size:11px;margin-top:2px}
#pres .obx{margin-bottom:10px}#pres .obt{display:flex;align-items:baseline;gap:6px;font-size:12.5px;flex-wrap:wrap}#pres .obt small{color:var(--mm)}#pres .obt em{margin-left:auto;font-style:normal;font-weight:700;font-size:11.5px}#pres .obt em.tempo,#pres .obt em.fatto{color:var(--ok)}#pres .obt em.rischio{color:var(--wa)}
#pres .msg{font-size:18px;line-height:1.45;font-weight:600}#pres .fin{text-align:center;margin-top:50px}#pres .fin div{font-size:44px}#pres .fin small{color:var(--mm);font-size:13px}
#pres .sub{position:absolute;left:12px;right:12px;bottom:28px;min-height:40px;font-size:13px;line-height:1.35;text-align:center}#pres .sub span{opacity:.35;transition:opacity .15s}#pres .sub span.rv{opacity:1}#pres.nosub .sub{display:none}
#pres .dots{position:absolute;left:0;right:0;bottom:12px;display:flex;justify-content:center;gap:5px}#pres .dots i{width:18px;height:3px;border-radius:2px;background:rgba(255,255,255,.15);overflow:hidden;position:relative}#pres .dots i b{position:absolute;inset:0;width:0;background:var(--ac)}
#pres .play{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;background:rgba(7,8,11,.72);z-index:5;cursor:pointer}#pres .play div{width:62px;height:62px;border-radius:50%;border:2px solid var(--ac);display:flex;align-items:center;justify-content:center;font-size:24px;box-shadow:0 0 18px rgba(91,140,255,.5)}#pres .play small{color:var(--mm);font-size:12px}
#pres .wait{position:absolute;right:12px;bottom:46px;font-size:12px;border:1px solid var(--ac);border-radius:999px;padding:3px 10px;animation:prl 1.4s infinite;z-index:4}
#pres .pctr{display:flex;gap:5px;margin-top:6px;flex-wrap:wrap}
#pres .gg{display:grid;grid-template-columns:1fr 1fr;gap:8px}#pres .ga{text-align:center}#pres .ga svg{width:100%;max-width:140px}#pres .ga small{display:block;color:#8fb6d6;font-size:11px}#pres .gc{transition:stroke-dashoffset 1.4s ease}
/* stili */
#pres[data-t=uff] .stage{background:#fff;color:#1b2433;--mm:#6a7894;box-shadow:0 6px 24px rgba(0,0,0,.35)}#pres[data-t=uff] .rsl{transform:translateX(46px)}#pres[data-t=uff] .rsl.on{transform:none}#pres[data-t=uff] .rsl.via{transform:translateX(-46px)}
#pres[data-t=uff] h2{color:#1f3a68}#pres[data-t=uff] .kpi,#pres[data-t=uff] .pb{background:#f6f8fc;box-shadow:inset 0 0 0 1px #dfe5f0}#pres[data-t=uff] .pb{box-shadow:inset 0 0 0 1px var(--c)}#pres[data-t=uff] .rbar,#pres[data-t=uff] .lv .t{background:#e6ebf4}#pres[data-t=uff] .dots i{background:#dfe5f0}#pres[data-t=uff] .dots i b{background:#1f3a68}#pres[data-t=uff] .stage:before{content:'';position:absolute;left:0;right:0;top:0;height:5px;background:#1f3a68}
#pres[data-t=pla] .stage{background:#0a2440 repeating-linear-gradient(0deg,rgba(120,200,255,.07) 0 1px,transparent 1px 22px),repeating-linear-gradient(90deg,rgba(120,200,255,.07) 0 1px,transparent 1px 22px);box-shadow:0 0 0 1px #2c6aa3,0 0 24px rgba(60,160,255,.25);font-family:ui-monospace,Menlo,Consolas,monospace}
#pres[data-t=pla] h2{color:#8fd3ff;letter-spacing:.04em;text-transform:uppercase;font-size:16px}#pres[data-t=pla] .rsl{transform:none;clip-path:inset(0 100% 0 0);opacity:1;transition:clip-path .8s ease}#pres[data-t=pla] .rsl.on{clip-path:inset(0 0 0 0)}#pres[data-t=pla] .rsl.via{clip-path:inset(0 0 0 100%)}#pres[data-t=pla] .kpi,#pres[data-t=pla] .pb{background:rgba(10,40,70,.6)}
#pres[data-t=cin] .stage{background:#000}#pres[data-t=cin] .rsl{transform:scale(1.12);filter:blur(6px);transition:opacity .7s,transform .7s,filter .7s}#pres[data-t=cin] .rsl.on{transform:none;filter:none}#pres[data-t=cin] .rsl.via{transform:scale(.86);filter:blur(6px)}
#pres[data-t=cin] h2{font-size:14px;color:#888;font-weight:600;letter-spacing:.1em;text-transform:uppercase}#pres[data-t=cin] .kick{display:none}
#pres[data-t=cin] .kpi{position:absolute;left:0;right:0;top:20%;text-align:center;background:none;box-shadow:none;opacity:0;transform:scale(.6);transition:.6s}#pres[data-t=cin] .kpi.in{opacity:1;transform:none}#pres[data-t=cin] .kpi.v2{opacity:0;transform:scale(1.4);filter:blur(4px)}
#pres[data-t=cin] .kpi b{font-size:84px;line-height:1;background:linear-gradient(180deg,#fff,#8aa8ff);-webkit-background-clip:text;background-clip:text;color:transparent}#pres[data-t=cin] .kpi small{font-size:14px;color:#bbb;margin-top:8px}#pres[data-t=cin] .kpi .rbar{max-width:220px;margin:14px auto 0}
/* impostazioni */
#pres .set{position:absolute;inset:0;z-index:8;background:var(--bg,#0b0d12);border-radius:16px;overflow:auto;padding:10px 12px;box-shadow:0 0 0 1px rgba(var(--ln),.15);color:var(--tx)}#pres .set h3{margin:0 0 6px;font-size:14px;display:flex;align-items:center}#pres .set h3 button{margin-left:auto}
#pres .sg{border-top:1px solid rgba(var(--ln),.1)}#pres .sg>summary{list-style:none;display:flex;align-items:center;gap:6px;padding:8px 0;font-size:12.5px;font-weight:700;cursor:pointer}#pres .sg>summary small{margin-left:auto;color:var(--m);font-weight:500;font-size:11px;max-width:55%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#pres .sg>summary:after{content:'›';color:var(--m);transition:transform .2s}#pres .sg[open]>summary:after{transform:rotate(90deg)}
#pres .sg>div{padding:0 0 9px}#pres .chs2{display:flex;flex-wrap:wrap;gap:5px}#pres .c2{font:inherit;font-size:11.5px;color:var(--tx);background:none;border:1px solid rgba(var(--ln),.16);border-radius:999px;padding:2px 9px;min-height:0;line-height:1.5}
#pres .c2.on{border-color:var(--ac,#5b8cff);background:color-mix(in srgb,var(--ac,#5b8cff) 22%,transparent);font-weight:600}#pres .c2.no{border-color:rgba(255,93,108,.5);color:#ff9aa5;text-decoration:line-through}
#pres .ord{display:flex;align-items:center;gap:6px;font-size:12px;padding:2px 0}#pres .ord span{flex:1}#pres .ord.off span{opacity:.4;text-decoration:line-through}
#pres .in2{display:flex;gap:5px;margin-top:5px;flex-wrap:wrap}#pres .in2 input,#pres .in2 select,#pres textarea{font:inherit;font-size:12px;color:var(--tx);background:rgba(var(--ln),.05);border:1px solid rgba(var(--ln),.16);border-radius:10px;padding:4px 8px;min-width:0}#pres textarea{width:100%;min-height:60px}`;
let ST={S:[],cur:-1,fr:0,fermo:false,ver:0,tm:null,att:false,aspetta:false,muto:false,dom:0};
function monta(){if(!document.getElementById('presCSS')){const s=document.createElement('style');s.id='presCSS';s.textContent=CSS;document.head.appendChild(s);}
 let el=document.getElementById('pres');if(!el){el=document.createElement('div');el.id='pres';const pin=document.getElementById('pin');pin.parentNode.insertBefore(el,pin);}
 el.innerHTML=`<div class="pbar"><span class="d"></span>${esc(tx('RIUNIONE','MEETING'))} · ${esc(pid())}<span class="sp"></span><button data-pr="set" aria-label="impostazioni">⚙</button><button data-pr="min">▾</button><button data-pr="x">✕</button></div>
 <div class="stage"><div class="sls"></div><div class="sub"></div><div class="dots"></div><div class="play" data-pr="play"><div>▶</div><small>${esc(tx('avvia il quadro della riunione','start the meeting summary'))} · ${esc(CF().nome||'')}</small></div></div>
 <div class="pctr"><button data-pr="pausa">⏸</button><button data-pr="avanti">⏭</button><button data-pr="capo">↺</button><span style="flex:1"></span>${Object.entries(R0().prof).map(([k,p])=>`<button data-pr="prof" data-v="${esc(k)}" style="${R0().att===k?'border-color:var(--ac,#5b8cff);font-weight:700':''}">${esc(p.nome||k)}</button>`).join('')}</div>`;
 el.dataset.t=CF().stile;el.classList.toggle('nosub',!CF().sub);el.className='on'+(CF().sub?'':' nosub');el.dataset.t=CF().stile;return el;}
function sel(q,c){const e=document.querySelector('#pres .rsl.on '+q);if(e)e.classList.add(c);}
const conta=(el,n,ms)=>{const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/ms);el.textContent=Math.round(n*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f);};requestAnimationFrame(f);};
function accendi(n){if(CF().stile==='cin'&&n>0)document.querySelectorAll('#pres .rsl.on .kpi.in').forEach(e=>{e.classList.remove('in');e.classList.add('v2');});
 document.querySelectorAll(`#pres .rsl.on [data-f="${n}"]`).forEach((e,i)=>setTimeout(()=>{e.classList.add('in');e.querySelectorAll('.cnt[data-n]').forEach(c=>conta(c,+c.dataset.n,1300));e.querySelectorAll('.gc[data-g]').forEach(g=>g.style.strokeDashoffset=301.6*(1-g.dataset.g/100));
  e.querySelectorAll('i[data-w]').forEach(w=>setTimeout(()=>w.style.width=w.dataset.w+'%',80));const ln=e.querySelector('.ln')||(e.classList.contains('ln')?e:null);if(ln){ln.style.transition='stroke-dashoffset 1.8s';requestAnimationFrame(()=>ln.style.strokeDashoffset=0);}},i*60));}
function mostra(k){const box=$p('.sls');if(!box)return;const s=ST.S[k];box.querySelectorAll('.rsl').forEach(e=>{e.classList.remove('on');e.classList.add('via');setTimeout(()=>e.remove(),750);});
 const e=document.createElement('section');e.className='rsl';e.innerHTML=`<div class="kick">${esc(s.k)}</div><h2>${esc(s.t)}</h2>${s.h}`;box.appendChild(e);requestAnimationFrame(()=>requestAnimationFrame(()=>{e.classList.add('on');accendi(0);}));
 $p('.dots').innerHTML=ST.S.slice(ST.dom?ST.S.length-1:0).map((_,i,a)=>`<i><b style="width:${ST.dom?0:i<k?100:0}%"></b></i>`).join('');}
const incall=()=>document.getElementById('app')&&document.getElementById('app').classList.contains('incall');
/* v0.13.1 · voce più svelta: tono da presentatore, audio un po' accelerato, e le frasi dopo preparate mentre parla (niente buchi) */
/* v0.13.2 · voce: UNA richiesta a Gemini per schermata (non una per frase: la chiave gratuita ha pochi messaggi al minuto),
   niente richieste doppie, la schermata dopo preparata mentre parla. Se Gemini non risponde: voce del telefono (mai muta). */
/* v0.13.3: stessa richiesta della chat (stesso tono, una alla volta); la velocità = audio un po' accelerato */
const VEL={normale:[1,1],svelta:[1.1,1.15],veloce:[1.18,1.3]};
const vel=()=>VEL[CF().vel]||VEL.svelta;
const gOn=()=>{try{return !ST.gNo&&!!(PREF.vg&&chiave()&&typeof gVoce==='function');}catch(e){return false;}};
const PEND=new Map();
let CODA=Promise.resolve();/* una richiesta alla volta, come la chat */
function voceP(t){const k=t;if(PEND.has(k))return PEND.get(k);
 const una=()=>gVoce(t).catch(e=>new Promise((ok,no)=>setTimeout(()=>gVoce(t).then(ok,no),1500)));/* riprova una volta */
 const p=CODA.then(una,una);CODA=p.catch(()=>{});PEND.set(k,p);p.catch(()=>PEND.delete(k));if(PEND.size>30)PEND.delete(PEND.keys().next().value);return p;}
/* i pezzi da mandare a Gemini: frasi intere, massimo ~600 lettere per pezzo */
function pezzi(s){const G=[];let g=null;s.f.forEach((f,i)=>{if(!g||g.t.length+f.length>600){g={t:'',i:[]};G.push(g);}g.t+=(g.t?' ':'')+f;g.i.push(i);});return G;}
function prepara(c){const s=ST.S[c];if(!s||!gOn()||ST.muto||incall())return;for(const g of pezzi(s))voceP(g.t).catch(()=>{});}
let GERR=0;function gErr(e){ST.gNo=true;if(!GERR){GERR=1;try{cap('⚠ <b>Voce di Gemini nella presentazione</b>: '+esc(String(e&&e.message||e).slice(0,220))+(PREF.vtel===false?' · vado avanti con i sottotitoli.':' · uso la voce del telefono.'));toast('⚠ Voce di Gemini non disponibile');}catch(x){}}}
function sottotitolo(t,ms,my){const sub=$p('.sub');if(!sub)return;const P=t.split(' ');sub.innerHTML=P.map(p=>`<span>${esc(p)}</span>`).join(' ');const S2=[...sub.children];S2.forEach((x,i)=>setTimeout(()=>{if(my===ST.ver)x.classList.add('rv');},i*ms/S2.length));}
function passo(s,i,my){if(my!==ST.ver)return;ST.fr=i;if(s.tutto&&i===0){for(let k=0;k<=12;k++)setTimeout(()=>{if(my===ST.ver)accendi(k);},k*260);(s.dopo||[]).forEach((f,k)=>f&&setTimeout(()=>{if(my===ST.ver)f();},400+k*500));}else{accendi(i);if(!s.tutto&&s.dopo&&s.dopo[i])setTimeout(()=>{if(my===ST.ver)s.dopo[i]();},400);}
 const d=$p('.dots')&&$p('.dots').children[ST.dom?0:ST.cur];if(d){d.firstChild.style.transition='width .4s';d.firstChild.style.width=((i+1)/s.f.length*100)+'%';}}
function suona(buf,my){return new Promise(res=>{const c=sac();if(!c)return res(false);const src=c.createBufferSource();src.buffer=buf;src.playbackRate.value=vel()[0];src.connect(c.destination);
 let fatto=false;const fine=v=>{if(fatto)return;fatto=true;clearTimeout(tm);if(PAR===fine)PAR=null;try{src.stop();}catch(e){}try{sfera('riposo');}catch(e){}res(v);};const tm=setTimeout(()=>fine(true),buf.duration/vel()[0]*1000+1500);
 PAR=fine;src.onended=()=>fine(true);try{sfera('parla');}catch(e){}src.start();});}
/* tutta la schermata con la voce di Gemini: le animazioni partono al punto giusto dell'audio */
async function schermataG(s,my){for(const g of pezzi(s)){let buf;try{buf=await voceP(g.t);}catch(e){gErr(e);return {via:g.i[0]};}if(my!==ST.ver)return {stop:1};prepara(ST.cur+1);
  const dur=buf.duration/vel()[0]*1000,L=g.i.map(i=>s.f[i].length+1),tot=L.reduce((a,b)=>a+b,0);let acc=0;
  g.i.forEach((i,k)=>{const at=acc/tot*dur,ms=L[k]/tot*dur;acc+=L[k];setTimeout(()=>{if(my!==ST.ver)return;passo(s,i,my);sottotitolo(s.f[i],ms,my);},at);});
  const ok=await suona(buf,my);if(my!==ST.ver)return {stop:1};if(ok===false)return {via:g.i[0]};}
 return {fatto:1};}
function suonaTel(t){return new Promise(res=>{if(!window.speechSynthesis||PREF.vtel===false)return res(false);let fatto=false;const lin=CF().lin==='en'?'en':(typeof miaLin==='function'?miaLin():'it'),fine=v=>{if(fatto)return;fatto=true;clearTimeout(tm);if(PAR===fine)PAR=null;res(v);};const tm=setTimeout(()=>fine(true),2000+t.length*80);
 try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=typeof linCod==='function'?linCod(lin):'it-IT';u.rate=vel()[1];const vv=typeof vociTel==='function'?vociTel(lin):[];const vs=vv.find(x=>x.name===PREF.vn)||vv[0];if(vs)u.voice=vs;u.onend=()=>fine(true);u.onerror=()=>fine(false);PAR=fine;speechSynthesis.speak(u);}catch(e){fine(false);}});}
function dici(t,my){/* una frase con la voce del telefono (o solo sottotitoli, in chiamata) */
 const ms=Math.max(1100,t.length*52/vel()[1]);sottotitolo(t,ms,my);
 if(ST.muto||incall())return new Promise(r=>setTimeout(r,ms));
 return suonaTel(t).catch(()=>false).then(r=>r?null:new Promise(q=>setTimeout(q,ms*.8)));}
async function frase(){if(ST.fermo||ST.aspetta)return;const s=ST.S[ST.cur];if(!s)return;
 if(ST.fr>=s.f.length){if(ST.cur<ST.S.length-1){if(CF().av==='comando'&&!ST.dom){ST.aspetta=true;const w=document.createElement('div');w.className='wait';w.textContent=tx('avanti ▸','next ▸');w.dataset.pr='avanti';$p('.stage').appendChild(w);return;}ST.cur++;ST.fr=0;mostra(ST.cur);ST.tm=setTimeout(frase,420);}
  else{ST.att=false;if(!ST.dom)RP.salvaFoto();}return;}
 const my=++ST.ver;
 if(ST.fr===0&&gOn()&&!ST.muto&&!incall()){const r=await schermataG(s,my);if(r.stop||my!==ST.ver||ST.fermo)return;if(r.fatto){ST.fr=s.f.length;ST.tm=setTimeout(frase,60);return;}ST.fr=r.via;}
 const t=s.f[ST.fr];passo(s,ST.fr,my);
 await dici(t,my);if(my!==ST.ver||ST.fermo)return;ST.fr++;ST.tm=setTimeout(frase,70);}
function ferma(){clearTimeout(ST.tm);ST.ver++;try{zitto();}catch(e){}}
RP.avvia=function(){const el=document.getElementById('pres')||monta();el.classList.remove('min');ferma();const p=$p('.play');if(p)p.style.display='none';const w=$p('.wait');if(w)w.remove();
 const {S}=schermate();ST=Object.assign(ST,{S,cur:0,fr:0,fermo:false,att:true,aspetta:false,dom:0,muto:false,gNo:false});GERR=0;mostra(0);ST.tm=setTimeout(frase,450);return S;};
RP.avanti=function(){const w=$p('.wait');if(ST.aspetta){ST.aspetta=false;if(w)w.remove();ST.cur++;ST.fr=0;mostra(ST.cur);ST.tm=setTimeout(frase,750);return;}
 ferma();const s=ST.S[ST.cur];if(!s)return;while(ST.fr<s.f.length-1){ST.fr++;accendi(ST.fr);if(s.dopo&&s.dopo[ST.fr])s.dopo[ST.fr]();}ST.fr=s.f.length;ST.fermo=false;frase();};
RP.pausa=function(){ST.fermo=!ST.fermo;if(ST.fermo)ferma();else frase();const b=$p('[data-pr="pausa"]');if(b)b.textContent=ST.fermo?'▶':'⏸';};
RP.attiva=()=>!!document.getElementById('pres')&&document.getElementById('pres').classList.contains('on');
/* una domanda: se la capisce, mostra la schermata (e la dice, se non c'è già la voce dell'AI) */
RP.domanda=function(q,o){o=o||{};if(!DNA())return false;let s=null;try{s=domandaS(q);}catch(e){console.warn(e);}if(!s)return false;
 const el=document.getElementById('pres')||monta();el.classList.add('on');el.classList.remove('min');const p=$p('.play');if(p)p.style.display='none';ferma();
 ST.S=[...ST.S.filter(x=>x.k!==tx('DOMANDA','QUESTION')).slice(0,50),s];ST.cur=ST.S.length-1;ST.fr=0;ST.dom=1;ST.fermo=false;ST.aspetta=false;ST.muto=!!o.muto;mostra(ST.cur);ST.tm=setTimeout(()=>{frase().then(()=>{});},650);
 return s.f.join(' ');};
/* per l'AI (testo o chiamata): mostra e restituisce i numeri da dire */
RP.tool=function(a){const q=[a.cosa==='problemi'?'cosa manca':'',a.cosa==='ditte'?'ditte':'',a.cosa==='ritmo'?'quando finiamo':'',a.cosa==='obiettivi'?'obiettivi':'',a.cosa==='quadro'?'quadro':'',a.ponte?'dk '+a.ponte:'',a.zona?'zona '+a.zona:'',a.lavoro||''].filter(Boolean).join(' ');
 if(a.cosa==='quadro'){RP.avvia();return 'Presentazione del quadro avviata: la dice l\'app, tu stai zitto finché finisce.';}
 const r=RP.domanda(q,{muto:true});return r?'Mostrato sullo schermo. Di\' con parole tue SOLO questi numeri: '+r:'Non trovato: chiedi di ripetere il ponte, la zona o il lavoro.';};
/* a fine riunione: la «foto» dei numeri per il confronto della prossima volta */
RP.salvaFoto=function(){try{const D=dati();(PREF.riusnap=PREF.riusnap||{})[pid()]={t:Date.now(),fin:D.finP,med:D.med,lav:Object.fromEntries(D.lav.map(l=>[l.id,l.v]))};salva();}catch(e){}};
RP.chiudi=function(){ferma();ST.att=false;const el=document.getElementById('pres');if(el)el.className='';};
RP.apri=function(auto){const el=monta();if(auto)RP.avvia();return el;};
/* ---------------- impostazioni (sezione ⚙) ---------------- */
function setHTML(){const P=R0(),c=CF(),un=uPlur().toLowerCase(),d=DNA(),OBL=OB();
 const ch=(on,at,t,no)=>`<button class="c2 ${on?'on':no?'no':''}" ${at}>${t}</button>`;
 const sg=(id,tit,sum,body)=>`<details class="sg" ${SETAP[id]?'open':''} data-sg="${id}"><summary>${tit}<small>${esc(sum)}</small></summary><div>${body}</div></details>`;
 return `<h3>⚙ ${esc(tx('Presentazione della riunione','Meeting presentation'))}<button class="c2" data-ps="chiudi">✓ ${tx('fatto','done')}</button></h3>`
 +sg('prof',tx('Profilo','Profile'),c.nome||'',`<div class="chs2">${Object.entries(P.prof).map(([k,p])=>ch(P.att===k,`data-ps="prof" data-v="${esc(k)}"`,esc(p.nome||k))).join('')}${ch(0,'data-ps="profN"','＋')}</div><div class="in2"><input data-ps="nome" value="${esc(c.nome||'')}" placeholder="nome del profilo">${Object.keys(P.prof).length>1?ch(0,'data-ps="profDel"','🗑'):''}</div>`)
 +sg('stile',tx('Stile','Style'),(STILI.find(s=>s[0]===c.stile)||[])[1]||'',`<div class="chs2">${STILI.map(s=>ch(c.stile===s[0],`data-ps="stile" data-v="${s[0]}"`,s[1])).join('')}</div>`)
 +sg('parti',tx('Parti e ordine','Parts and order'),c.ordine.filter(k=>c.on[k]).length+' '+tx('parti','parts'),c.ordine.map((k,i)=>`<div class="ord ${c.on[k]?'':'off'}"><button class="c2 ${c.on[k]?'on':''}" data-ps="parte" data-v="${k}">${c.on[k]?'✓':'·'}</button><span>${esc((PARTI.find(p=>p[0]===k)||[])[1])}</span><button class="c2" data-ps="su" data-v="${k}" ${i?'':'disabled'}>↑</button><button class="c2" data-ps="giu" data-v="${k}" ${i<c.ordine.length-1?'':'disabled'}>↓</button></div>`).join(''))
 +sg('dur',tx('Durata','Length'),c.durata,`<div class="chs2">${[['breve','breve · ~30 s'],['normale','normale'],['dettagliata','dettagliata']].map(x=>ch(c.durata===x[0],`data-ps="dur" data-v="${x[0]}"`,x[1])).join('')}</div>`)
 +sg('lav',tx('Lavori da mostrare','Works to show'),c.noLav.length?tx('esclusi: ','excluded: ')+c.noLav.map(lavNome).join(', '):tx('tutti','all'),`<div class="chs2">${LAVN().map(l=>ch(!c.noLav.includes(l.id),`data-ps="lav" data-v="${l.id}"`,esc(l.nome),1)).join('')}</div>`)
 +sg('posto',tx('Ponti','Decks'),c.ponti.length?c.ponti.map(p=>b1()+' '+p).join(', '):tx('tutta la nave','whole ship'),`<div class="chs2">${[...new Set(d.elenco.map(r=>String(r[1])))].sort(natur).map(p=>ch(c.ponti.includes(p),`data-ps="ponte" data-v="${esc(p)}"`,esc(b1()+' '+p))).join('')}</div>`)
 +sg('prob',tx('Problemi','Issues'),[c.pr.finire?'da finire':'',c.pr.conf?'da confermare':'',c.pr.ditte?'pezzi ditte':''].filter(Boolean).join(', ')||'—',`<div class="chs2">${[['finire',tx(`${un} da finire`,'to finish')],['conf',tx('da confermare','to confirm')],['ditte',tx('pezzi delle ditte','contractor parts')]].map(x=>ch(c.pr[x[0]],`data-ps="pr" data-v="${x[0]}"`,x[1],1)).join('')}</div>`)
 +sg('parole',tx('Non nominare','Do not mention'),c.parole.join(', ')||tx('niente','nothing'),`<div class="chs2">${c.parole.map(w=>ch(0,`data-ps="via" data-v="${esc(w)}"`,esc(w)+' ✕',1)).join('')}</div><div class="in2"><input data-ps="nw" placeholder="${tx('es. guscio, batterie…','e.g. shell…')}"><button class="c2 on" data-ps="add">＋</button></div>`)
 +sg('ob',tx('Obiettivi','Targets'),OBL.length+'',`${OBL.map((o,i)=>`<div class="ord"><span>${esc(lavNome(o.lav))} · ${esc([o.p?b1()+' '+o.p:'',o.z?b2()+' '+o.z:''].filter(Boolean).join(' · ')||tx('tutta la nave','whole ship'))} · ${tx('entro','by')} ${esc(o.entro)}</span><button class="c2" data-ps="obDel" data-v="${i}">✕</button></div>`).join('')}
   <div class="in2"><select data-ps="obL">${LAVN().map(l=>`<option value="${l.id}">${esc(l.nome)}</option>`).join('')}</select><select data-ps="obP"><option value="">${esc(L1().nome)}: ${tx('tutti','all')}</option>${[...new Set(d.elenco.map(r=>String(r[1])))].sort(natur).map(p=>`<option>${esc(p)}</option>`).join('')}</select>${L2()?`<input data-ps="obZ" placeholder="${esc(b2())}" style="width:52px">`:''}<input type="date" data-ps="obE"><button class="c2 on" data-ps="obAdd">＋</button></div>`)
 +sg('msg',tx('Messaggio del capo','Foreman\'s message'),c.msg?c.msg.slice(0,30):tx('vuoto','empty'),`<textarea data-ps="msg" placeholder="${tx('es. Sicurezza: caschi sempre allacciati sul DK 9. Venerdì consegna del DK 6.','e.g. Safety first…')}">${esc(c.msg||'')}</textarea><div class="mut" style="font-size:11px">${tx('Si accende la parte «Messaggio del capo» quando scrivi qualcosa.','')}</div>`)
 +sg('voce',tx('Voce e lingua','Voice and language'),({normale:tx('normale','normal'),svelta:tx('svelta','brisk'),veloce:tx('veloce','fast')}[c.vel]||'')+' · '+(c.lin==='en'?'English':'Italiano')+' · '+(c.av==='comando'?tx('a comando','on command'):tx('da sola','automatic'))+(c.sub?' · '+tx('sottotitoli','subtitles'):''),`<div class="chs2">${[['normale',tx('normale','normal')],['svelta',tx('svelta','brisk')],['veloce',tx('veloce','fast')]].map(x=>ch(c.vel===x[0],`data-ps="vel" data-v="${x[0]}"`,'🗣 '+x[1])).join('')}</div><div class="chs2" style="margin-top:5px">${ch(c.lin!=='en','data-ps="lin" data-v="it"','Italiano')}${ch(c.lin==='en','data-ps="lin" data-v="en"','English')}</div><div class="chs2" style="margin-top:5px">${ch(c.av!=='comando','data-ps="av" data-v="auto"',tx('va da sola','automatic'))}${ch(c.av==='comando','data-ps="av" data-v="comando"',tx('a comando («avanti»)','on command («next»)'))}${ch(c.sub,'data-ps="sub"',tx('sottotitoli','subtitles'))}</div>`);}
const SETAP={};
function apriSet(){const el=document.getElementById('pres')||monta();el.classList.add('on');el.classList.remove('min');let s=el.querySelector('.set');if(!s){s=document.createElement('div');s.className='set';el.querySelector('.stage').appendChild(s);}s.innerHTML=setHTML();}
RP.impostazioni=apriSet;
document.addEventListener('toggle',e=>{const d=e.target;if(d.classList&&d.classList.contains('sg')&&d.closest('#pres'))SETAP[d.dataset.sg]=d.open;},true);
document.addEventListener('change',e=>{const t=e.target;if(!t.closest||!t.closest('#pres .set'))return;const k=t.dataset.ps,c=CF();if(k==='nome'){c.nome=t.value.trim()||c.nome;salva();}if(k==='msg'){c.msg=t.value;c.on.msg=c.msg.trim()?1:0;salva();apriSet();}});
document.addEventListener('click',e=>{const b=e.target.closest('#pres [data-pr],#pres [data-ps]');if(!b)return;e.stopPropagation();const c=CF(),P=R0(),v=b.dataset.v;
 if(b.dataset.pr){const a=b.dataset.pr;if(a==='play')return RP.avvia();if(a==='pausa')return RP.pausa();if(a==='avanti')return RP.avanti();if(a==='capo')return RP.avvia();if(a==='set')return apriSet();
  if(a==='min'){document.getElementById('pres').classList.toggle('min');b.textContent=document.getElementById('pres').classList.contains('min')?'▴':'▾';return;}
  if(a==='x'){ferma();document.getElementById('pres').className='';return;}if(a==='prof'){P.att=v;salva();ferma();monta();return;}return;}
 const a=b.dataset.ps,re=()=>{salva();apriSet();};
 if(a==='chiudi'){const s=document.querySelector('#pres .set');if(s)s.remove();ferma();monta();return;}
 if(a==='prof'){P.att=v;return re();}
 if(a==='profN'){const id='p'+Date.now().toString(36);P.prof[id]=Object.assign(clona(c),{nome:tx('Nuovo profilo','New profile')});P.att=id;return re();}
 if(a==='profDel'){delete P.prof[P.att];P.att=Object.keys(P.prof)[0];return re();}
 if(a==='stile'){c.stile=v;return re();}if(a==='dur'){c.durata=v;return re();}
 if(a==='parte'){c.on[v]=c.on[v]?0:1;return re();}
 if(a==='su'||a==='giu'){const i=c.ordine.indexOf(v),j=a==='su'?i-1:i+1;if(j<0||j>=c.ordine.length)return;[c.ordine[i],c.ordine[j]]=[c.ordine[j],c.ordine[i]];return re();}
 if(a==='lav'){const i=c.noLav.indexOf(v);i<0?c.noLav.push(v):c.noLav.splice(i,1);return re();}
 if(a==='ponte'){const i=c.ponti.indexOf(v);i<0?c.ponti.push(v):c.ponti.splice(i,1);c.ponti.sort(natur);return re();}
 if(a==='pr'){c.pr[v]=c.pr[v]?0:1;return re();}
 if(a==='via'){c.parole=c.parole.filter(w=>w!==v);return re();}
 if(a==='add'){const i=document.querySelector('#pres [data-ps="nw"]'),w=i&&i.value.trim();if(w&&!c.parole.includes(w))c.parole.push(w);return re();}
 if(a==='obDel'){OB().splice(+v,1);return re();}
 if(a==='obAdd'){const g=q=>{const x=document.querySelector(`#pres [data-ps="${q}"]`);return x?x.value.trim():'';};const E=g('obE');if(!E){toast(tx('Scegli la data','Pick a date'));return;}OB().push({lav:g('obL'),p:g('obP'),z:g('obZ').replace(/\D+/g,''),entro:E});return re();}
 if(a==='vel'){c.vel=v;return re();}if(a==='lin'){c.lin=v;return re();}if(a==='av'){c.av=v;return re();}if(a==='sub'){c.sub=c.sub?0:1;return re();}if(a==='nomi'){c.nomi=c.nomi?0:1;return re();}},true);
})();
