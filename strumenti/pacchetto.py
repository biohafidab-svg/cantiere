import sys,json,math,collections
sys.path.insert(0,'/home/claude/strum')
from cavi2 import costruisci
from luci2 import luci
def lab(c):return max(c['lab'],key=c['lab'].get) if c['lab'] else None
def tavola(n):
  p,CV,E=costruisci(n)
  cav=collections.defaultdict(list);senza=[]
  for c in CV:
    t=lab(c);poly=[[[round(x,1),round(y,1)] for x,y in P] for P in c['poly']]
    item={'col':c['k'],'poly':poly,'len':round(c['len']),'certo':bool(c['lab']) and len(c['lab'])==1}
    (cav[t].append(item) if t else senza.append(item))
  return {'pag':n,'w':round(p.width),'h':round(p.height),'cavi':cav,'senza':senza}
def catene(nl,sof,tr=(1,0,0)):
  R=luci(nl);out=[]
  sc,tx,ty=tr
  for r in R:
    for p in r['punti']:p['x']=round(p['x']*sc+tx,1);p['y']=round(p['y']*sc+ty,1)
    r['path']=[(round(x*sc+tx,1),round(y*sc+ty,1)) for x,y in r.get('path',[])]
  # indice tratti etichettati del soffitto
  idx=[]
  for t,L in sof['cavi'].items():
    for it in L:
      for P in it['poly']:
        for q in P[::2]:idx.append((q,t))
  G=collections.defaultdict(list)
  for q,t in idx:G[(int(q[0]//8),int(q[1]//8))].append((q,t))
  for r in R:
    pts=r['punti']
    nums=[(k,int(p['num'])) for k,p in enumerate(pts) if p['num']]
    if len(nums)>=2 and nums[-1][1]<nums[0][1]:pts=pts[::-1]
    # togli il capo della linea guida se non e un punto
    if pts and not pts[0]['num'] and len(pts)>1 and pts[1]['num']=='1':pts=pts[1:]
    if len(pts)>1 and pts[0]['num']=='1' and pts[1]['num']=='1':pts=pts[1:]
    cc=collections.Counter()
    for p in pts:
      seen=set()
      for dx in(-1,0,1):
        for dy in(-1,0,1):
          for q,t in G[(int(p['x']//8)+dx,int(p['y']//8)+dy)]:
            if math.dist(q,(p['x'],p['y']))<7 and t not in seen:seen.add(t);cc[t]+=1
    coppia=[t for t,v in cc.most_common(3) if v>=max(2,len(pts)//3)]
    punti=[{'n':k+1,'x':p['x'],'y':p['y'],'num':p['num']} for k,p in enumerate(pts)]
    ok=sum(1 for p in punti if p['num'] and int(p['num'])==p['n'])
    out.append({'g':r['g'],'cavi':coppia,'punti':punti,'num_ok':ok,'path':r.get('path',[])})
  return out
if __name__=='__main__':
  pon=sys.argv[1];pav,sof,luc=map(int,sys.argv[2:5])
  if luc==0:
    P=tavola(pav);S=tavola(sof)
    d={'tipo':'cantiere-penthouse','ver':1,'ponte':pon,'stato':'da confermare','pavimento':P,'soffitto':S,'luci':None}
    json.dump(d,open(f'/home/claude/out/ph-{pon}.json','w'),separators=(',',':'))
    for t in ('pavimento','soffitto'):
      x=d[t];print(t,x['pag'],'cavi',len(x['cavi']),sorted(x['cavi'],key=lambda s:int(s.split('/')[0])),'senza',len(x['senza']))
    sys.exit()
  import allinea
  A=allinea.mappa(sof,1.5);B=allinea.mappa(luc,1.5)
  import numpy as np
  allinea_np=np
  v,sc,(dy,dx)=allinea.shift(A,B)
  H,W=A.shape
  if dy>H/2:dy-=H
  if dx>W/2:dx-=W
  tr=(sc,dx*1.5,dy*1.5);print('allineamento',round(v,3),tr)
  P=tavola(pav);S=tavola(sof);C=catene(luc,S,tr)
  d={'tipo':'cantiere-penthouse','ver':1,'ponte':pon,'stato':'da confermare','pavimento':P,'soffitto':S,'luci':{'pag':luc,'su':sof,'trasf':tr,'catene':C}}
  json.dump(d,open(f'/home/claude/out/ph-{pon}.json','w'),separators=(',',':'))
  for t in ('pavimento','soffitto'):
    x=d[t];print(t,x['pag'],'cavi',len(x['cavi']),sorted(x['cavi'],key=lambda s:int(s.split('/')[0])),'senza',len(x['senza']))
  for c in sorted(C,key=lambda c:c['g']):print(c['g'],len(c['punti']),'num ok',c['num_ok'],c['cavi'])
