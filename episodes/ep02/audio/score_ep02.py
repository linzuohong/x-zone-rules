"""EP02 orchestral score — composed to the picture, rendered with FluidSynth + FluidR3_GM.
All times are seconds on the final film timeline. Key: E minor. The System motif: E G B F#."""
import mido, math, subprocess
from timemap import NEW, BYPASS
TPS = 960  # ticks per second (480 tpb @ 120 bpm)
EV = []    # (time_s, order, msg)
def N(t, d, ch, p, v=80):
    if p is None: return
    t = NEW(t)
    if t is None: return
    EV.append((t, 1, mido.Message('note_on', channel=ch, note=int(p), velocity=max(1, min(127, int(v))))))
    EV.append((t + max(.03, d), 0, mido.Message('note_off', channel=ch, note=int(p), velocity=0)))
def CH(t, d, ch, ps, v=80):
    for p in ps: N(t, d, ch, p, v)
def CC(t, ch, c, val):
    t = NEW(t)
    if t is None: return
    EV.append((t, 0, mido.Message('control_change', channel=ch, control=c, value=int(max(0, min(127, val))))))
def RAMP(t0, t1, ch, v0, v1, c=11, n=12):
    for i in range(n + 1): CC(t0 + (t1 - t0) * i / n, ch, c, v0 + (v1 - v0) * i / n)
def BEND(t, ch, cents):  # +-200 cents range
    t = NEW(t)
    if t is None: return
    EV.append((t, 0, mido.Message('pitchwheel', channel=ch, pitch=int(max(-8192, min(8191, cents / 200 * 8191))))))
def DR(t, p, v=90): N(t, .1, 9, p, v)
# channels
MBOX, CEL, HARP, STR, TREM, PIZZ, BASS, CHOIR, HORN, TIMP, GLOCK, PIANO, OHIT, PAD, TAIKO = 0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15
PROG = {MBOX: 10, CEL: 8, HARP: 46, STR: 48, TREM: 44, PIZZ: 45, BASS: 43, CHOIR: 52, HORN: 60, TIMP: 47, GLOCK: 9, PIANO: 0, OHIT: 55, PAD: 94, TAIKO: 116}
VOL = {MBOX: 92, CEL: 96, HARP: 100, STR: 92, TREM: 86, PIZZ: 100, BASS: 104, CHOIR: 84, HORN: 92, TIMP: 112, GLOCK: 84, PIANO: 84, OHIT: 92, PAD: 64, TAIKO: 104, 9: 100}
MOT = [76, 79, 83, 78]
Em, C, Am, B7, G, D, E = [52, 55, 59], [48, 52, 55], [45, 52, 57], [47, 51, 54], [43, 50, 55], [50, 54, 57], [52, 56, 59]
def arp(ch, t0, t1, chord, step, v=70, oct=12, pat=(0, 2, 1, 2)):
    k = 0; t = t0
    while t < t1 - .02: N(t, step * 1.6, ch, chord[pat[k % len(pat)]] + oct, v); k += 1; t += step
def hit(t, v=110, low=40):  # orchestral impact
    N(t, 1.2, OHIT, low + 12, v); N(t, 2.0, TIMP, low, v); N(t, 1.5, TAIKO, 36, v); DR(t, 49, v - 10)
def swell(t0, t1, ch, chord, v=70, e0=20, e1=110):
    CH(t0, t1 - t0, ch, chord, v); RAMP(t0, t1, ch, e0, e1)

# ======================= OPENING =======================
# A. cold open: a music box plays the motif, stopped dead by the dark
BEND(0, MBOX, -35)
for i, m in enumerate(MOT + [76]):
    if .2 + i * .42 < 1.84: N(.2 + i * .42, .38 if .2 + i * .42 + .42 > 1.84 else 1.2, MBOX, m, 78 - i * 4)
