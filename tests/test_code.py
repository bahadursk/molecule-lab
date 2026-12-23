"""Runs every program, exercise and solution in the book with standard Python.
Starters must fail their check and solutions must pass. Usage: python tests/test_code.py"""
import json,sys,io,contextlib,types,pathlib
ROOT=pathlib.Path(__file__).resolve().parent.parent; bad=0
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt; plt.show=lambda *a,**k: plt.close('all')
book=json.load(open(ROOT/'book.json', encoding='utf8'))
mv=types.ModuleType('molview'); mv.show_molecule=lambda *a,**k:None; sys.modules['molview']=mv
la=types.ModuleType('labapp'); la.app=lambda t,s,r: r(**{k:v[2] for k,v in s.items()}); sys.modules['labapp']=la
res={}
def ex(src,ns):
    o=io.StringIO(); err=None
    with contextlib.redirect_stdout(o):
        try: exec(compile(src,'c','exec'),ns)
        except BaseException as e: err=type(e).__name__+': '+str(e)
    return o.getvalue(),err
for c in book:
    ns={'__name__':'__main__'}
    for b in c['blocks']:
        k=f"{c['n']}-{b.get('id','work')}"
        if b['t']=='run':
            o,e=ex(b['code'],ns); res[k]=o
            if e: bad+=1; print('RUN FAIL',k,e)
        elif b['t']=='try':
            n=dict(ns); _,e1=ex(b['starter'],n); _,e2=ex(b['check'],n)
            if not(e1 or e2): bad+=1; print('STARTER PASSES',k)
            n=dict(ns); o,e=ex(b["solution"],n); res[k]=o; _,e2=ex(b['check'],n)
            if e or e2: bad+=1; print('SOLUTION FAIL',k,e,e2)
        elif b['t']=='notebook' and b.get('answer'):
            o,e=ex(b['answer'],ns); res[k]=o
            if e: bad+=1; print('ANSWER FAIL',k,e)

print(len(res),'programs checked,',bad,'problems')
sys.exit(bool(bad))
