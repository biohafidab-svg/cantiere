import pdfplumber,sys,collections,json,re,math
pdf=pdfplumber.open('/home/claude/pdf/b.pdf')
def col(c):
  if not isinstance(c,(tuple,list)) or len(c)!=3:return None
  r,g,b=[round(x,2) for x in c]
  return {(1,0,0):'R',(0,0.25,1):'B',(1,0,1):'M',(0,1,0):'G',(1,0.75,0):'O'}.get((r,g,b))
def segs(p):
  S=[]
  for o in p.objects.get('line',[])+p.objects.get('curve',[]):
    if abs(o.get('linewidth',0)-1.02)>0.05:continue
    k=col(o.get('stroking_color'))
    if not k:continue
    pts=o.get('pts') or [(o['x0'],o['top']),(o['x1'],o['bottom'])]
    pts=[(x,y) for x,y in pts]
    S.append((k,pts))
  return S
class UF:
  def __init__(s):s.p={}
  def f(s,a):
    s.p.setdefault(a,a)
    while s.p[a]!=a:s.p[a]=s.p[s.p[a]];a=s.p[a]
    return a
  def u(s,a,b):s.p[s.f(a)]=s.f(b)
def comps(S,tol=0.6):
  uf=UF();key=lambda q:(round(q[0]/tol),round(q[1]/tol))
  for i,(k,pts) in enumerate(S):
    for q in (pts[0],pts[-1]):
      kk=(k,)+key(q);uf.u(('s',i),('n',kk))
      # neighbours grid
      for dx in(-1,0,1):
        for dy in(-1,0,1):
          nb=(k,kk[1]+dx,kk[2]+dy)
          if ('n',nb) in uf.p:uf.u(('n',kk),('n',nb))
  G=collections.defaultdict(list)
  for i in range(len(S)):G[uf.f(('s',i))].append(i)
  return list(G.values())
if __name__=='__main__':
  n=int(sys.argv[1]);p=pdf.pages[n-1];S=segs(p);C=comps(S)
  C.sort(key=len,reverse=True)
  print('segs',len(S),'comps',len(C))
  for c in C[:25]:
    xs=[x for i in c for x,y in S[i][1]];ys=[y for i in c for x,y in S[i][1]]
    L=sum(math.dist(S[i][1][j],S[i][1][j+1]) for i in c for j in range(len(S[i][1])-1))
    print(S[c[0]][0],len(c),'len',round(L),'bbox',round(min(xs)),round(min(ys)),round(max(xs)),round(max(ys)))
  print('size hist',collections.Counter(min(len(c),20) for c in C))
