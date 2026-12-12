"""EP03 · 电梯区 — orchestral score, composed to the picture (film seconds). Key: E minor. System motif E G B F#.
run from episodes/ep03/audio:  python3 score_ep03.py  -> score_ep03.wav"""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../series/audio'))
from score_lib import *
def silence(t):  # hard stop on every melodic channel (the 0.15 s breath before a hit)
    for ch in (MBOX, CEL, HARP, STR, TREM, PIZZ, BASS, CHOIR, HORN, GLOCK, PIANO, PAD): CC(t, ch, 123, 0)
def ost(t0, t1, ch, notes, step, v=70, dv=0):
    k, t = 0, t0
    while t < t1 - .02: N(t, step * .9, ch, notes[k % len(notes)], v + dv * (t - t0) / max(.1, t1 - t0)); k += 1; t += step
# ---- 0 · cold open: detuned music box races, tremolo cluster, taiko accelerating → silence → hit ----
BEND(0, MBOX, -45)
for i in range(9): N(.05 + i * .27 * (1 - i * .045), .3, MBOX, MOT[i % 4], 84)
swell(0, 2.5, TREM, [40, 41, 47], 66, 40, 115)
t = .1
while t < 2.45: N(t, .3, TAIKO, 36, 70 + 30 * t / 2.5); t += .5 * (1 - t / 3.2)
silence(2.55); BEND(2.6, MBOX, 0)
hit(2.70, 122, 28); CH(2.7, 1.2, CHOIR, [40, 47, 52], 90)
# ---- 2 · rewind: falling harp, LOAD ----
for i in range(14): N(3.45 + i * .045, .3, HARP, 95 - i * 3, 70)
N(3.6, 1.2, GLOCK, 88, 70)
# ---- 3 · freeze: pad + celesta motif ----
CH(4.2, 2.0, PAD, [52, 59, 64], 80)
for i, m in enumerate(MOT): N(4.45 + i * .4, 1.0, CEL, m, 86)
# ---- 4 · myth bust: curious pizzicato pulse ----
for t0, t1, ch in ((6.2, 8.2, Em), (8.2, 10.2, C), (10.2, 11.8, Am), (11.8, 12.6, B7), (12.6, 15.0, Em)):
    ost(t0, t1, PIZZ, [ch[0] + 12, ch[2] + 12, ch[1] + 12, ch[2] + 12], .25, 74); N(t0, t1 - t0, BASS, ch[0] - 24, 78); CH(t0, t1 - t0, STR, ch, 52)
hit(9.46, 80, 40); N(10.8, 1.2, GLOCK, 83, 70); swell(12.0, 12.6, STR, [47, 51, 54, 59], 70, 40, 100)
N(13.5, .4, PIZZ, 40, 110); N(13.55, .3, GLOCK, 95, 80); N(13.65, .3, GLOCK, 91, 70)
# ---- 5 · loop 2: dread, the rules, the ghost, the motor, the deduction, ▒▒ ----
BEND(15.0, MBOX, -30)
for i in range(12): N(15.4 + i * .6, .8, MBOX, MOT[i % 4] - 12, 90)
CH(15.0, 8.2, STR, [40, 47, 52], 76); RAMP(15.0, 23.2, STR, 75, 105); N(15.0, 8.2, BASS, 28, 70)
CH(19.8, 1.8, CHOIR, [64, 65, 71], 70); RAMP(19.8, 21.6, CHOIR, 30, 90)
ost(23.2, 24.4, STR, [52, 52, 53, 52], .125, 70, 20)
CH(24.4, 2.25, PAD, [52, 55, 59], 74); CH(24.4, 2.25, STR, [40, 47], 60); arp(CEL, 24.5, 26.6, [64, 67, 71], .2, 70)
ost(26.7, 29.5, STR, [52, 53, 54, 55], .125, 72, 25); N(26.7, 2.8, BASS, 28, 80)
CH(29.6, 1.0, HORN, [64, 68, 71], 88); N(29.6, .8, TIMP, 40, 90)
CH(30.0, 1.85, CHOIR, [52, 53], 76); N(30.0, 1.85, BASS, 28, 86); BEND(30.0, CHOIR, -20)
silence(31.9); hit(32.1, 112, 28)
# ---- 6 · why 0.0: suspended pad, celesta ----
CH(32.3, 4.0, PAD, [52, 59, 66], 76); CH(32.3, 4.0, STR, [40, 47], 62); BEND(32.3, CHOIR, 0)
for i, m in enumerate(MOT): N(33.2 + i * .45, 1.0, CEL, m, 80)
CH(35.2, 1.0, GLOCK, [88, 92, 95], 70)
# ---- 7 · the late brake: accelerating taiko, rising tremolo, horn stabs → silence → hit ----
swell(36.3, 38.8, TREM, [40, 46, 47], 70, 40, 118)
t = 36.35
while t < 38.75: N(t, .3, TAIKO, 36, 80 + 25 * (t - 36.3) / 2.5); t += .42 * (1 - (t - 36.3) / 4)
CH(37.25, .3, HORN, [52, 55], 90); CH(37.85, .3, HORN, [53, 56], 96); CH(38.38, .5, HORN, [54, 57], 104)
silence(38.86); hit(39.01, 124, 28)
# ---- 8 · deduction: the pulse of reasoning, the bet, the reveal ----
for t0, t1, ch in ((40.9, 42.9, Em), (42.9, 44.9, C), (44.9, 46.3, Am), (46.3, 48.1, B7)):
    arp(HARP, t0, t1, ch, .25, 66); N(t0, t1 - t0, BASS, ch[0] - 24, 74); CH(t0, t1 - t0, STR, [ch[0] - 12] + ch, 50)