swell(0, 1.8, TREM, [28, 29], 60, 30, 70); CC(1.84, TREM, 11, 0)
N(2.5, 1.1, STR, 88, 40); RAMP(2.5, 3.55, STR, 30, 90)
hit(3.6, 118, 28); CC(3.62, STR, 11, 100)
# B. corridor: pizzicato on the footsteps
for k, t in enumerate([4.42 + .29 * i for i in range(4)]): N(t, .3, PIZZ, [64, 67, 71, 67][k], 86)
N(5.2, .3, PIZZ, 71, 80); N(5.9, .3, PIZZ, 74, 80)
for i, m in enumerate((71, 70, 69, 63)): N(6.0 + i * .07, .2, PIZZ, m, 84)
N(6.36, .4, PIZZ, 52, 100); N(6.62, .5, PIZZ, 51, 96)
for i, m in enumerate((59, 55, 52)): N(7.5 + i * .14, .4, PIZZ, m, 78)
for i in range(10): N(7.8 + i * .045, .4, HARP, [64, 67, 71, 74, 76, 79, 83, 86, 88, 91][i], 70)
swell(8.0, 9.0, STR, [40, 52, 55, 59], 70, 20, 100)
# C. rink reveal
hit(9.0, 100, 28); CH(9.0, 2.1, CHOIR, [52, 59, 64], 74)
for i, m in enumerate(MOT): N(9.5 + i * .3, 1.0, CEL, m, 92)
for t0, t1, ch in ((9.0, 11.15, Em), (11.15, 12.55, C), (12.55, 14.2, B7)):
    CH(t0, t1 - t0, STR, [ch[0] - 12] + ch, 64); N(t0, t1 - t0, BASS, ch[0] - 24, 80); arp(HARP, max(t0, 10.7), t1, ch, .25, 66)
CH(11.15, .5, HORN, [40, 41], 100); N(11.15, 1.4, TIMP, 40, 110)
# D. 老李: pizz on the paddle strokes
t = 14.2
while t < 15.6: N(t, .3, PIZZ, 52, 92); N(t + .1, .25, PIZZ, 64, 74); t += 2 * math.pi / 10
swell(14.2, 15.6, TREM, [52, 53], 62, 40, 90)
# E. the veteran: the music box again, slower, further out of tune
BEND(15.6, MBOX, -70)
for i, m in enumerate(MOT): N(16.05 + i * .55, 1.4, MBOX, m, 70)
CH(15.6, 2.2, CHOIR, [64, 65], 50); RAMP(15.6, 17.8, CHOIR, 30, 80)
# F. 老李 paddles harder; the ghost in the ice
t = 17.8
while t < 19.2: N(t, .25, PIZZ, 52, 96); N(t + .07, .2, PIZZ, 64, 76); t += 2 * math.pi / 15
CH(17.95, 1.25, TREM, [88, 89], 46)
# G. deduction: a note on every chalk stroke
CH(19.2, 5.7, STR, [40, 47], 54); RAMP(19.2, 24.9, STR, 40, 90)
arp(HARP, 20.4, 24.4, Em, .5, 58, 12, (0, 1, 2, 1))
N(20.45, 1, GLOCK, 88, 80); N(20.9, 1, GLOCK, 91, 76); N(21.0, 1, GLOCK, 95, 76)
for i, m in enumerate((64, 67, 71, 74)): N(21.1 + i * .18, .8, CEL, m + 12, 80)
for i, m in enumerate((67, 71, 74, 78)): N(22.0 + i * .18, .8, CEL, m + 12, 84)
CH(23.05, 1.5, STR, [52, 59, 64, 66, 71], 88); CH(23.05, 1.5, CHOIR, [64, 71, 78], 74); N(23.05, 1.4, GLOCK, 88, 90); N(23.05, 1.0, BASS, 28, 96)
for i in range(8): N(24.4 + i * .02, .3, HARP, 60 + i * 3, 70)
hit(24.55, 112, 40); CH(24.77, .5, HORN, [40, 46], 110); N(24.77, .8, TIMP, 40, 118)
for i, m in enumerate((55, 59, 62, 67)): N(25.0 + i * .12, .5, HORN, m, 92)
# H. the bet: 120 bpm
t = 26.4
while t < 31.75:
    b = round((t - 26.4) / .25)
    N(t, .2, BASS, 28 if b % 4 else 40, 92 if b % 2 == 0 else 74)
    if b % 4 == 0: DR(t, 36, 96)
    if b % 8 == 4: DR(t, 39, 70)
    if b % 2 == 1: DR(t, 42, 44)
    t += .25
