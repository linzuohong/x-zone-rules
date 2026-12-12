"""EP03 v2 · 失重电梯 — orchestral score composed to the picture (film seconds). Key: E minor. System motif E G B F#.
run from episodes/ep03_v2/audio:  python3 score_ep03v2.py -> score_ep03v2.wav"""
import sys, os
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '../../../series/audio'))
from score_lib import *
import score_lib as SL
sys.path.insert(0, HERE); from edl import o2n, o2n_c, ins_at
RAW = [False]  # True: times are already output seconds (new shots)
SL.MAP = lambda t: t if RAW[0] else o2n(t); SL.MAPE = lambda t: t if RAW[0] else o2n_c(t); SL.MAPC = lambda t: t if RAW[0] else o2n_c(t)
def raw(f): RAW[0] = True; f(); RAW[0] = False
def silence(t):
    for ch in (MBOX, CEL, HARP, STR, TREM, PIZZ, BASS, CHOIR, HORN, GLOCK, PIANO, PAD): CC(t, ch, 123, 0)
def ost(t0, t1, ch, notes, step, v=70, dv=0):
    k, t = 0, t0
    while t < t1 - .02: N(t, step * .9, ch, notes[k % len(notes)], v + dv * (t - t0) / max(.1, t1 - t0)); k += 1; t += step
def motif(t0, step, ch=MBOX, v=80, oct=0, bend=0):
    if bend: BEND(t0 - .01, ch, bend)
    for i, m in enumerate(MOT): N(t0 + i * step, step * 1.6, ch, m + oct, v - i * 3)
# ---- opening (as locked) ----
CH(0.55, 3.4, STR, [28, 40], 44); RAMP(0.55, 3.95, STR, 40, 70); CC(3.95, STR, 123, 0)
CH(6.5, 1.7, STR, [28, 40], 60); RAMP(6.5, 8.2, STR, 50, 100); CH(6.5, 1.7, PAD, [52, 53], 52); RAMP(6.5, 8.2, PAD, 40, 90)
for ch in (STR, PAD): CC(8.22, ch, 123, 0)
CH(9.35, .9, CHOIR, [64, 65], 50); RAMP(9.35, 10.05, CHOIR, 20, 90); CC(10.05, CHOIR, 123, 0)
hit(10.30, 114, 28); motif(10.7, .55, bend=-45); N(10.7 + 4 * .55, 1.2, MBOX, 76, 66)
CH(10.5, 2.95, CHOIR, [40, 47, 52], 60); RAMP(10.5, 13.3, CHOIR, 30, 70); N(11.9, 1.4, CEL, 88, 70); hit(13.0, 96, 28)
# ---- Act 1 · the test: a low drone that never lets go ----
BEND(14.6, MBOX, 0); BEND(14.6, CHOIR, 0)
CH(14.7, 11.3, STR, [28, 40, 47], 66); RAMP(14.7, 26.0, STR, 60, 92); N(14.7, 11.3, BASS, 28, 60)
motif(19.6, .7, oct=-12, bend=-30)
for i, m in enumerate((52, 55, 59, 55)): N(26.2 + i * .45, .4, PIZZ, m, 70)
CH(27.2, 2.4, PAD, [52, 59], 60); N(30.6, 1.6, CEL, 80, 76); N(30.8, 1.6, CEL, 83, 70)
CH(34.0, 6.5, PAD, [52, 53, 58], 62); RAMP(34.0, 40.5, PAD, 40, 95); N(37.2, 2.2, CHOIR, 40, 70)
motif(40.8, 1.1, oct=0, bend=-40); CH(40.5, 6.5, STR, [40, 47], 62); N(44.6, 1.2, GLOCK, 88, 60)
CH(47.0, 3.0, STR, [40, 46], 56)
ost(50.0, 54.4, STR, [52, 52, 53, 52], .125, 66, 24); N(50.0, 4.4, BASS, 28, 74)
silence(54.42); CH(54.5, 7.0, PAD, [52, 55, 59], 70); arp(CEL, 54.7, 61.3, [64, 67, 71], .22, 70); N(58.7, 2.0, GLOCK, 88, 66)
ost(61.5, 84.5, PIZZ, [40, 40, 47, 40], .5, 60, 26); CH(61.5, 23.0, STR, [28, 40], 56); RAMP(61.5, 84.5, STR, 50, 96)
CH(69.8, 1.2, TREM, [64, 65], 60); CH(77.5, 7.0, CHOIR, [40, 47, 51], 60); RAMP(77.5, 84.4, CHOIR, 30, 85)
# ---- Act 2 · the roof ----
silence(84.6); hit(84.7, 90, 28)
CH(85.2, 5.8, TREM, [52, 53, 58], 64); RAMP(85.2, 91.0, TREM, 50, 90)
CH(91.0, 6.0, CHOIR, [64, 65, 70], 60); RAMP(91.0, 97.0, CHOIR, 30, 95); BEND(91.0, CHOIR, -30)
BEND(96.9, CHOIR, 0); for_ = [N(97.2 + i * .4, .6, CEL, m, 72) for i, m in enumerate((88, 86, 83, 79))]
CH(99.0, 8.0, STR, [40, 47, 52], 60); motif(102.4, .9, ch=CEL, v=74)
swell(107.0, 115.0, TREM, [40, 41, 46, 47], 70, 30, 122); t = 107.2
while t < 114.9: N(t, .3, TAIKO, 36, 70 + 40 * (t - 107) / 8); t += .5 * (1 - (t - 107) / 12)
silence(115.0); hit(115.3, 98, 28)
I0 = ins_at('shaft')
raw(lambda: (CH(I0 + .05, .7, TREM, [76, 77], 46), RAMP(I0 + .05, I0 + .74, TREM, 30, 90), CC(I0 + .74, TREM, 123, 0), hit(I0 + .75, 124, 28)))
# ---- the rise: slow motion, a brass pedal and choir ----
CH(117.0, 6.0, HORN, [28, 40], 74); CH(117.0, 6.0, CHOIR, [52, 58, 63], 66); RAMP(117.0, 123.0, CHOIR, 40, 100)
# ---- Act 3 · three seconds ----
silence(123.0); CH(123.2, 8.8, PAD, [52, 59, 66], 58)
for i, (tt0, m) in enumerate(((123.5, 76), (125.25, 79), (127.0, 83), (129.2, 78))): N(tt0, 1.8, PIANO, m, 70); N(tt0, 1.8, PIANO, m - 12, 56)
CH(129.2, 2.8, STR, [40, 47, 52, 54], 60); RAMP(129.2, 132.0, STR, 40, 100)
for k in range(7): N(134.3 + k * .4, .2, TIMP, 40 + (k % 2) * 7, 70 + k * 6)
hit(136.8, 96, 40)
swell(137.6, 142.2, STR, [40, 47, 52, 55], 76, 40, 124); swell(137.6, 142.2, CHOIR, [52, 55, 59], 70, 30, 124)
t = 137.7
while t < 142.1: N(t, .3, TAIKO, 36, 80 + 30 * (t - 137.6) / 4.6); t += .55 * (1 - (t - 137.6) / 7)
silence(142.28); hit(142.43, 126, 28)
CH(142.45, 2.1, HORN, [52, 56, 59, 64], 106); CH(142.45, 2.1, STR, [40, 52, 56, 59, 64], 94); [N(142.45 + i * .26, .2, TIMP, 40, 84 + i * 4) for i in range(8)]
CH(144.6, 5.8, STR, [52, 56, 59], 56); RAMP(144.6, 150.4, STR, 80, 50); CH(148.9, 1.6, CEL, [76, 80, 83, 90], 74)
# ---- Act 4 · the reveal: a curious pulse, one chord colour per answer ----
for t0, t1, ch in ((152.0, 155.5, Em), (155.5, 163.5, C), (163.5, 174.0, Am), (174.0, 182.5, B7), (182.5, 193.0, G)):
    arp(HARP, t0, t1, ch, .25, 62); N(t0, t1 - t0, BASS, ch[0] - 24, 70); CH(t0, t1 - t0, STR, [ch[0] - 12] + ch, 48)
