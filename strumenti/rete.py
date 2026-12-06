import math,collections,sys
sys.path.insert(0,'/home/claude/strum')
from grafo2 import nodi,segs,pdf
from etic import etichette
def rete(S,tol=0.5):
  node=nodi(S,tol)
  ed=[];adj=collections.defaultdict(list)
  for i,(k,pts) in enumerate(S):
    a,b=node[(i,0)],node[(i,1)]
    if a==b:continue
    ed.append((i,a,b));adj[a].append(len(ed)-1);adj[b].append(len(ed)-1)
  return ed,adj
def catene(S,ed,adj):
  vis=set();CH=[]
  for s in range(len(ed)):
    if s in vis:continue
    vis.add(s);ch=[s];ends=[]
    for side in(2,1):
      cur=s;n=ed[s][side];seq=[]
      while len(adj[n])==2:
        nx=[j for j in adj[n] if j!=cur][0]
        if nx in vis:break
        vis.add(nx);seq.append(nx);cur=nx;e=ed[nx];n=e[2] if e[1]==n else e[1]
      ends.append(n)
      ch=ch+seq if side==2 else seq[::-1]+ch
    CH.append({'e':ch,'ends':ends,'k':S[ed[s][0]][0]})
  return CH
if __name__=='__main__':
  p=pdf.pages[int(sys.argv[1])-1];S=segs(p);ed,adj=rete(S)
  print('deg',collections.Counter(min(len(v),6) for v in adj.values()))
  CH=catene(S,ed,adj);print('catene',len(CH));
  L=sorted((sum(math.dist(*[S[ed[j][0]][1][0],S[ed[j][0]][1][-1]]) for j in c['e']),c['k']) for c in CH)[::-1]
  print([ (round(a),k) for a,k in L[:30]])
  print(collections.Counter(min(int(a//20)*20,400) for a,k in L))
