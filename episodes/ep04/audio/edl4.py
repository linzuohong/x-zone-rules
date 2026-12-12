"""EP04 · reads js/edl4.js (the one edit list) and maps story-timeline seconds → output seconds.
o2n(t): None inside a cut;  o2n_c(t): clamps a time inside a cut to the cut point;  ins_at(name): output start of an inserted shot."""
import os, re, json
_src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../js/edl4.js')).read()
EDL = json.loads(re.search(r'const EDL=(\{.*?\});', _src, re.S).group(1))
def _shift(t):
    d = 0.0
    for a, b in EDL['cuts']:
        if t >= b: d -= b - a
    for at, dur, _ in EDL['ins']:
        if t >= at: d += dur
    return t + d
def o2n(t):
    for a, b in EDL['cuts']:
        if a <= t < b: return None
    return _shift(t)
def o2n_c(t):
    for a, b in EDL['cuts']:
        if a <= t < b: return _shift(a)
    return _shift(t)
def ins_at(name):
    for at, dur, n in EDL['ins']:
        if n == name: return _shift(at) - dur
def new_end(old_end): return _shift(old_end)
if __name__ == '__main__':
    import sys
    for n in ('c3', 'c4', 'c5', 'c6'): print(n, round(ins_at(n), 2))
    for a in sys.argv[1:]: print(a, '→', o2n_c(float(a)))
