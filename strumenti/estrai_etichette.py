"""Etichette dei disegni penthouse: numeri dei cavi e scritte (anche girate in verticale), in coordinate della pagina.
Uso: python3 estrai_etichette.py libretto.pdf 195,198,199,203,207 > etichette.json   (file PRIVATO: non va su GitHub)"""
import pdfplumber, re, sys, json, collections

NUM = re.compile(r'^\d{1,3}(/\d{1,2})?$')
TEC = re.compile(r'HF-P|LSZH|3G1|2X1|CAT')


def orient(c):
    a, b = c['matrix'][0], c['matrix'][1]
    if abs(a) >= abs(b):
        return 'H' if a > 0 else 'U'
    return 'P' if b > 0 else 'M'


def gruppi(cs, o):
    """caratteri della stessa direzione → frasi (lista di parole), nell'ordine di lettura"""
    vert = o in 'PM'
    riga = (lambda c: round((c['x0'] + c['x1']) / 2 / 1.5)) if vert else (lambda c: round((c['top'] + c['bottom']) / 2 / 1.5))
    pos0 = (lambda c: c['top']) if vert else (lambda c: c['x0'])
    pos1 = (lambda c: c['bottom']) if vert else (lambda c: c['x1'])
    R = collections.defaultdict(list)
    for c in cs:
        R[riga(c)].append(c)
    for L in R.values():
        L.sort(key=pos0)
        fr = [[L[0]]]
        for c in L[1:]:
            p = fr[-1][-1]
            sz = max(1.0, (p['x1'] - p['x0']) if vert else (p['bottom'] - p['top']))
            if pos0(c) - pos1(p) > sz * 1.1:
                fr.append([c])
            else:
                fr[-1].append(c)
        for f in fr:
            seq = list(reversed(f)) if o in 'UP' else f
            t, prec = '', None
            for c in seq:
                if prec is not None:
                    sz = max(1.0, (prec['x1'] - prec['x0']) if vert else (prec['bottom'] - prec['top']))
                    gap = abs(pos0(c) - pos1(prec)) if o in 'HM' else abs(pos0(prec) - pos1(c))
                    if gap > sz * .28 and not t.endswith(' '):
                        t += ' '
                t += c['text']
                prec = c
            t = re.sub(r'\s+', ' ', t).strip()
            if not t:
                continue
            x = sum((c['x0'] + c['x1']) / 2 for c in f) / len(f)
            y = sum((c['top'] + c['bottom']) / 2 for c in f) / len(f)
            yield round(x, 1), round(y, 1), t, (0 if o in 'HU' else 1)


def pagina(pg):
    out_n, out_w = [], []
    per = collections.defaultdict(list)
    for c in pg.chars:
        if c['text'].strip():
            per[orient(c)].append(c)
    for o, cs in per.items():
        for x, y, t, v in gruppi(cs, o):
            for tok in t.split(' '):
                if NUM.match(tok) and len(t.split(' ')) <= 3:
                    out_n.append([x, y, tok, v])
            if re.search(r'[A-Za-z]{3}', t) and not TEC.search(t) and len(t) < 60:
                out_w.append([x, y, t, v])
    return {'n': out_n, 'w': out_w}


def partenze(pg, r):
    """partenze dal quadro: numeri dei cavi appena fuori dal bordo del riquadro POWER DISTRIBUTION"""
    dw = [w for w in r['w'] if 'DISTRIBUTION' in w[2].upper().replace(' ', '') and not re.search(r'CABIN|ELECTRICAL|FOR', w[2].upper())]
    if not dw:
        return {}
    cx, cy = dw[0][0], dw[0][1]
    R = []
    for q in list(pg.rects) + [{'x0': min(l['x0'], l['x1']), 'x1': max(l['x0'], l['x1']), 'top': min(l['top'], l['bottom']), 'bottom': max(l['top'], l['bottom'])} for l in []]:
        if q['x0'] < cx < q['x1'] and q['top'] < cy < q['bottom']:
            a = (q['x1'] - q['x0']) * (q['bottom'] - q['top'])
            if a > 2000:
                R.append((a, q))
    if not R:
        return {}
    q = min(R, key=lambda z: z[0])[1]
    x0, x1, y0, y1 = q['x0'], q['x1'], q['top'], q['bottom']
    out = {}
    for x, y, t, v in r['n']:
        if not (x0 - 22 < x < x1 + 22 and y0 - 22 < y < y1 + 22):
            continue
        e = min((abs(x - x0), 'l'), (abs(x - x1), 'r'), (abs(y - y0), 't'), (abs(y - y1), 'b'))
        if e[0] > 22:
            continue
        px, py = {'l': (x0, y), 'r': (x1, y), 't': (x, y0), 'b': (x, y1)}[e[1]]
        px, py = min(max(px, x0), x1), min(max(py, y0), y1)
        if t not in out:
            out[t] = [round(px, 1), round(py, 1)]
    return out


def main():
    pdf = pdfplumber.open(sys.argv[1])
    pag = [int(x) for x in sys.argv[2].split(',')]
    res = {'tipo': 'cantiere-etichette', 'T': 'PENTHOUSE', 'fonte': 'PDF libretto (pagine intere)', 'pag': {}}
    for n in pag:
        pg = pdf.pages[n - 1]
        r = pagina(pg)
        r['W'], r['H'] = pg.width, pg.height
        r['part'] = partenze(pg, r)
        res['pag'][str(n)] = r
        print(n, 'numeri', len(r['n']), 'scritte', len(r['w']), 'partenze', len(r['part']), file=sys.stderr)
    json.dump(res, sys.stdout, ensure_ascii=False, separators=(',', ':'))


if __name__ == '__main__':
    main()
