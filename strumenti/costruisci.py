import json,os,copy
d=json.load(open('/home/claude/libretto/libretto-C6322.json'))
TM=json.load(open('/home/claude/booklet/termici.json'))
BASE={'S01F':'S01','S02':'S01','SS01I':'SS01','SS02C':'SS02B','SS04B':'SS04'}
DEF=TM['S01']['leg']
def trova(leg,parola):
  for i,t in leg:
    if parola in t.lower(): return i
  return None
def termico(desc,leg):
  x=desc.lower()
  if '127v' in x or '127 v' in x: return trova(leg,'127v')
  if 'corridor cleaning' in x: return trova(leg,'corridor cleaning')
  if 'emergency' in x: return trova(leg,'emergency')
  if 'fan coil' in x and 'power' in x: return trova(leg,'fan coil')
  if any(w in x for w in ['contact','mail box','buzzer','signal']): return None
  return trova(leg,'lights & sockets')
for k,t in d['tipi'].items():
  if not t.get('cavi') and k in BASE:
    b=BASE[k];t['cavi']=copy.deepcopy(d['tipi'][b]['cavi'])
    for c in t['cavi']: c['dubbi']=list(c.get('dubbi') or [])+['descrizione presa da %s: da confermare'%b]
    print(k,'<-',b,len(t['cavi']))
  tm=TM.get(BASE.get(k,k)) or {'leg':[],'dim':[]}
  leg=tm['leg'] or DEF;fonte=('schema pagine %s'%','.join(map(str,tm['pag']))) if tm['leg'] else 'legenda standard (non letta per questo tipo)'
  t['termici']={'leg':leg,'fonte':fonte}
  for c in t.get('cavi',[]):
    tt=termico(c.get('descrizione',''),leg)
    if tt: c['termico']=tt;c['termicoDubbio']=True
    x=c.get('descrizione','').lower()
    if 'downlight' in x and 'D1' in tm['dim']: c['dimmer']='D1'
    if 'strip' in x and 'D2' in tm['dim']: c['dimmer']='D2'
B={}
for f in os.listdir('/home/claude/booklet/bin'):
  b=json.load(open('/home/claude/booklet/bin/'+f));gr=[i for i,c in enumerate(b['c']) if c[1:3]==c[3:5]==c[5:7]]
  b['s']=[[round(x[0]*2),round(x[1]*2),round(x[2]*2),round(x[3]*2),x[4]] for x in b['s'] if x[4] not in gr];b['s']=[x for x in b['s'] if (x[0],x[1])!=(x[2],x[3])];b['k']=2;B[f[:-5]]=b
d['binari']=B;d['versione']=(d.get('versione') or 1)+1 if isinstance(d.get('versione'),int) else 2
d['note']='v0.19: descrizioni dal tipo base (da confermare), termici dalle regole (da confermare), linee del disegno per il tracciamento che segue'
json.dump(d,open('/home/claude/libretto2/libretto-C6322.json','w'),separators=(',',':'),ensure_ascii=False)
print('binari',len(B),'MB',os.path.getsize('/home/claude/libretto2/libretto-C6322.json')/1e6)
for k,t in d['tipi'].items(): print(k,len(t['cavi']),sum(1 for c in t['cavi'] if c.get('termico')),t['termici']['fonte'])
