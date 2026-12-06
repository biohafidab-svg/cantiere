import math,collections,sys,json
sys.path.insert(0,'/home/claude/strum')
from grafo2 import nodi,segs,pdf
from comp import UF
from etic import etichette
from cavi import CAVI,dps
def costruisci(n,gap=3.0,maxd=8):
  p=pdf.pages[n-1];S=segs(p)
  # capi: link al capo piu vicino di un altro segmento (reciproco), niente fusioni a catena
  P=[];G=collections.defaultdict(list);T=0.65
  for i,(k,pts) in enumerate(S):
    for e,q in ((0,pts[0]),(1,pts[-1])):
      P.append((k,q,i,e));G[(k,int(q[0]//T),int(q[1]//T))].append(len(P)-1)
  best=[None]*len(P)
  for j,(k,q,i,e) in enumerate(P):
    bd=T;bj=None
    for dx in(-1,0,1):
      for dy in(-1,0,1):
        for m in G[(k,int(q[0]//T)+dx,int(q[1]//T)+dy)]:
          if P[m][2]==i:continue
          d=math.dist(P[m][1],q)
          if d<=bd:bd=d;bj=m
    best[j]=bj
  link={}
  for j,m in enumerate(best):
    if m is not None and best[m]==j:link[j]=m
  vis=set();CH=[]
  for i0 in range(len(S)):
    if i0 in vis:continue
    # risali fino a un capo libero
    i,e=i0,0;seen={i0}
    while True:
      j=2*i+e
      if j not in link:break
      m=link[j];ni=P[m][2]
      if ni in seen:break
      seen.add(ni);i,e=ni,1-P[m][3]
    # ora (i,e) e il capo libero; percorri
    start_i,start_e=i,e;pts=[];cur,ce=i,e
    while True:
      vis.add(cur);sp=S[cur][1]
      pts.extend(sp if ce==0 else sp[::-1])
      j=2*cur+(1-ce)
      if j not in link:break
      m=link[j];ni=P[m][2]
      if ni in vis:break
      cur,ce=ni,P[m][3]
    L=sum(math.dist(pts[t],pts[t+1]) for t in range(len(pts)-1))
    CH.append({'k':S[i0][0],'pts':pts,'len':L})
  CH=[c for c in CH if c['len']>2]
  # unione capi vicini stesso colore (angoli, incroci)
  uf=UF();G=collections.defaultdict(list)
  def dirz(c,end):
    P=c['pts'];
    if end==0:a,b=P[min(3,len(P)-1)],P[0]
    else:a,b=P[-1-min(3,len(P)-1)],P[-1]
    L=math.dist(a,b) or 1;return ((b[0]-a[0])/L,(b[1]-a[1])/L)
  for ci,c in enumerate(CH):
    uf.f(ci)
    for end in(0,1):
      q=c['pts'][0 if end==0 else -1];G[(c['k'],int(q[0]//gap),int(q[1]//gap))].append((ci,end,q))
  for (k,gx,gy),L0 in list(G.items()):
    for dx in(-1,0,1):
      for dy in(-1,0,1):
        for (ci,e1,q1) in L0:
          for (cj,e2,q2) in G.get((k,gx+dx,gy+dy),[]):
            if cj<=ci or math.dist(q1,q2)>gap:continue
            d1=dirz(CH[ci],e1);d2=dirz(CH[cj],e2)
            # proseguimento: direzioni opposte (si guardano)
            if d1[0]*d2[0]+d1[1]*d2[1]<-0.7:uf.u(ci,cj)
  grp=collections.defaultdict(list)
  for ci in range(len(CH)):grp[uf.f(ci)].append(ci)
  # etichette
  Gs=collections.defaultdict(list)
  for ci,c in enumerate(CH):
    P=c['pts']
    for j in range(len(P)-1):Gs[(int(P[j][0]//10),int(P[j][1]//10))].append((ci,P[j],P[j+1]))
  E=[l for l in etichette(p,3.5,7.0) if l['t'] in CAVI]
  lab=collections.defaultdict(collections.Counter)
  for l in E:
    best=None
    for gx in range(int(l['x']//10)-1,int(l['x']//10)+2):
      for gy in range(int(l['y']//10)-1,int(l['y']//10)+2):
        for ci,a,b in Gs[(gx,gy)]:
          d=dps((l['x'],l['y']),a,b)
          if d<maxd and (best is None or d<best[0]):best=(d,ci)
    if best:lab[uf.f(best[1])][l['t']]+=1
  # passo 2: gruppi senza etichetta -> etichetta vicina a un capo
  for r,mem in grp.items():
    if lab.get(r):continue
    bestl=None
    for m in mem:
      for q in (CH[m]['pts'][0],CH[m]['pts'][-1]):
        for l in E:
          d=math.dist(q,(l['x'],l['y']))
          if d<16 and (bestl is None or d<bestl[0]):bestl=(d,l['t'])
    if bestl:lab[r][bestl[1]]+=1
  CV=[]
  for r,mem in grp.items():
    L=sum(CH[m]['len'] for m in mem)
    if L<15:continue
    CV.append({'k':CH[mem[0]]['k'],'lab':dict(lab.get(r,{})),'len':L,'poly':[CH[m]['pts'] for m in mem]})
  return p,CV,E
if __name__=='__main__':
  n=int(sys.argv[1]);p,CV,E=costruisci(n)
  tot=sum(c['len'] for c in CV);nol=sum(c['len'] for c in CV if not c['lab'])
  print('gruppi',len(CV),'senza',sum(1 for c in CV if not c['lab']),'quota lunghezza senza',round(nol/tot*100),'%')
  amb=[c['lab'] for c in CV if len(c['lab'])>1];print('ambigui',len(amb),amb[:12])
  by=collections.defaultdict(list)
  for c in CV:
    if c['lab']:by[max(c['lab'],key=c['lab'].get)].append(c)
  print({t:len(v) for t,v in sorted(by.items(),key=lambda x:int(x[0].split('/')[0]))})
