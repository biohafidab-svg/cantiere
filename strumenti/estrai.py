"""Ricava i cavi da una tavola del booklet: linee colorate -> pezzi uniti -> numero del cavo -> partenza (vicino al quadro) e arrivi."""
import pdfplumber, math, re, collections, json, sys

COLORI = {'r': (1.0, 0.0, 0.0), 'y': (1.0, 0.74902, 0.0), 'b': (0.0, 0.24706, 1.0), 'g': (0.0, 1.0, 0.0)}
TOL = 1.4      # due capi più vicini di così (pt) sono lo stesso punto
NUM = re.compile(r'^\d{1,3}(/\d)?$')


def col(o):
    c = o.get('stroking_color')
    if not isinstance(c, (list, tuple)) or len(c) != 3:
        return None
    for k, v in COLORI.items():
        if all(abs(a - b) < .02 for a, b in zip(c, v)):
            return k
    return None


def segmenti(pg):
    S = []
    for o in pg.lines + pg.curves:
        k = col(o)
        if not k:
            continue
        pts = o.get('pts') or [(o['x0'], o['top']), (o['x1'], o['bottom'])]
        pts = [(float(x), float(y)) for x, y in pts]
        for a, b in zip(pts, pts[1:]):
            if math.dist(a, b) > .05:
                S.append((k, a, b))
    return S


class UF:
    def __init__(s): s.p = {}
    def f(s, x):
        s.p.setdefault(x, x)
        while s.p[x] != x:
            s.p[x] = s.p[s.p[x]]; x = s.p[x]
        return x
    def u(s, a, b): s.p[s.f(a)] = s.f(b)


def gruppi(S):
    """unisce i pezzetti dello stesso colore che si toccano (anche il tratteggio, se allineato)"""
    uf = UF()
    ends = collections.defaultdict(list)   # griglia per cercare i vicini
    for i, (k, a, b) in enumerate(S):
        uf.f(i)
        for e in (a, b):
            ends[(k, round(e[0] / 8), round(e[1] / 8))].append((i, e))
    dirn = lambda a, b: (b[0] - a[0], b[1] - a[1])
    for i, (k, a, b) in enumerate(S):
        for e in (a, b):
            gx, gy = round(e[0] / 8), round(e[1] / 8)
            for dx in (-1, 0, 1):
                for dy in (-1, 0, 1):
                    for j, f in ends.get((k, gx + dx, gy + dy), []):
                        if j == i:
                            continue
                        d = math.dist(e, f)
                        if d < TOL:
                            uf.u(i, j)
                        elif d < 8.5:   # tratteggio: buco piccolo, stessa direzione
                            v1, v2 = dirn(a, b), dirn(*S[j][1:])
                            n1, n2 = math.hypot(*v1), math.hypot(*v2)
                            if n1 and n2 and abs((v1[0] * v2[0] + v1[1] * v2[1]) / (n1 * n2)) > .985:
                                # il buco deve stare sulla stessa retta
                                w = (f[0] - e[0], f[1] - e[1])
                                if abs(w[0] * v1[1] - w[1] * v1[0]) / n1 < .5:
                                    uf.u(i, j)
    G = collections.defaultdict(list)
    for i in range(len(S)):
        G[uf.f(i)].append(i)
    return [v for v in G.values()]


def catene(S, idx):
    """i segmenti di un gruppo -> polilinee semplici (si spezza ai bivi)"""
    key = lambda p: (round(p[0] / TOL), round(p[1] / TOL))
    adj = collections.defaultdict(list)
    for i in idx:
        _, a, b = S[i]
        adj[key(a)].append((i, a, b))
        adj[key(b)].append((i, b, a))
    usati, out = set(), []
    nodi = [n for n, v in adj.items() if len(v) != 2] or [next(iter(adj))]
    for n in nodi + list(adj):
        for i, a, b in adj[n]:
            if i in usati:
                continue
            usati.add(i)
            pl = [a, b]
            cur = key(b)
            while len(adj[cur]) == 2:
                nx = [x for x in adj[cur] if x[0] not in usati]
                if not nx:
                    break
                j, c, d = nx[0]
                usati.add(j)
                pl.append(d)
                cur = key(d)
            out.append(pl)
    return out


