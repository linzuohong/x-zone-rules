"""EP03 v2 · reads js/edl.js (the one edit list) and maps original-timeline seconds → output seconds.
o2n(t): None inside a cut;  o2n_c(t): clamps a time inside a cut to the cut point;  ins_at(name): output start of an inserted shot."""
import os, re, json
_src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../js/edl.js')).read()
EDL = json.loads(re.search(r'const EDL=(\{.*?\});', _src, re.S).group(1))
OLD_END = 237.6
def _shift(t, inclusive_ins=True):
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
NEW_END = _shift(OLD_END)
if __name__ == '__main__':
    import sys
    print('end', round(NEW_END, 3), 'frames', round(NEW_END * 30), 'shaft', round(ins_at('shaft'), 3))
    for a in sys.argv[1:]: print(a, '→', o2n_c(float(a)))