for k in range(7): N(46.4 + k * .25, .2, TIMP, 40 + (k % 2) * 7, 70 + k * 6)
hit(48.1, 92, 40)
for t0, t1, ch in ((48.4, 50.2, Em), (50.2, 51.3, C), (51.3, 52.2, D)):
    ost(t0, t1, PIZZ, [ch[0] + 12, ch[2] + 12, ch[1] + 12, ch[2] + 12], .25, 72); N(t0, t1 - t0, BASS, ch[0] - 24, 74)
swell(52.2, 53.5, STR, [52, 56, 59, 64], 80, 50, 110); for_ = [N(52.2 + i * .12, 1.2, CEL, m, 84) for i, m in enumerate((76, 80, 83, 88))]
CH(53.5, 2.5, STR, [40, 52, 55, 59], 76); RAMP(53.5, 56.0, STR, 75, 110); arp(HARP, 53.5, 55.9, Em, .2, 62)
# ---- 9 · the last try: slow-motion swell → silence → HIT → triumph ----
CH(56.0, 4.9, STR, [28, 40, 47], 84); RAMP(56.0, 60.9, STR, 80, 124)
CH(56.3, 4.6, CHOIR, [52, 55, 59], 80); RAMP(56.3, 60.9, CHOIR, 60, 122)
N(57.9, 1.5, CEL, 88, 70); N(58.1, 1.5, CEL, 87, 60)
silence(60.93); hit(61.08, 126, 28)
CH(61.1, 2.1, HORN, [52, 56, 59, 64], 104); CH(61.1, 2.1, STR, [40, 52, 56, 59, 64], 92)
for i in range(8): N(61.1 + i * .26, .2, TIMP, 40, 80 + i * 4)
CH(63.2, 1.4, STR, [52, 56, 59, 64], 70); RAMP(63.2, 64.6, STR, 100, 60)
# ---- 10 · STAGE CLEAR fanfare (E major) ----
for i, m in enumerate((64, 68, 71, 76)): N(64.6 + i * .11, .9, HORN, m, 100)
CH(65.05, 1.1, HORN, [64, 68, 71, 76], 104); CH(65.05, 1.1, STR, [40, 52, 56, 59], 90); N(65.05, .8, TIMP, 40, 100)
for i, m in enumerate((88, 92, 95, 100)): N(64.7 + i * .08, .6, GLOCK, m, 80)
# ---- 11 · twist: the out-of-tune music box returns ----
BEND(66.2, MBOX, -70)
for i in range(4): N(66.3 + i * .45, .7, MBOX, MOT[i], 92)
CH(66.2, 1.5, STR, [40, 41], 76)
silence(67.7); hit(68.1, 104, 28); CH(68.1, 3.0, CHOIR, [52, 53, 58], 72); BEND(68.1, CHOIR, -25)
CH(69.1, 2.1, PAD, [52, 58, 63], 60); for_ = [N(69.3 + i * .4, 1.0, CEL, m, 76) for i, m in enumerate(MOT)]
N(71.2, 2.0, BASS, 28, 80); CH(71.2, 1.4, STR, [40, 47], 60)
# ---- 12 · codex: the motif, gently ----
BEND(72.6, MBOX, 0); BEND(72.6, CHOIR, 0)
for i in range(8): N(72.7 + i * .5, .9, MBOX, MOT[i % 4], 88)
for t0, t1, ch in ((72.6, 73.7, Em), (73.7, 74.8, C), (74.8, 75.9, Am), (75.9, 77.0, B7)):
    arp(HARP, t0, t1, ch, .275, 74); CH(t0, t1 - t0, STR, [ch[0] - 12] + ch, 66); N(t0, t1 - t0, BASS, ch[0] - 24, 70)
# ---- 13 · tail: it starts again ----
swell(77.0, 78.6, TREM, [40, 41, 46], 80, 60, 120); silence(78.6); hit(78.7, 118, 28)
BEND(79.0, MBOX, -80); N(79.1, 1.2, MBOX, 76, 76)
render_score(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'score_ep03'))