def semplifica(p, eps=.8):
    if len(p) < 3:
        return p
    a, b = p[0], p[-1]
    def ds(q):
        dx, dy = b[0] - a[0], b[1] - a[1]
        L2 = dx * dx + dy * dy or 1
        t = max(0, min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / L2))
        return math.hypot(a[0] + t * dx - q[0], a[1] + t * dy - q[1])
    dm, k = max((ds(q), i) for i, q in enumerate(p[1:-1], 1))
    if dm > eps:
        return semplifica(p[:k + 1], eps)[:-1] + semplifica(p[k:], eps)
    return [a, b]


def tavola(pdf, n):
    pg = pdf.pages[n - 1]
    S = segmenti(pg)
    W = pg.extract_words(keep_blank_chars=False)
    nums = [(w['text'], ((w['x0'] + w['x1']) / 2, (w['top'] + w['bottom']) / 2), w) for w in W if NUM.match(w['text'])]
    # il quadro: la parola DISTRIBUTION / POWER più a destra; se non c'è, nessuna partenza sicura
    q = [w for w in W if re.match(r'^PD\W?\d{3}XT', w['text'].upper())] or [w for w in W if w['text'].upper() == 'POWER']
    def vicini(w):
        c = ((w['x0'] + w['x1']) / 2, (w['top'] + w['bottom']) / 2)
        return sum(1 for t, cc, ww in nums if math.dist(c, cc) < 260)
    q = sorted(q, key=vicini, reverse=True)
    quadro = (((q[0]['x0'] + q[0]['x1']) / 2), ((q[0]['top'] + q[0]['bottom']) / 2)) if q and vicini(q[0]) >= 6 else None
    cavi = collections.defaultdict(lambda: {'pz': [], 'col': None, 'capi': []})
    dubbi = []
    for g in gruppi(S):
        L = sum(math.dist(S[i][1], S[i][2]) for i in g)
        if L < 25:
            continue
        pls = [semplifica(p) for p in catene(S, g)]
        k = S[g[0]][0]
        # capi liberi (grado 1)
        cnt = collections.Counter()
        for i in g:
            for e in S[i][1:]:
                cnt[(round(e[0] / TOL), round(e[1] / TOL))] += 1
        capi = [e for i in g for e in S[i][1:] if cnt[(round(e[0] / TOL), round(e[1] / TOL))] == 1]
        # numero del cavo: la scritta numerica più vicina a un capo (entro 14 pt), preferendo i capi vicino al quadro
        best = None
        for e in capi:
            for t, c, w in nums:
                d = math.dist(e, c)
                if d < 14:
                    peso = d - (8 if quadro and math.dist(e, quadro) < 140 else 0)
                    if best is None or peso < best[0]:
                        best = (peso, t, e)
        if not best:
            dubbi.append({'col': k, 'lung': round(L), 'capi': len(capi)})
            continue
        t = best[1].split('/')[0]
        cavi[t]['pz'] += pls
        cavi[t]['col'] = k
        cavi[t]['capi'] += [e for e in capi]
    out = []
    for t, c in cavi.items():
        capi = c['capi']
        part = min(capi, key=lambda e: math.dist(e, quadro)) if quadro and capi else None
        if part and math.dist(part, quadro) > 260:
            part = None
        arr = [e for e in capi if part is None or math.dist(e, part) > 6]
        # arrivi doppi (due capi vicinissimi) -> uno solo
        un = []
        for e in arr:
            if all(math.dist(e, u) > 6 for u in un):
                un.append(e)
        out.append({'cavo': t, 'col': c['col'], 'pz': [[[round(x, 1), round(y, 1)] for x, y in p] for p in c['pz']],
                    'part': [round(part[0], 1), round(part[1], 1)] if part else None,
                    'arr': [[round(x, 1), round(y, 1)] for x, y in un]})
    return {'pagina': n, 'w': float(pg.width), 'h': float(pg.height), 'cavi': out, 'dubbi': dubbi, 'quadro': quadro}


if __name__ == '__main__':
    pdf = pdfplumber.open(sys.argv[1])
    r = tavola(pdf, int(sys.argv[2]))
    print(json.dumps({'cavi': [(c['cavo'], c['col'], len(c['pz']), len(c['arr']), bool(c['part'])) for c in r['cavi']], 'dubbi': r['dubbi'][:10], 'quadro': r['quadro']}))
    json.dump(r, open(f'/home/claude/booklet/t{sys.argv[2]}.json', 'w'))
