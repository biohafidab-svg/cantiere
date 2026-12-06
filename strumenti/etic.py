import pdfplumber,math,re,collections,sys
def etichette(p,smin=3.5,smax=5.3,pat=r'\d{1,3}(/\d)?[A-Z]?'):
  ch=[c for c in p.chars if smin<c['size']<smax and c['text'].strip()]
  tutti=[c for c in p.chars if c['size']>1.5]
  out=[];used=set()
  info=[]
  for c in ch:
    a,b,cc,d,e,f=c['matrix'];L=math.hypot(a,b) or 1
    ux,uy=a/L,-b/L  # direction in top-left coords (y down)
    cx=e;cy=p.height-f
    info.append((cx,cy,ux,uy,c))
  # grid
  G=collections.defaultdict(list)
  for i,t in enumerate(info):G[(int(t[0]//16),int(t[1]//16))].append(i)
  for i,(x,y,ux,uy,c) in enumerate(info):
    if i in used:continue
    grp=[i];used.add(i);stack=[i]
    while stack:
      j=stack.pop();xj,yj=info[j][0],info[j][1]
      for dx in(-1,0,1):
        for dy in(-1,0,1):
          for k in G[(int(xj//16)+dx,int(yj//16)+dy)]:
            if k in used:continue
            xk,yk,uxk,uyk,_=info[k]
            if abs(uxk-ux)>.05 or abs(uyk-uy)>.05:continue
            # along-direction distance small, perpendicular small
            vx,vy=xk-xj,yk-yj;al=vx*ux+vy*uy;pe=-vx*uy+vy*ux
            if abs(pe)<1.2 and abs(al)<max(info[j][4]['size'],info[k][4]['size'])*1.25:
              used.add(k);grp.append(k);stack.append(k)
    grp.sort(key=lambda k:info[k][0]*ux+info[k][1]*uy)
    t=''.join(info[k][4]['text'] for k in grp)
    # scarta se attaccato ad altri caratteri (es. 3X1,5)
    attaccato=False
    for kk in (grp[0],grp[-1]):
      xk,yk=info[kk][0],info[kk][1]
      for c2 in tutti:
        if any(c2['text']==info[g][4]['text'] and abs(c2['x0']-info[g][4]['x0'])<0.3 and abs(c2['top']-info[g][4]['top'])<0.3 for g in grp):continue
        vx=c2['matrix'][4]-xk;vy=p.height-c2['matrix'][5]-yk
        if abs(vx*ux+vy*uy)<c['size']*1.3 and abs(-vx*uy+vy*ux)<1.2 and c2['text'].strip():attaccato=True;break
      if attaccato:break
    if not attaccato and re.fullmatch(pat,t):
      xs=[info[k][0] for k in grp];ys=[info[k][1] for k in grp]
      out.append({'t':t,'x':sum(xs)/len(xs),'y':sum(ys)/len(ys),'u':(round(ux,2),round(uy,2)),'s':round(c['size'],1)})
  return out
if __name__=='__main__':
  pdf=pdfplumber.open('/home/claude/pdf/b.pdf')
  for n in map(int,sys.argv[1:]):
    E=etichette(pdf.pages[n-1])
    T=collections.Counter(e['t'] for e in E)
    print(n,len(E),sorted(T.items(),key=lambda x:(int(re.match(r'\d+',x[0]).group()),x[0])))
