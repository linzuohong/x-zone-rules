"""EP04 · 雪夜坠物 — orchestral score to picture (film seconds; times come from js/story4.js S{}). Key: E minor. System motif E G B F#.
New for the series: the 推理 theme (deduction show), an original driving piano ostinato (i–VI–iv–V) under string pads with brass stabs
on every deduction step and the System motif in the horns. Reusable as the series' "case solved" cue.
run from episodes/ep04/audio:  python3 score_ep04.py -> score_ep04.wav"""
import sys, os, re
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '../../../series/audio'))
from score_lib import *
import score_lib as SL
sys.path.insert(0, HERE); from edl4 import o2n, o2n_c, ins_at, EDL
RAW = [False]
SL.MAP = lambda t: t if RAW[0] else o2n(t); SL.MAPE = lambda t: t if RAW[0] else o2n_c(t); SL.MAPC = lambda t: t if RAW[0] else o2n_c(t)
JS = open(os.path.join(HERE, '../js/story4.js')).read()
S = {k: float(v) for k, v in re.findall(r'(\w+):([\d.]+)', JS[JS.index('const S={'):JS.index('};', JS.index('const S={'))])}
T_CRACK = 171.2; T_ICEHIT = S['RUN2'] + (3 - (S['ICEFRZ'] - T_CRACK) * .3)
def silence(t, chs=None):
    for ch in (chs or (MBOX, CEL, HARP, STR, TREM, PIZZ, BASS, CHOIR, HORN, GLOCK, PIANO, PAD)): CC(t, ch, 123, 0)
def ost(t0, t1, ch, notes, step, v=70, dv=0):
    k, t = 0, t0
    while t < t1 - .02: N(t, step * .9, ch, notes[k % len(notes)], v + dv * (t - t0) / max(.1, t1 - t0)); k += 1; t += step
def motif(t0, step, ch=MBOX, v=80, oct=0, bend=0):
    if bend: BEND(t0 - .01, ch, bend)
    for i, m in enumerate(MOT): N(t0 + i * step, step * 1.6, ch, m + oct, v - i * 3)
    if bend: BEND(t0 + 4 * step + .5, ch, 0)
