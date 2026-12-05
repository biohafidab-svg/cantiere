import pdfplumber,json,sys,os
from rails import segs
d=json.load(open('/home/claude/libretto/libretto-C6322.json'))
pag={}
for k,t in d['tipi'].items():
  for p in t['piante']: pag[p['pagina']]=p['img']
todo=[p for p in sorted(pag) if not os.path.exists('bin/%d.json'%p)]
lim=int(sys.argv[1]) if len(sys.argv)>1 else 99
for pg in todo[:lim]:
  pdf=pdfplumber.open('b.pdf');page=pdf.pages[pg-1]
  im=pag[pg];S=segs(page);x0,y0,x1,y1=im['x'],im['y'],im['x']+im['w'],im['y']+im['h']
  col=[];out=[];seen=set()
  for a,b,c in S:
    if not(x0-2<=a[0]<=x1+2 and y0-2<=a[1]<=y1+2):continue
    k=(round(a[0],1),round(a[1],1),round(b[0],1),round(b[1],1))
    if k in seen or (k[2],k[3],k[0],k[1]) in seen:continue
    seen.add(k);h='#%02x%02x%02x'%tuple(int(v*255) for v in c)
    if h not in col:col.append(h)
    out.append([*k,col.index(h)])
  json.dump({'c':col,'s':out},open('bin/%d.json'%pg,'w'),separators=(',',':'));print(pg,len(out),col,flush=True)
  pdf.close()
