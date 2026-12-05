import json,re,pdfplumber,subprocess,base64,os
from quad import pagina,etich
d=json.load(open('/home/claude/libretto2/libretto-C6322.json'))
pdf=pdfplumber.open('/home/claude/booklet/b.pdf')
PC={}
def pg(n):
  if n not in PC: PC[n]=pagina(pdf.pages[n-1])
  return PC[n]
OUT={'tipo':'cantiere-quadretti','versione':1,'progetto':'C6322','fonte':'libretto C6322, pagine dei quadretti (One Line Diagram)','q':{},'img':{}}
stat=[]
for T,t in d['tipi'].items():
  pp=t['pagine'].get('potenza')
  if not pp:
    cp={c['pagina'] for c in t.get('cavi',[]) if c.get('pagina')}
    pp=next((u['pagine']['potenza'] for u in d['tipi'].values() if u['pagine'].get('potenza') and cp<=set(u['pagine']['potenza'])),sorted(cp))
  if not pp: continue
  P={n:pg(n) for n in pp}
  # unione componenti per seguire le etichette tra pagine
  TT=[x for n in pp for x in P[n]['T']];RR=[x for n in pp for x in P[n]['R']]
  def su(lab,dep=0,vis=None):
    vis=vis if vis is not None else set()
    if dep>5 or lab in vis:return []
    vis=vis|{lab};res=[]
    for x in TT:
      if lab in x['out']: res.append([x['n']])
    for r in RR:
      for k,v in r['out'].items():
        if v==lab and not k.startswith('c'):
          ks=[kk for kk in r['in'] if not kk.startswith('c')]
          if not ks:continue
          ki=min(ks,key=lambda kk:abs(int(kk)-int(k)))
          if abs(int(ki)-int(k))>3 or r['in'][ki]==lab:continue
          for c in su(r['in'][ki],dep+1,vis): res.append(c+[r['n']])
    return res
  desc={str(c['cavo']):c for c in t.get('cavi',[])}
  # etichette del contatto tessera
  termout={l for x in TT for l in x['out']}
  kc=set()
  for n in pp:
    for m in P[n]['M']:
      c=desc.get(m['c'])
      if c and re.search(r'key ?card contact',c.get('descrizione',''),re.I): kc|={l for l in m['l'] if l not in termout}
  comp={};cavi={}
  for n in pp:
    r=P[n]
    comp[n]={'T':[{'n':x['n'],'xy':[round(x['x'],1),round(x['y'],1)]} for x in r['T']],
             'R':[{'n':x['n'],'xy':[round(x['x'],1),round(x['y'],1)],'tes':any(k.startswith('c') and v in kc for k,v in x['out'].items())} for x in r['R']],
             'M':[{'c':m['c'],'xy':[round(m['x'],1),round(m['y'],1)]} for m in r['M'] if m['c'] in desc]}
    for m in r['M']:
      if m['c'] not in desc or m['c'] in cavi: continue
      ch=[]
      for lab in m['l']:
        for c in su(lab):
          if c not in ch: ch.append(c)
      ch.sort(key=len)
      best=ch[0] if ch else None
      rel=[];[rel.append(x) for x in (best or [])[1:] if x not in rel]
      tesR=[x['n'] for x in RR if x['n'] in rel and any(k.startswith('c') and v in kc for k,v in x['out'].items())]
      cavi[m['c']]={'pag':n,'xy':[round(m['x'],1),round(m['y'],1)],'lab':m['l'],'term':best[0] if best else None,'rele':rel,'tes':sorted(set(tesR)),'alt':[c for c in ch[1:3]]}
  leg=[]
  for n in pp:
    tx=pdf.pages[n-1].extract_text() or ''
    m=re.search(r'CIRCUIT BREAKERS(.*?)(RELAYS|CABLES SECTION|$)',tx,re.S)
    for l in (m.group(1).splitlines() if m else []):
      x=re.match(r'^\s*(I[A-Z]?\d{2}|ACB\d{2})\s+(.+)$',l.strip())
      if x and x.group(1) not in [a for a,b in leg]: leg.append([x.group(1),x.group(2).strip()])
  if not leg: leg=(t.get('termici') or {}).get('leg') or []
  nomiT={x['n'] for x in TT}
  leg=[x for x in leg if x[0] in nomiT]
  var={n:' '.join(x for x in re.findall(r'Valid only[^\n]*',pdf.pages[n-1].extract_text() or '')[:1]) for n in pp}
  OUT['q'][T]={'pag':pp,'var':var,'comp':comp,'cavi':cavi,'leg':leg,'kc':sorted(kc)}
  ok=sum(1 for v in cavi.values() if v['term']);stat.append((T,pp,len(desc),len(cavi),ok))
for s in stat: print(*s)
allp=sorted({n for v in OUT['q'].values() for n in v['pag']})
os.makedirs('img',exist_ok=True);tot=0
for n in allp:
  f=f'img/q{n}'
  if not os.path.exists(f+'.jpg'):
    subprocess.run(['pdftoppm','-f',str(n),'-l',str(n),'-r','160','-gray','-jpeg','-jpegopt','quality=62','-singlefile','/home/claude/booklet/b.pdf',f],check=True)
  b=open(f+'.jpg','rb').read();tot+=len(b)
  OUT['img']['img:%d'%n]={'m':'image/jpeg','b':base64.b64encode(b).decode(),'w':1191,'h':842}
json.dump(OUT,open('quadretti-C6322.json','w'),ensure_ascii=False,separators=(',',':'))
print(len(allp),'pagine',tot//1024,'KB jpg', os.path.getsize('quadretti-C6322.json')//1024,'KB json')