# ---- investigation theme (pizzicato detective walk, ~100 bpm) ----
def walk(t0, t1, v=62):
    q = .6; chords = [Em, C, Am, B7]; k, t = 0, t0
    while t < t1 - .05:
        c = chords[(k // 4) % 4]; N(t, q * .8, PIZZ, c[0] - 12, v); N(t + q / 2, q * .4, PIZZ, c[(k % 2) + 1], v - 10)
        if k % 4 == 0: N(t, q * 3.6, BASS, c[0] - 24, v - 6)
        k += 1; t += q
walk(S['LOBBY'], S['REPLAY'], 56); hit(S['REPLAY'] + 2.5, 92, 33)
arp(CEL, S['STROBE'] + .4, S['DIG'] - .2, Em, .22, 52, 24); CH(S['STROBE'], 8.0, PAD, [52, 59, 64], 46)
CH(S['DIG'], 5.5, TREM, [40, 46], 48); CH(S['UP'], 3.4, STR, [40, 47, 52], 62); RAMP(S['UP'], S['UP'] + 3.4, STR, 50, 105); ost(S['UP'], S['UP'] + 3.4, BASS, [28, 28, 29, 28], .4, 70); RAMP(S['DIG'], S['UP'] + 4, TREM, 30, 100); motif(S['MUGCU'] + .4, .34, CEL, 70)
CH(S['UP'] + 3.4, 3.2, CHOIR, [64, 67, 71, 74], 56); RAMP(S['UP'] + 3.4, S['RUN'], CHOIR, 30, 95); hit(S['UP'] + 5.2, 96, 28); silence(S['RUN'], (TREM, CHOIR))
ost(S['RUN'], S['LOOK'] + 5, STR, [52, 52, 55, 52, 58, 52, 55, 59], .15, 58, 20); N(S['FILE'] + 1.2, 1.5, OHIT, 40, 100)
CH(S['LOOK'], 5.0, CHOIR, [52, 58], 50); RAMP(S['LOOK'], S['CUP'], CHOIR, 30, 90); silence(S['CUP'], (STR, CHOIR))
for i, t in enumerate((S['CUP'] + .1, S['CUP'] + .5, S['CUP'] + .9, S['FEIWIN'] + .1)): N(t, .2, PIZZ, [59, 55, 52, 64][i], 70)
N(S['FLASH'] + .4, 4.2, GLOCK, 95, 92); N(S['FLASH'] + .4, 4.2, CEL, 83, 70); CH(S['FLASH'] + .4, 4.2, STR, [76, 83], 46); silence(S['THINK'] - .05)
for i in range(12): N(S['THINK'] + i * .5, .2, PIANO, 88 if i % 2 == 0 else 83, 50 + i * 2)
N(S['THINK'] + 1, 4.8, PAD, 40, 66); motif(S['THINK'] + .6, .5, CEL, 66); motif(S['THINK'] + 3.2, .5, CEL, 60, -12); ost(S['THINK'], S['SHOW1'], BASS, [28, 35], .5, 60)
# ---- the 推理 theme (original): 132 bpm, 16ths, Em – C – Am – B7, brass stabs on each step ----
def deduce(t0, t1, v=72, dense=1.0):
    s = 60 / 132 / 4; bars = [Em, C, Am, B7]; pat = [0, 2, 3, 2, 1, 2, 3, 2]; k, t = 0, t0
    while t < t1 - .02:
        bi = int((t - t0) / (s * 32)) % 4; c = bars[bi]; tones = [c[0] - 12, c[1] - 12 if c[1] - 12 > 40 else c[1], c[0], c[2]]
        N(t, s * .9, PIANO, tones[pat[k % 8]], v + (8 if k % 4 == 0 else 0));
        if k % 16 == 0: N(t, s * 16, BASS, c[0] - 24, v); CH(t, s * 16, STR, [c[0], c[1], c[2]], int(v * .75)); DR(t, 36, int(v * .9))
        if k % 8 == 4: DR(t, 38, int(v * .6))
        if dense > 1 and k % 2 == 1: DR(t, 42, 40)
        k += 1; t += s
deduce(S['SHOW1'], S['S1'], 70); CH(S['SHOW2'] + .1, 2.0, HORN, [64, 71], 84)
deduce(S['S1'], S['REACT2'], 64)
for i, m in enumerate([64, 67, 71, 66]): N(S['S2'] + 12.0 + i * .34, .5, HORN, m, 88)   # "→ 7F": the System motif, heroic
deduce(S['REACT2'], S['UNMASK'], 74, 2)
for t in (S['S1'], S['S2'], S['REACT2'], S['S3'], S['S4'], S['S5A'], S['REPLAY5'], S['S5B']): N(t, .9, OHIT, 52, 100); N(t, .6, HORN, 64, 90); N(t, 1.2, TIMP, 40, 96)
silence(S['UNMASK'] - .02); CH(S['UNMASK'] + .5, 2.0, CHOIR, [52, 55, 58], 50); RAMP(S['UNMASK'] + .5, S['UNMASK'] + 2.0, CHOIR, 30, 100); hit(S['UNMASK'] + 2.0, 104, 28)
motif(S['UNMASK'] + 2.4, .42, MBOX, 70, 0, -45)
# ---- climax ----
silence(T_CRACK - .1); hit(T_CRACK, 100, 31); CH(T_CRACK, S['RUN2'] - T_CRACK, PAD, [28, 35], 60); CH(S['ICEFRZ'], 5.0, TREM, [64, 65], 40); RAMP(S['ICEFRZ'], S['RUN2'], TREM, 20, 90)
k = 0; t = S['RUN2']
while t < T_ICEHIT - .16: N(t, .1, TAIKO, 36, 96 + k); N(t, .14, STR, 52 + (k % 2) * 7, 80); k += 1; t += .16
silence(T_ICEHIT - .16); hit(T_ICEHIT, 124, 28)
CH(S['AFTER'] + 3.4, S['CODEX'] - S['AFTER'] - 3.5, STR, [52, 56, 59, 64], 60); RAMP(S['AFTER'] + 3.4, S['CODEX'] - .1, STR, 30, 96); CH(S['AFTER'] + 3.8, S['CODEX'] - S['AFTER'] - 3.95, HORN, [56, 64], 70)
for i, m in enumerate([64, 68, 71, 76]): N(S['CODEX'] + .2 + i * .22, .9, HORN, m, 84)
CH(S['CODEX'] + .2, 4.0, STR, [52, 56, 59, 64], 70); N(S['CODEX'] + 1.1, 2.6, GLOCK, 88, 60)
# ---- dawn + sting ----
arp(HARP, S['DAWN'], S['SYS'] - .3, [52, 56, 59], .3, 46, 12); N(S['DAWN'] + 2.0, 2.0, CEL, 83, 56); N(S['UPWIN'] + .2, 1.6, MBOX, 77, 64)
silence(S['SYS']); CH(S['SYS'], 5.0, PAD, [28, 29], 60); RAMP(S['SYS'], S['LAST'], PAD, 40, 110); hit(S['SYS'] + 2.0, 112, 29)
motif(S['LAST'] + .1, .4, MBOX, 70, 0, -40)
# ---- the new opening (story time = output time below 48.4 s) ----
CH(0, 3.45, PAD, [28, 35], 64); RAMP(0, 3.45, PAD, 40, 112); CH(0, 3.45, TREM, [76, 77], 40); RAMP(0, 3.45, TREM, 20, 90); motif(.2, .6, MBOX, 62, 0, -40); silence(3.45); hit(3.6, 118, 28)
CH(5.4, 2.95, CHOIR, [64, 65, 71], 52); RAMP(5.4, 8.3, CHOIR, 20, 88); CH(5.4, 2.95, TREM, [52, 53], 50); silence(8.35, (CHOIR, TREM))
ost(8.4, 12.0, PIANO, [52, 59, 64, 59], .22, 52, 18); N(8.4, 3.6, BASS, 28, 66); hit(10.1, 100, 33)
hit(12.0, 110, 28); motif(12.05, .3, HORN, 76, -12); CH(12.0, 1.6, STR, [40, 47, 52, 55], 70)
walk(13.6, 22.6, 58); N(22.0, 2.0, GLOCK, 88, 70); CH(22.6, 2.4, HORN, [52, 59], 60); silence(26.15)
hit(27.35, 116, 28); deduce(27.4, 30.6, 64)   # first taste of the 推理 theme: physics says no
silence(30.65); CH(30.7, 4.0, PAD, [40, 46], 66); ost(30.7, 34.6, BASS, [28, 28, 35, 28], .5, 68); N(31.9, .4, OHIT, 52, 84)
walk(34.7, 35.35, 54); silence(35.4); CH(35.4, 3.5, PAD, [28, 40], 60); motif(36.4, .35, CEL, 68); N(38.6, 1.2, GLOCK, 88, 70)
walk(39.4, 45.3, 54)
for t in (40.0, 41.4, 42.8): N(t, .6, OHIT, 52, 88)
N(45.4, 2.6, PIANO, 78, 60); N(45.9, 2.0, PIANO, 76, 52); CH(45.4, 2.9, STR, [52, 58], 44)
# clue moments: the same signature every time (low drone + celesta motif), output time
RAW[0] = True
for at, d, nm in EDL['ins']:
    t = ins_at(nm); silence(t); CH(t, d, PAD, [28, 40], 74); CH(t + .3, d - .4, STR, [64, 71], 54); RAMP(t, t + d, STR, 40, 100); motif(t + .6, .35, CEL, 68); N(t + .6, 1.2, GLOCK, 88, 64)
RAW[0] = False
render_score(os.path.join(HERE, 'score_ep04'))
