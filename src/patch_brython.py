"""Fixes three number-formatting faults in Brython 3.15.1 (BSD-3-Clause).
1. f"{1.0:.2f}"-style rounding lost the carry: 0.999 gave 0.100 and 206.97 gave 206.10 (one decimal).
2. f"{0.0:.0f}" gave "0." instead of "0".
3. f"{-1.5:8.2f}" put the minus sign in front of the padding: "-   1.50".
Run once on a fresh vendor/brython.min.js. It stops if the code has changed."""
import pathlib, sys
p = pathlib.Path(__file__).resolve().parent.parent / 'vendor' / 'brython.min.js'
s = p.read_text(encoding='utf8')
fixes = [('if((2n*_>t||2n*_==t&&o%2n==1)&&(o+=1n),o)', 'if((2n*_>t||2n*_==t&&o%2n==1)&&(o+=1n),o===e&&(i=BigInt(i)+1n+"",o=0n),o)'),
         ('if(0==a)return"0."+"0".repeat(n.precision);let e=s(a,n.precision)', 'let e=s(a,n.precision)'),
         ('return g=u+g,void 0!==y?', 'return g="="==o.align?u+g:g.replace(/^ */,e=>e+u),void 0!==y?')]
for old, new in fixes:
    if new in s and old not in s: continue
    if s.count(old) != 1: sys.exit('Brython has changed; check this patch by hand')
    s = s.replace(old, new)
p.write_text(s, encoding='utf8')
print('patched')
