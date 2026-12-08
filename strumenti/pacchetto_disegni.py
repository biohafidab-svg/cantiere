"""Pacchetto disegni: più file privati in uno solo da caricare con «Importa libretto».
Formato: prima riga = indice JSON {tipo:'cantiere-pacchetto', parti:[{tipo,nome,da,a}]} (byte contati dopo la prima riga), poi i file uno dopo l'altro.
L'app legge le parti a pezzi (non apre tutto il file) e, se il caricamento si interrompe, riparte dalle parti non fatte.
Uso: python3 pacchetto_disegni.py uscita.json file1.json file2.json ...   (l'ordine conta: officina prima di etichette)
Il libretto NON va nel pacchetto: ricaricarlo riscrive le tavole e i percorsi corretti a mano."""
import json, sys, hashlib, os

def tipo_di(b):
    t = b[:400].decode('utf-8', 'ignore')
    import re
    m = re.search(r'"(?:tipo|formato)"\s*:\s*"(cantiere-[a-z]+)"', t)
    return m.group(1) if m else None

def main():
    out, files = sys.argv[1], sys.argv[2:]
    corpi, parti, da = [], [], 0
    for f in files:
        b = open(f, 'rb').read()
        t = tipo_di(b)
        if not t or t == 'cantiere-libretto':
            sys.exit(f'{f}: tipo non valido per il pacchetto ({t})')
        parti.append({'tipo': t, 'nome': os.path.basename(f), 'da': da, 'a': da + len(b)})
        da += len(b)
        corpi.append(b)
    h = hashlib.sha1(b''.join(corpi)).hexdigest()[:12]
    with open(out, 'wb') as o:
        o.write((json.dumps({'tipo': 'cantiere-pacchetto', 'versione': 1, 'id': h, 'parti': parti}, ensure_ascii=False) + '\n').encode())
        for b in corpi:
            o.write(b)
    for p in parti:
        print(p['tipo'], p['nome'], round((p['a'] - p['da']) / 1e6, 2), 'MB')

if __name__ == '__main__':
    main()
