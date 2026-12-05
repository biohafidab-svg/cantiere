import pdfplumber,re,json,sys
def etich(p):
  ch=[c for c in p.chars if c['size']<6.5 and not c.get('upright',True) and c['text'].strip()]
  ch.sort(key=lambda c:(round(c['x0']*2)/2,-c['top']))
  G=[]
  for c in ch:
    for g in G:
      if abs(g['x']-c['x0'])<1.6 and min(abs(c['top']-g['y0']),abs(c['top']-g['y1']))<4.5:
        g['c'].append(c);g['y0']=min(g['y0'],c['top']);g['y1']=max(g['y1'],c['bottom']);break
    else: G.append({'x':c['x0'],'y0':c['top'],'y1':c['bottom'],'c':[c]})
  out=[]
  for g in G:
    t=''.join(c['text'] for c in sorted(g['c'],key=lambda c:-c['top']))
    if re.fullmatch(r'[+-]?[A-Z]{1,2}\d{0,3}',t): out.append({'t':t.lstrip('+-'),'x':g['x'],'y':(g['y0']+g['y1'])/2})
  return out
def pagina(p):
  W=p.extract_words(extra_attrs=['size'])
  T=[w for w in W if re.fullmatch(r'I[A-Z]?\d{2}|ACB\d{2}',w['text']) and w['size']>7.5]
  R=[w for w in W if 6.4<w['size']<10 and re.fullmatch(r'(K|KD|KT|KL|KSE|D|V|KK|EM)\d*',w['text'])]
  # nomi relè su due parole (K K, K EM)
  RR=[]
  for w in sorted(R,key=lambda w:w['x0']):
    if RR and abs(RR[-1]['top']-w['top'])<2 and w['x0']-RR[-1]['x1']<6 and not re.search(r'\d',RR[-1]['text']):
      RR[-1]={**RR[-1],'text':RR[-1]['text']+w['text'],'x1':w['x1']}
    else: RR.append(dict(w))
  R=[r for r in RR if r['text']!='V2' or True]
  M=[w for w in W if 9.5<w['size']<14.5 and re.fullmatch(r'\d{1,3}',w['text'])]
  L=etich(p)
  A=[w for w in W if w['text'] in('A1','A2')]
  def cx(w):return (w['x0']+w['x1'])/2
  rel=[]
  for r in R:
    rel.append({'n':r['text'],'x':cx(r),'y':(r['top']+r['bottom'])/2,'in':{},'out':{}})
  term=[{'n':t['text'],'x':cx(t),'y':(t['top']+t['bottom'])/2,'out':set(),'in':set()} for t in T]
  mor=[{'c':m['text'],'x':cx(m),'y':(m['top']+m['bottom'])/2,'l':[]} for m in M]
  for l in L:
    # morsetto: etichetta 30-45 sopra il numero
    cand=[m for m in mor if -48<l['y']-m['y']<-25 and abs(l['x']-m['x'])<14]
    if cand: min(cand,key=lambda m:abs(l['x']-m['x']))['l'].append(l['t']);continue
    cand=[t for t in term if 0<l['x']-t['x']<55 and abs(l['y']-t['y'])<45]
    if cand:
      t=min(cand,key=lambda t:l['x']-t['x']);(t['out'] if l['y']>t['y'] else t['in']).add(l['t']);continue
    cand=[r for r in rel if abs(l['y']-r['y'])<46 and abs(l['x']-r['x'])<28]
    if cand:
      r=min(cand,key=lambda r:abs(l['x']-r['x']))
      col=round(l['x'])
      coil=any(abs(a['x0']-l['x'])<6 and abs((a['top']+a['bottom'])/2-r['y'])<25 for a in A)
      k=('c' if coil else '')+str(col)
      (r['out'] if l['y']>r['y'] else r['in'])[k]=l['t']
  # catene
  def su(lab,dep=0,vis=None):
    vis=vis or set()
    if dep>5 or lab in vis:return []
    vis.add(lab);res=[]
    for t in term:
      if lab in t['out']: res.append([t['n']])
    for r in rel:
      for k,v in r['out'].items():
        if v==lab and not k.startswith('c'):
          # colonna ingresso più vicina
          ks=[kk for kk in r['in'] if not kk.startswith('c')]
          if not ks:continue
          ki=min(ks,key=lambda kk:abs(int(kk)-int(k)))
          if abs(int(ki)-int(k))>3:continue
          for c in su(r['in'][ki],dep+1,vis): res.append(c+[r['n']])
    return res
  cat={}
  for m in mor:
    ch=[]
    for lab in m['l']:
      for c in su(lab): 
        if c not in ch: ch.append(c)
    cat[m['c']]={'l':m['l'],'cat':ch}
  return {'w':p.width,'h':p.height,'T':[{k:(sorted(v) if isinstance(v,set) else v) for k,v in t.items()} for t in term],'R':rel,'M':[{k:v for k,v in m.items()} for m in mor],'cat':cat}
if __name__=='__main__':
  pdf=pdfplumber.open('/home/claude/booklet/b.pdf')
  for n in map(int,sys.argv[1:]):
    r=pagina(pdf.pages[n-1])
    print(n,[ (t['n'],t['out']) for t in r['T']])
    print([ (x['n'],x['in'],x['out']) for x in r['R']])
    for c,v in r['cat'].items(): print(' ',c,v['l'],v['cat'])
