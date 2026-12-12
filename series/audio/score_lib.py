"""SERIES SCORE LIBRARY — compose cues in seconds on the film timeline, render with FluidSynth + FluidR3_GM.
Usage: from score_lib import *  → write cues with N/CH/RAMP/BEND/DR/hit/swell/arp → render_score('score_epXX').
All times are seconds on the final film timeline. Key: E minor. The System motif: E G B F#."""
import mido, math, subprocess
MAP = lambda t: t  # set per episode to remap cues after a recut (return None to drop)
MAPE = None      # optional: maps a note's original END time (so held notes shrink/grow with the cut)
MAPC = None      # optional: maps control/bend times (should clamp, never drop, so states stay consistent)
TPS = 960  # ticks per second (480 tpb @ 120 bpm)
EV = []    # (time_s, order, msg)
def N(t, d, ch, p, v=80):
    if p is None: return
    t0 = t; t = MAP(t)
    if t is None: return
    te = MAPE(t0 + max(.03, d)) if MAPE else None
    if te is None or te < t + .03: te = t + max(.03, d)
    EV.append((t, 1, mido.Message('note_on', channel=ch, note=int(p), velocity=max(1, min(127, int(v))))))
    EV.append((te, 0, mido.Message('note_off', channel=ch, note=int(p), velocity=0)))
def CH(t, d, ch, ps, v=80):
    for p in ps: N(t, d, ch, p, v)
def CC(t, ch, c, val):
    t = (MAPC or MAP)(t)
    if t is None: return
    EV.append((t, 0, mido.Message('control_change', channel=ch, control=c, value=int(max(0, min(127, val))))))
def RAMP(t0, t1, ch, v0, v1, c=11, n=12):
    for i in range(n + 1): CC(t0 + (t1 - t0) * i / n, ch, c, v0 + (v1 - v0) * i / n)
def BEND(t, ch, cents):  # +-200 cents range
    t = (MAPC or MAP)(t)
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


def render_score(name, gain=.55):
    mid = mido.MidiFile(ticks_per_beat=480); tr = mido.MidiTrack(); mid.tracks.append(tr)
    tr.append(mido.MetaMessage('set_tempo', tempo=500000))
    for ch, p in PROG.items(): tr.append(mido.Message('program_change', channel=ch, program=p, time=0))
    for ch, v in VOL.items(): tr.append(mido.Message('control_change', channel=ch, control=7, value=v, time=0)); tr.append(mido.Message('control_change', channel=ch, control=11, value=100, time=0)); tr.append(mido.Message('control_change', channel=ch, control=91, value=70, time=0))
    for ch in range(16): tr.append(mido.Message('control_change', channel=ch, control=101, value=0, time=0)); tr.append(mido.Message('control_change', channel=ch, control=100, value=0, time=0)); tr.append(mido.Message('control_change', channel=ch, control=6, value=2, time=0))
    EV.sort(key=lambda e: (e[0], e[1])); last = 0
    for t, _, m in EV:
        tk = int(round(max(0, t) * TPS)); m = m.copy(time=tk - last); last = tk; tr.append(m)
    mid.save(f"{name}.mid")
    subprocess.run(['fluidsynth', '-ni', '-g', str(gain), '-r', '48000', '-F', f"{name}.wav", '/usr/share/sounds/sf2/FluidR3_GM.sf2', f"{name}.mid"], check=True, capture_output=True)
    print('score ok', len(EV))
    
