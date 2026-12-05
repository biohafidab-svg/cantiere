import pdfplumber,json,re
d=json.load(open('/home/claude/libretto/libretto-C6322.json'))
pdf=pdfplumber.open('b.pdf');R={}
for k,t in d['tipi'].items():
  pg=(t.get('pagine') or {}).get('potenza') or []
  leg=[];dim=[]
  for n in pg:
    tx=pdf.pages[n-1].extract_text() or ''
    m=re.search(r'CIRCUIT BREAKERS(.*?)(RELAYS|CABLES SECTION)',tx,re.S)
    if m:
      for l in m.group(1).splitlines():
        x=re.match(r'^\s*(I[A-Z]?\d{2})\s+(.*)$',l.strip())
        if x and x.group(1) not in [a for a,b in leg]: leg.append((x.group(1),x.group(2).strip()))
    for x in re.finditer(r'\b(D\d)\s+[\d.]+\s*-\s*Master Dimmer',tx): 
      if x.group(1) not in dim: dim.append(x.group(1))
  R[k]={'pag':pg,'leg':leg,'dim':dim}
  print(k,pg,leg,dim)
json.dump(R,open('termici.json','w'),ensure_ascii=False)
