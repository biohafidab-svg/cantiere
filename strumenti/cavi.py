import math,collections,sys,json
sys.path.insert(0,'/home/claude/strum')
from rete import rete,catene,segs,pdf,etichette
CAVI=set('1 5 7 9 11 13 15 15/1 17 17/1 19 21 23 25 27 27/1 29 31 33 35 37 39 41 43 45 45/1 47 49 51 53 55 57 59 61 63 67 69 85 87 93 95 97 99 105 111 115 119 123 125 127 129 131 133 135 137 139 159 161 163 165 167 169'.split())
def dps(p,a,b):
  ax,ay=a;bx,by=b;px,py=p;dx,dy=bx-ax,by-ay;L=dx*dx+dy*dy
  t=0 if L==0 else max(0,min(1,((px-ax)*dx+(py-ay)*dy)/L));return math.hypot(px-ax-t*dx,py-ay-t*dy)
def cavi(n,maxd=8):
  p=pdf.pages[n-1];S=segs(p);ed,adj=rete(S);CH=catene(S,ed,adj)
  G=collections.defaultdict(list)
  for ci,c in enumerate(CH):
    for j in c['e']:
      pts=S[ed[j][0]][1];a,b=pts[0],pts[-1]
      G[(int(a[0]//10),int(a[1]//10))].append((ci,a,b))
  L=[l for l in etichette(p) if l['t'] in CAVI]
  lab=collections.defaultdict(collections.Counter)
  for l in L:
    best=None
    for gx in range(int(l['x']//10)-1,int(l['x']//10)+2):
      for gy in range(int(l['y']//10)-1,int(l['y']//10)+2):
        for ci,a,b in G[(gx,gy)]:
          d=dps((l['x'],l['y']),a,b)
          if d<maxd and (best is None or d<best[0]):best=(d,ci)
    if best:lab[best[1]][l['t']]+=1
  for ci,c in enumerate(CH):
    c['lab']=dict(lab.get(ci,{}))
    c['len']=sum(math.dist(S[ed[j][0]][1][0],S[ed[j][0]][1][-1]) for j in c['e'])
    c['pts']=[S[ed[j][0]][1][0] for j in c['e']]+[S[ed[c['e'][-1]][0]][1][-1]]
  return p,S,ed,CH,L
if __name__=='__main__':
  n=int(sys.argv[1]);p,S,ed,CH,L=cavi(n)
  big=[c for c in CH if c['len']>15]
  nol=[c for c in big if not c['lab']]
  print('catene>15pt',len(big),'senza etichetta',len(nol),'lung. senza',round(sum(c['len'] for c in nol)),'tot',round(sum(c['len'] for c in big)))
  amb=[c for c in big if len(c['lab'])>1];print('ambigue',len(amb),[c['lab'] for c in amb][:15])
  by=collections.defaultdict(list)
  for c in big:
    if c['lab']:by[max(c['lab'],key=c['lab'].get)].append(c)
  for t in sorted(by,key=lambda x:int(''.join(ch for ch in x if ch.isdigit()))):
    print(t,len(by[t]),dict(collections.Counter(c['k'] for c in by[t])),round(sum(c['len'] for c in by[t])))
