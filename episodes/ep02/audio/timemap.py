"""Film-time remap for the EP02 v7 cut. NEW(t5) maps v5 film time (the 1:59 cut) to the v7 film time; None = cut."""
SEGF = [(6.2, 8.6, 3.8, 8.4), (8.6, 13.0, 8.4, 13.6), (13.0, 18.0, 13.6, 18.6), (18.0, 22.0179, 19.8, 24.3), (22.0179, 27.4643, 25.8, 31.9), (27.4643, 29.0643, 31.9, 33.5)]
FZN, POST0, STG, R0 = 29.0643, 31.4643, 43.7643, 47.3643
BYPASS = [False]
def F(o):
    for a, b, c, d in SEGF:
        if c <= o < d: return a + (o - c) * (b - a) / (d - c)
    return None
def RMAP(u):
    if u < 50: return u
    if u < 53.5: return 50 + (u - 50) / 1.75
    if u < 59.5: return 52 + (u - 53.5)
    return 58 + (u - 59.5) * 3.6 / 5.5
def NEW(t5):
    if BYPASS[0] or t5 < 4.4: return t5
    if t5 < 34.1:
        o = t5 - .6
        return None if o < 3.8 else F(o) if o < 33.5 else FZN
    if t5 < 36.5: return FZN + (t5 - 34.1)
    if t5 < 48.8: return POST0 + (t5 - 36.5)
    if t5 < 51.0: return None
    if t5 < 54.6: return STG + (t5 - 51.0)
    return R0 + RMAP(t5 - 54.6)
