import json,math,sys
LIB='/mnt/user-data/uploads/libretto-C6322__3_.json'
d=json.load(open(LIB));T=json.loads(json.dumps(d['tipi']['PENTHOUSE']))
LEG=[['ACB01','220V CABIN LIGHT & SOCKET'],['ACB02','230V CABIN LIGHTS'],['ACB03','120V CABIN LIGHT & SOCKET'],['ACB04','230V CABIN ATISA POWER SUPPLY'],['ACB05','230V CABIN FAN COIL POWER SUPPLY'],['ACB06','230V CABIN FANCOIL POWER SUPPLY'],['ACB07','230V CABIN FANCOIL POWER SUPPLY'],['ACB08','230V CABIN SWITCH POWER SUPPLY'],['ACB09','230V EMERGENCY LIGHTS'],['ACB10','230V BLIND POWER SUPPLY'],['ACB11','230V TOILET HEATED FLOOR'],['ACB12','230V CABIN LIGHTS'],['ACB13','230V CABIN FANCOIL POWER SUPPLY'],['ACB14','230V CURTAIN POWER SUPPLY (solo DK7)'],['ACB15','230V SPA HEATER VAV BOX']]
T['termici']={'leg':LEG,'fonte':'legenda del quadretto, pag. 185 (foglio 184/213) · da confermare'}
# cavo: (morsetti, descrizione, keycard_fuori, pagina quadretto, termico, rele/dimmer)
C=[('1','1-2','230V key card power supply',1,183,'ACB01',''),('5','5-6','230V fan coil power supply',1,183,'ACB05',''),('7','7-8','230V fan coil power supply',1,183,'ACB06',''),
('9','9-10','230V fan coil power supply',1,183,'ACB07',''),('11','11-12','Toilet heated floor',1,183,'ACB11',''),('13','13-14','230V cabin sockets',1,183,'ACB01',''),
('15','15-16','230V cabin sockets living room',1,183,'ACB01',''),('15/1','15-16','Bar table sockets 230V (per entrambe le PH)',1,183,'ACB01',''),('17','17-18','230V toilet sockets',1,183,'ACB01',''),
('17/1','155-156','230V desk socket (anche PH DK7, cavo dal ponte sotto)',1,183,'ACB01',''),('19','19-20','Push button DALI living room',0,185,None,'segnale'),('21','21-22','Push button DALI dining + entrance',0,185,None,'segnale'),
('23','23-24','Push button DALI bedroom + bathroom',0,185,None,'segnale'),('25','25-26','Toilet light',0,184,'ACB02',''),('27','27-28','Blind power supply',0,184,'ACB10',''),
('27/1','153-154','Curtain power supply (solo DK7)',0,185,'ACB14',''),('29','29-30','Reading lamp bedroom',0,184,'ACB01','K1'),('31','31-32','Bedroom light',0,184,'ACB02',''),
('33','33-34','Dining light',0,184,'ACB12','K EM'),('35','35-36','Light living room',0,184,'ACB12','K EM'),('37','37-38','230V K.C. cabin sockets sofa + USB',0,184,'ACB01','K1'),
('39','39-40','Toilet razor socket',0,184,'ACB01','K1'),('41','41-42','To gateway ATISA',0,185,None,'segnale'),('43','43-44','120V cabin sockets living room',0,184,'ACB03','K2'),
('45','45-46','120V cabin sockets bedroom + bathroom',0,184,'ACB03','K2'),('45/1','157-158','120V desk socket (anche PH DK7, cavo dal ponte sotto)',0,184,'ACB03','K2'),
('47','47-48','Wall lamp balcony / outdoor floor lamp (10 cavi: 47a-47j)',0,184,'ACB01','V14'),('49','49-50','Strip LED jacuzzi stairs',0,184,'ACB01','V14'),
('51','51-52','Light living room - 2',0,184,'ACB12','K EM'),('53','53-54','Spotlight living room bus DALI',1,184,None,'V6 DALI'),('55','55-56','Spotlight living room bus DALI',1,184,None,'V6 DALI'),
('57','57-58','Spotlight entrance bus DALI',1,184,None,'V7 DALI'),('59','59-60','Spotlight bedroom bus DALI',1,184,None,'V8 DALI'),('61','61-62','Spotlight toilet bus DALI',1,184,None,'V5 DALI'),
('63','63-66','LED DND + LED PLS',0,183,'ACB01','V9'),('67','67-68','Spot light wardrobe',0,183,'ACB01','V11'),('69','69-70','Key card contact',1,184,None,'segnale'),
('85','85-86','Bathroom heated floor contact',0,183,None,'V11'),('87','87-90','Corridor LED signage',0,184,'ACB01',''),('93','93-94','Balcony light left side',0,183,'ACB01','V13'),
('95','95-96','Balcony light right side',0,183,'ACB01','V13'),('97','97-98','Balcony emergency light',0,185,'ACB09','V15'),('99','99-100','Cabin emergency light',0,184,'ACB09','K EM'),
('105','105-106','Lobby entrance cabin light (emergenza)',1,184,'ACB09',''),('111','111-114','Living blind & curtain (COM/UP/DOWN)',0,185,'ACB10','V16'),
('115','115-118','Dining blind & curtain (COM/UP/DOWN)',0,185,'ACB10','V16'),('119','119-122','Bedroom blind & curtain (COM/UP/DOWN)',0,185,'ACB10','V17'),
('123','123-124','230V cabin sockets',1,183,'ACB01',''),('125','125-126','230V switch power supply',1,183,'ACB08',''),('127','127-128','Junction box RFID',1,183,'ACB08',''),
('129','129-130','ATISA J.B. power supply',1,183,'ACB04',''),('131','131-132','Lobby mail box',1,183,'ACB01',''),('133','133-134','Buzzer',0,183,None,'V3'),
('135','135-136','230V fan coil power supply',1,183,'ACB13',''),('137','137-138','Table lamp / floor lamp living room (3 cavi: 137a-137c)',0,185,'ACB01','V18'),
('139','139-140','Table lamp bedroom desk',0,185,'ACB01','V18'),('159','159-160','SPA heater VAV box',1,185,'ACB15',''),('161','161-162','Fan coil dry contact',1,185,None,'K4'),
('163','163-164','Fan coil dry contact',1,185,None,'K4'),('165','165-166','Fan coil dry contact',1,185,None,'K4'),('167','167-168','Fan coil dry contact',1,185,None,'K4'),('169','169-170','Heater VAV box dry contact',1,185,None,'K4')]
vecchi={c['cavo']:c for c in T['cavi']}
cavi=[]
for n,m,desc,kc,pg,tm,rl in C:
  c=dict(vecchi.get(n,{}));a,b=m.split('-')
  c.update({'cavo':n,'morsetti':[a,b],'descrizione':desc,'fuoriKeyCard':bool(kc),'pagina':pg,'termico':tm,'termicoDubbio':True,'comando':rl or None,
   'dubbi':['letto dal quadretto PD*215XT: da confermare']})
  if tm is None:c.pop('termico')
  cavi.append(c)
