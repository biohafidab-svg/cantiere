import pdfplumber,math,collections,sys,json
sys.path.insert(0,'/home/claude/strum')
from etic import etichette
pdf=pdfplumber.open('/home/claude/pdf/b.pdf')
def nero(o):
  c=o.get('stroking_color');return o.get('linewidth',1)<0.5 and (c in ((0.0,0.0,0.0),(0,),[0],0) or str(c) in ('(0.0, 0.0, 0.0)','0','(0,)'))
def luci(n,T=1.2):
  p=pdf.pages[n-1]
  GR=etichette(p,10,16,r'[A-Z]{2,4}\d{0,2}(-[LR])?')
  NU=etichette(p,4.5,7,r'\d{1,2}')
  S=[o['pts'] for o in p.curves+p.lines if nero(o) and o.get('pts') and math.dist(o['pts'][0],o['pts'][-1])>0.5]
  P=[];G=collections.defaultdict(list)
  for i,pts in enumerate(S):
    for e,q in ((0,pts[0]),(1,pts[-1])):P.append((q,i,e));G[(int(q[0]//T),int(q[1]//T))].append(len(P)-1)
  def vicini(q,r):
    out=[]
    for dx in range(-int(r//T)-1,int(r//T)+2):
      for dy in range(-int(r//T)-1,int(r//T)+2):
        for m in G[(int(q[0]//T)+dx,int(q[1]//T)+dy)]:
          d=math.dist(P[m][0],q)
          if d<=r:out.append((d,m))
    return sorted(out)
  res=[]
  for g in GR:
    # capo libero piu vicino al nome
    c=vicini((g['x'],g['y']),45)
    if not c:res.append({'g':g['t'],'punti':[],'nota':'nessuna linea'});continue
    d,m=c[0];q,i,e=P[m]
    used={i};cur,ce=i,e;pts=[];path=[]
    while True:
      sp=S[cur] if ce==0 else S[cur][::-1]
      path.extend(sp)
      end=sp[-1];pts.append(end)
      nx=[(dd,mm) for dd,mm in vicini(end,T) if P[mm][1] not in used]
      if not nx:break
      dd,mm=nx[0];used.add(P[mm][1]);cur,ce=P[mm][1],P[mm][2]
      if len(used)>200:break
    # numeri vicini ai punti
    out=[]
    for k,q in enumerate(pts):
      b=None
      for nn in NU:
        dd=math.dist(q,(nn['x'],nn['y']))
        if dd<14 and (b is None or dd<b[0]):b=(dd,nn['t'])
      out.append({'n':k+1,'x':round(q[0],1),'y':round(q[1],1),'num':b[1] if b else None})
    res.append({'g':g['t'],'punti':out,'path':[(round(x,1),round(y,1)) for x,y in path]})
  return res
if __name__=='__main__':
  R=luci(int(sys.argv[1]))
  for r in sorted(R,key=lambda r:r['g']):
    print(r['g'],len(r['punti']),[p['num'] for p in r['punti']])