CH(26.4, 7.5, TREM, [40, 47], 52); RAMP(26.4, 31.7, TREM, 40, 96)
for i in range(6): DR(29.1 + i * .1, 37, 70)  # card countdown
hit(29.75, 110, 40); CH(29.75, .6, HORN, [52, 59, 64], 104)
N(30.95, 1, GLOCK, 83, 80); N(31.05, 1, GLOCK, 88, 80); N(31.2, 1, CEL, 88, 84)
CC(31.75, TREM, 11, 0); CH(31.76, .7, STR, [88, 89, 94], 60); RAMP(31.76, 32.45, STR, 50, 110)
for i in range(14): N(31.75 + i * .05, .08, TIMP, 40, 50 + i * 4)
CC(32.45, STR, 11, 100)
t = 32.45
while t < 33.95:
    b = round((t - 32.45) / .125); N(t, .1, BASS, 28 if b % 2 else 40, 100); DR(t, 38, 40 + int(70 * (t - 32.45) / 1.5)); t += .125
for i, m in enumerate((40, 43, 47, 52, 55, 59)): N(32.45 + i * .25, .26, HORN, m, 84 + i * 6)
# (33.95-34.1 silence) — the hit
hit(34.1, 124, 28); CH(34.1, .9, HORN, [28 + 12, 35 + 12, 40 + 12], 118)
# freeze explainer 34.1-36.5
CH(34.25, 2.1, CHOIR, [76, 83], 60); CH(34.25, 2.2, PAD, [64, 71, 76], 70)
for i, m in enumerate((76, 79, 83, 86, 88, 91, 95, 100)): N(34.7 + i * .125, .5, CEL, m, 76 + i * 2)
CH(35.45, 1.0, STR, [52, 59, 64, 71], 78); N(35.45, 1.0, GLOCK, 88, 84)
N(36.75, 1, GLOCK, 88, 96); N(37.05, 1, GLOCK, 95, 96)
# J. rescue
for i, m in enumerate((64, 69, 76)): N(38.1 + i * .08, .3, PIZZ, m, 90)
t = 38.4
while t < 39.45: k = (t - 38.4) / 1.05; N(t, .3, CEL, [64, 71, 67, 71][int((t - 38.4) / .125) % 4] + 12, 50 + 50 * k); t += .125
swell(38.4, 39.45, STR, [43, 55, 59, 62], 70, 30, 110); N(38.4, 1.0, BASS, 31, 86)
hit(40.5, 116, 31); CH(40.5, 2.0, HORN, [55, 59, 62, 67], 104); CH(40.5, 2.1, STR, [43, 55, 59, 62, 67, 71], 92); CH(40.5, 2.0, CHOIR, [67, 71, 74], 84)
for i, m in enumerate(MOT): N(40.5 + i * .2, .8, CEL, m, 96); N(40.5 + i * .2, .8, GLOCK, m + 12, 70)
for t in (40.5, 41.0, 41.5, 42.0): DR(t, 36, 80)
N(41.45, 1, GLOCK, 88, 96); N(41.55, 1, GLOCK, 95, 90)
hit(42.6, 116, 28); CC(42.6, STR, 11, 70)
CH(42.9, 4.1, STR, [40, 47, 52], 60); arp(HARP, 43.0, 46.9, Em, .6, 50)
BEND(45.5, MBOX, -60)
for i, m in enumerate(MOT[:3]): N(45.65 + i * .45, 1.2, MBOX, m, 70)
# K. 林: the music box falls apart
for i, m in enumerate(MOT + [76, 75]): BEND(47.1 + i * .3, MBOX, -60 - 40 * i); N(47.1 + i * .3, .9, MBOX, m, 74)
CH(48.1, 1.4, TREM, [88, 89], 56)
# title
N(48.8, 2.0, TIMP, 28, 110); DR(48.8, 49, 100)
for i, m in enumerate(MOT + [88]): N(48.85 + i * .26, 1.6, CEL, m, 96); N(48.85 + i * .26, 1.6, GLOCK, m + 12, 60)
CH(48.8, 2.2, HORN, [40, 47, 52], 96); CH(48.8, 2.2, STR, [28, 40, 47, 52, 55, 59], 90); CH(48.8, 2.2, CHOIR, [64, 71, 76], 80)
# stinger: rule 3
N(51.05, 3.3, BASS, 28, 60); BEND(52.2, MBOX, -110); N(52.3, 1.8, MBOX, 78, 82)
hit(54.15, 112, 28)
# ======================= THE REST (u = t - 54.6) =======================
R = 54.6
def U(u): return R + u
# R1 glide: pulse returns
t = U(0)
while t < U(3.0): N(t, .2, BASS, 28, 70 + 20 * ((t - R) / 3)); t += .25
CH(U(0), 3.0, STR, [40, 47, 52], 54); RAMP(U(0), U(3), STR, 50, 80)
N(U(.3), 1, GLOCK, 83, 60)
# D1 deduction mode: frozen time
CH(U(3.0), 14.0, PAD, [52, 59, 64], 60); CH(U(3.0), 1.5, STR, [88, 95], 44)
for i, m in enumerate(MOT): N(U(3.2) + i * .6, 1.4, CEL, m, 72)
for i in range(5): N(U(4.2) + i * .5, .3, PIZZ, [52, 55, 59, 55, 52][i], 70)   # the ghost glides
N(U(6.6), 1.2, GLOCK, 88, 96); N(U(6.6), 1.2, TIMP, 40, 80)
swell(U(7.0), U(8.0), STR, [52, 59, 64], 70, 30, 96); N(U(8.1), 1.2, GLOCK, 95, 96)
CH(U(9.2), 1.2, BASS, [40, 41], 76)
swell(U(9.6), U(10.3), STR, [53, 60, 64], 70, 30, 96); N(U(10.3), 1.2, GLOCK, 88, 96)
for i in range(14): N(U(11.0) + i * .1, .3, HARP, 52 + i * 3, 60 + i * 3)
t = U(11.0)
while t < U(12.6): DR(t, 38, 40 + int(60 * (t - U(11.0)) / 1.6)); t += .07
swell(U(11.0), U(12.6), TREM, [52, 59, 64], 60, 30, 110)
hit(U(12.6), 118, 28); CH(U(12.6), 2.0, CHOIR, [64, 65, 71], 90); CC(U(12.62), TREM, 11, 0)
N(U(13.0), 1.6, HORN, 28 + 12, 100)
BEND(U(14.6), MBOX, -90)
for i, m in enumerate(MOT): N(U(14.7) + i * .38, 1.0, MBOX, m, 72)
swell(U(16.0), U(16.6), TREM, [76, 77, 82], 60, 20, 120)
hit(U(16.6), 122, 28); CC(U(16.65), TREM, 11, 0)
# S3 the throw (real time) then slow motion
t = U(17.0)
while t < U(17.7): N(t, .1, BASS, 40, 100); DR(t, 38, 90); t += .125
CH(U(17.7), 2.8, HORN, [40, 46], 80); CH(U(17.7), 2.8, CHOIR, [52, 58, 64], 80); RAMP(U(17.7), U(20.4), CHOIR, 60, 110)
for i in range(6): N(U(17.75) + i * .5, .6, TIMP, 28, 96)
# F2: System freeze, rule 4
CH(U(20.5), 3.9, BASS, [28, 29], 60); CH(U(20.5), 3.9, HORN, [40, 41, 47], 52)
arp(HARP, U(24.4), U(29.6), Em, .5, 56, 12, (0, 1, 2, 1)); CH(U(24.4), 5.2, STR, [40, 47], 54); RAMP(U(24.4), U(29.6), STR, 40, 96)
CH(U(25.6), .6, HORN, [28 + 12, 29 + 12], 108); N(U(25.6), .8, TIMP, 28, 110)
CH(U(26.9), 1.2, STR, [52, 59, 64, 66], 84); N(U(26.9), 1.2, GLOCK, 88, 86)
for i, m in enumerate((95, 93, 91, 90, 88, 86, 84, 83, 81, 79, 78, 76)): N(U(27.8) + i * .125, .4, CEL, m, 80)
CH(U(29.4), 1.4, HORN, [52, 56, 59], 100); N(U(29.4), 1, GLOCK, 88, 100)
swell(U(29.7), U(31.5), STR, [40, 52, 55, 59], 80, 40, 116)
# S5 approach: drive into the wall, silence before the hit
t = U(31.5)
while t < U(32.8): b = round((t - U(31.5)) / .125); N(t, .1, BASS, 28 if b % 2 else 40, 106); DR(t, 38, 50 + int(70 * (t - U(31.5)) / 1.3)); t += .125
for i in range(13): N(U(31.5) + i * .1, .1, TIMP, 40, 60 + i * 5)
for i, m in enumerate((40, 44, 47, 52, 56)): N(U(31.5) + i * .26, .26, HORN, m, 90 + i * 5)
hit(U(UW := 32.93), 126, 28)
# F3 the graph
CH(U(UW + .15), 3.0, CHOIR, [64, 71, 76], 56); CH(U(UW + .15), 3.1, PAD, [52, 59, 64], 66)
CH(U(UW + .2), .5, HORN, [28 + 12, 29 + 12], 112); N(U(UW + .2), .6, TIMP, 28, 116)
swell(U(UW + 1.0), U(UW + 1.8), STR, [52, 56, 59, 64], 80, 30, 104)
N(U(UW + 1.9), 1.2, GLOCK, 88, 96); N(U(UW + 2.0), 1.2, GLOCK, 92, 92)
CH(U(UW + 2.4), 1.0, HORN, [52, 56, 59, 64], 108); CH(U(UW + 2.4), 1.0, STR, [40, 52, 56, 59, 64, 68], 96)
# S6 resume, the scramble
F3B = UW + 3.4
swell(U(F3B), U(F3B + 1.9), TREM, [52, 53, 59], 70, 50, 116)
for i in range(10): N(U(F3B + 1.0) + i * .04, .4, HARP, 52 + i * 4, 76)
hit(U(F3B + 1.9), 108, 28); CC(U(F3B + 1.95), TREM, 11, 0)
CH(U(F3B + 2.1), 2.6, STR, [43, 55, 59, 62], 76); RAMP(U(F3B + 2.1), U(41), STR, 100, 50); N(U(F3B + 2.1), 2.5, BASS, 31, 76)
# S7 the exit, the badges
BEND(U(41.0), MBOX, -40)
for i, m in enumerate(MOT): N(U(41.4) + i * .7, 1.6, MBOX, m, 66)
CH(U(41.0), 8.7, PAD, [40, 47], 54)
for i in range(4): N(U(42.6) + i * .09, 1, GLOCK, [88, 91, 95, 100][i], 70)
swell(U(44.2), U(45.4), CHOIR, [52, 59, 64], 74, 30, 100); CH(U(44.2), 3.4, STR, [40, 47, 52], 66)
CH(U(45.5), 2.1, CHOIR, [53, 60, 65], 76)
BEND(U(46.0), MBOX, -100); N(U(46.15), 1.4, MBOX, 76, 76); N(U(46.85), 1.6, MBOX, 78, 76)
CH(U(47.8), 1.9, BASS, [40], 76); N(U(47.8), 1.8, STR, 52, 60)
# S8 STAGE CLEAR fanfare (heroic motif in E major)
DR(U(50.2), 49, 110); N(U(50.0), 2.0, TIMP, 40, 100)
for i, m in enumerate((64, 68, 71, 66)): N(U(50.2) + i * .22, .7 if i < 3 else 1.6, HORN, m, 110); N(U(50.2) + i * .22, .7 if i < 3 else 1.6, STR, m + 12, 96)
CH(U(51.1), 2.3, STR, [40, 52, 56, 59, 64], 96); CH(U(51.1), 2.3, CHOIR, [64, 68, 71], 86); CH(U(51.1), 2.3, HORN, [52, 56, 59], 96)
for i, t in enumerate((51.1, 51.6, 52.1, 52.6)): N(U(t), .4, TIMP, [40, 47, 40, 47][i], 96)
for i in range(4): N(U(51.0) + i * .25, 1, GLOCK, [88, 92, 95, 100][i], 80)
# S9 save card: warm, calm
for t0, ch in ((53.5, Em), (55.0, C), (56.5, G), (58.0, D)):
    CH(U(t0), 1.5, STR, [ch[0] - 12] + ch, 64); arp(HARP, U(t0), U(t0 + 1.5), ch, .25, 62)