for tt0 in (159.3, 170.1, 179.0, 190.5): CH(tt0, 1.4, CEL, [76, 79, 83, 88], 70)
CH(161.0, 1.6, CEL, [71, 74, 77, 83], 72)  # 「不是李哥」
CH(193.0, 4.5, STR, [48, 55, 60, 64], 64); RAMP(193.0, 197.4, STR, 50, 90); N(193.3, 2.0, PIANO, 76, 70); N(195.0, 2.4, PIANO, 79, 66)
# ---- coda: relief, then the floor drops out again ----
CH(197.5, 6.5, STR, [40, 47], 52); CH(202.4, 12.0, STR, [52, 56, 59, 64], 60); arp(HARP, 204.0, 214.0, E, .3, 54); N(206.8, 1.4, GLOCK, 88, 60)
CH(215.5, 5.5, PAD, [52, 55, 58], 60); RAMP(215.5, 221.0, PAD, 40, 90); N(220.6, .6, TIMP, 33, 70); N(221.05, .6, TIMP, 33, 66)
motif(221.4, .8, bend=-60); CH(221.0, 8.2, CHOIR, [40, 41, 47], 66); RAMP(221.0, 229.2, CHOIR, 40, 105); CH(227.2, 2.0, TREM, [64, 65], 66)
silence(229.2); hit(229.3, 112, 28)
# ---- save card + teaser ----
BEND(229.4, MBOX, 0); BEND(229.4, CHOIR, 0)
for i in range(8): N(229.7 + i * .55, .9, MBOX, MOT[i % 4], 76)
for t0, t1, ch in ((229.5, 231.0, Em), (231.0, 232.5, C), (232.5, 234.0, Am), (234.0, 235.5, B7)): arp(HARP, t0, t1, ch, .25, 58); CH(t0, t1 - t0, STR, ch, 48)
hit(235.6, 100, 28); BEND(235.9, MBOX, -70); N(236.0, 1.4, MBOX, 76, 70)
render_score(os.path.join(HERE, 'score_ep03v2'))