for n,c in vecchi.items():
  if n not in {x['cavo'] for x in cavi}:c=dict(c);c['dubbi']=list(c.get('dubbi') or [])+['non trovato nel quadretto: da controllare'];cavi.append(c)
T['cavi']=cavi
COLC={'R':'r','B':'b','M':'m','G':'g','O':'o'}
def rdp(P,eps=0.5):
  if len(P)<3:return P
  a,b=P[0],P[-1];dx,dy=b[0]-a[0],b[1]-a[1];L=math.hypot(dx,dy) or 1e-9
  i,dm=0,0
  for k in range(1,len(P)-1):
    d_=abs(dy*(P[k][0]-a[0])-dx*(P[k][1]-a[1]))/L
    if d_>dm:i,dm=k,d_
  if dm>eps:return rdp(P[:i+1],eps)[:-1]+rdp(P[i:],eps)
  return [a,b]
def rnd(P):return [[round(x,1),round(y,1)] for x,y in P]
def metti_pianta(pag,dat,punti_extra=()):
  pi=next(p for p in T['piante'] if p['pagina']==pag)
  liv=[];arr={}
  for n,L in dat['cavi'].items():
    for it in L:
      for P in it['poly']:
        Q=rnd(rdp(P))
        if len(Q)<2:continue
        liv.append({'tipo':'linea','cavo':n,'colore':COLC.get(it['col'],'r'),'pts':Q})
        for e in (Q[0],Q[-1]):arr.setdefault(n,[]).append(e)
  # capi interni (giunte tra pezzi dello stesso cavo) non sono arrivi
  for n,E in list(arr.items()):
    keep=[]
    for i,e in enumerate(E):
      if sum(1 for j,f in enumerate(E) if j!=i and math.dist(e,f)<4)==0 and not any(math.dist(e,k)<3 for k in keep):keep.append(e)
    arr[n]=keep
  for n,xy,ruolo in punti_extra:
    if ruolo=='catena':arr.setdefault('_cat_'+n,[]).append(xy)
  for k in [k for k in arr if k.startswith('_cat_')]:arr[k[5:]]=arr.pop(k)
  for n,xy,ruolo in punti_extra:liv.append({'tipo':'punto','cavo':n,'ruolo':'arrivo','xy':xy})
  pi['livelli']=liv;pi['cavi']=arr
  pi['altre']=[{'c':COLC.get(it['col'],'r'),'pts':rnd(rdp(P))} for it in dat['senza'] for P in it['poly'] if len(P)>1]
  pi['senzaPercorso']=[];pi['auto']='cavi letti dal PDF in automatico (v0.23): da confermare'
  return len(liv)
D8=json.load(open('/home/claude/out/ph-DK8.json'));D7=json.load(open('/home/claude/out/ph-DK7.json'))
cat=[]
for c in D8['luci']['catene']:
  if not c['punti']:continue
  cat.append({'g':c['g'],'ponte':'DK8','pag':198,'cavi':c['cavi'][:2],'punti':[[p['x'],p['y']] for p in c['punti']],'num':[p['num'] for p in c['punti']]})
extra=[]
for c in cat:
  for k,xy in enumerate(c['punti']):
    for n in c['cavi']:extra.append((n,xy,'catena'))
print('DK8 pav',metti_pianta(195,D8['pavimento']),'sof',metti_pianta(198,D8['soffitto'],extra))
print('DK7 pav',metti_pianta(203,D7['pavimento']),'sof',metti_pianta(207,D7['soffitto']))
T['catene']=cat
T['nota']='v0.23: cavi tracciati in automatico sulle pagine intere (195, 198, 203, 207), catene del cucito DK8 dalla pagina luci, termici ACB dalla legenda: tutto da confermare'
out={'tipo':'cantiere-penthouse','versione':1,'progetto':'C6322','T':'PENTHOUSE','fonte':'booklet A6F530205 rev. 04, estrazione automatica','t':T}
json.dump(out,open('/home/claude/out/penthouse-C6322.json','w'),separators=(',',':'),ensure_ascii=False)
import os;print('MB',round(os.path.getsize('/home/claude/out/penthouse-C6322.json')/1e6,2),'cavi',len(cavi),'catene',len(cat))