for i, m in enumerate(MOT + MOT): N(U(54.0) + i * .65, 1.3, CEL, m, 70)
# S10 teaser
CH(U(59.5), 5.2, BASS, [28], 66); CH(U(59.5), 5.2, PAD, [40, 41], 56)
BEND(U(60.0), MBOX, -120)
for i, m in enumerate(MOT): N(U(60.2) + i * .55, 1.2, MBOX, m, 68)
hit(U(63.9), 118, 28)

# ---- v7 flash-forward + title stamp (new film time) ----
BYPASS[0] = True
hit(4.4, 120, 28); CH(4.4, .9, CHOIR, [52, 58, 64], 90); CH(4.4, .9, TREM, [88, 89], 70)
hit(5.35, 112, 28); CH(5.35, .85, HORN, [40, 47, 52], 100); N(5.4, .8, GLOCK, 88, 90)
BYPASS[0] = False
# ---- write ----
mid = mido.MidiFile(ticks_per_beat=480); tr = mido.MidiTrack(); mid.tracks.append(tr)
tr.append(mido.MetaMessage('set_tempo', tempo=500000))
for ch, p in PROG.items(): tr.append(mido.Message('program_change', channel=ch, program=p, time=0))
for ch, v in VOL.items(): tr.append(mido.Message('control_change', channel=ch, control=7, value=v, time=0)); tr.append(mido.Message('control_change', channel=ch, control=11, value=100, time=0)); tr.append(mido.Message('control_change', channel=ch, control=91, value=70, time=0))
for ch in range(16): tr.append(mido.Message('control_change', channel=ch, control=101, value=0, time=0)); tr.append(mido.Message('control_change', channel=ch, control=100, value=0, time=0)); tr.append(mido.Message('control_change', channel=ch, control=6, value=2, time=0))
EV.sort(key=lambda e: (e[0], e[1])); last = 0
for t, _, m in EV:
    tk = int(round(max(0, t) * TPS)); m = m.copy(time=tk - last); last = tk; tr.append(m)
mid.save('score_ep02.mid')
subprocess.run(['fluidsynth', '-ni', '-g', '0.55', '-r', '48000', '-F', 'score_ep02.wav', '/usr/share/sounds/sf2/FluidR3_GM.sf2', 'score_ep02.mid'], check=True, capture_output=True)
print('score ok', len(EV))
