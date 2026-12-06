import pdfplumber,numpy as np,sys
pdf=pdfplumber.open('/home/claude/pdf/b.pdf')
def mappa(n,res=2.0):
  p=pdf.pages[n-1];W,H=int(p.width/res)+1,int(p.height/res)+1;M=np.zeros((H,W),np.float32)
  for o in p.lines+p.curves:
    c=str(o.get('stroking_color'))
    if '0.50196' not in c:continue   # architettura grigia
    pts=o.get('pts') or []
    for (x0,y0),(x1,y1) in zip(pts,pts[1:]):
      L=max(abs(x1-x0),abs(y1-y0))/res;k=int(L)+1
      for t in np.linspace(0,1,k+1):
        x=int((x0+(x1-x0)*t)/res);y=int((y0+(y1-y0)*t)/res)
        if 0<=x<W and 0<=y<H:M[y,x]=1
  return M
def shift(a,b,s=1.0):
  # trova scala e traslazione di b su a
  A=np.fft.fft2(a);best=None
  from scipy.ndimage import zoom
  for sc in np.arange(0.86,0.90,0.002) if s else [1.0]:
    bb=zoom(b,sc,order=0)
    B=np.zeros_like(a);h=min(a.shape[0],bb.shape[0]);w=min(a.shape[1],bb.shape[1]);B[:h,:w]=bb[:h,:w]
    C=np.fft.ifft2(A*np.conj(np.fft.fft2(B))).real
    i=np.unravel_index(C.argmax(),C.shape);v=C[i]/(np.sqrt(a.sum()*B.sum())+1e-9)
    if best is None or v>best[0]:best=(v,sc,i)
  return best
if __name__=='__main__':
  a,b=int(sys.argv[1]),int(sys.argv[2]);res=1.5
  A=mappa(a,res);B=mappa(b,res)
  v,sc,(dy,dx)=shift(A,B)
  H,W=A.shape
  if dy>H/2:dy-=H
  if dx>W/2:dx-=W
  print('score',round(v,3),'scala',round(sc,3),'dx',dx*res,'dy',dy*res)
