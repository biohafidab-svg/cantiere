import math,collections,sys
sys.path.insert(0,'/home/claude/strum')
from comp import segs,pdf,UF
def nodi(S,tol=1.0):
  P=[];G=collections.defaultdict(list)
  for i,(k,pts) in enumerate(S):
    for e,q in ((0,pts[0]),(1,pts[-1])):
      P.append((k,q,i,e))
  uf=UF()
  for j,(k,q,i,e) in enumerate(P):
    gx,gy=int(q[0]//tol),int(q[1]//tol)
    for dx in(-1,0,1):
      for dy in(-1,0,1):
        for m in G[(k,gx+dx,gy+dy)]:
          if math.dist(P[m][1],q)<=tol:uf.u(m,j)
    G[(k,gx,gy)].append(j);uf.f(j)
  node={};
  for j,(k,q,i,e) in enumerate(P):node[(i,e)]=uf.f(j)
  return node
if __name__=='__main__':
  p=pdf.pages[int(sys.argv[1])-1];S=segs(p)
  for tol in(0.05,0.15,0.3):
    node=nodi(S,tol);deg=collections.Counter(node.values())
    print(tol,collections.Counter(min(v,6) for v in deg.values()))
