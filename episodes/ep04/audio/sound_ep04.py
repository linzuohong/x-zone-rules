"""EP04 · 雪夜坠物 — SFX, blip voices, System voice and the final mix. All times come from js/story4.js (S{}, DLG), so picture and sound stay locked.
run from episodes/ep04/audio:  python3 score_ep04.py && python3 sound_ep04.py  -> mix_ep04.wav"""
import os, sys, re
HERE = os.path.dirname(os.path.abspath(__file__))
JS = open(os.path.join(HERE, '../js/story4.js')).read()
S = {k: float(v) for k, v in re.findall(r'(\w+):([\d.]+)', JS[JS.index('const S={'):JS.index('};', JS.index('const S={'))])}
DLG = [(w, float(a), float(b), s) for w, a, b, s in re.findall(r"\['(\w+)',([\d.]+),([\d.]+),'([^']*)'\]", JS[JS.index('const DLG='):JS.index('const TAGS=')])]
T_CRACK = 171.2; T_ICEHIT = S['RUN2'] + (3 - (S['ICEFRZ'] - T_CRACK) * .3)
sys.path.insert(0, HERE); from edl4 import o2n, o2n_c, ins_at, new_end, EDL
END = new_end(S['END'])  # the film after the edit list (js/edl4.js); cues stay on the story timeline and are mapped by MAP
exec(open(os.path.join(HERE, '../../../series/audio/sfx_lib.py')).read())
RAW = [False]
MAP = lambda t: t if RAW[0] else o2n(t)
P3 = open(os.path.join(HERE, '../js/pass3.js')).read()
DLG = [d for d in DLG if d[1] >= S['LOBBY']] + [(w, float(a), float(b), x) for w, a, b, x in re.findall(r"\['(\w+)',([\d.]+),([\d.]+),'([^']*)'\]", P3[P3.index('DLG.push('):P3.index('TAGS.push(')])]
os.chdir(os.path.join(HERE, 'voice'))
# ---------- textures ----------
def crunch(t, g=.22, pan=0):
    d = .12; x = bp(noise(d), 900, 5200) * np.exp(-tt(d) / .03) + lp(noise(d), 300) * np.exp(-tt(d) / .05) * .6; put(FX, x, t, g, pan)
def crunches(t0, t1, dt, g=.2, pan=0):
    t = t0
    while t < t1: crunch(t, g * (.85 + .3 * rng.random()), pan); t += dt
def snowthud(t, g=.5):
    d = .6; s_ = tt(d); x = np.sin(2 * np.pi * (70 - 30 * s_ / d) * s_) * np.exp(-s_ / .09) + bp(noise(d), 1200, 6000) * np.exp(-s_ / .05) * .5; put(FX, x, t, g)
def plop(t, g=.18): d = .25; s_ = tt(d); put(FX, lp(noise(d), 700) * np.exp(-s_ / .04) + np.sin(2 * np.pi * 120 * s_) * np.exp(-s_ / .05) * .6, t, g)
def wind_bed(t0, t1, g=.08):
    d = t1 - t0; s_ = tt(d); x = bp(noise(d), 250, 1400) * (.6 + .4 * np.sin(2 * np.pi * .13 * s_ + 1) * np.sin(2 * np.pi * .07 * s_)); put(FX, x * adsr(d, .4, .5), t0, g)
def roomtone(t0, t1, g=.04): d = t1 - t0; s_ = tt(d); put(FX, lp(np.sin(2 * np.pi * 50 * s_) + .3 * noise(d), 300) * adsr(d, .2, .2), t0, g)
def clink(t, g=.1, f=2400):
    d = .4; s_ = tt(d); put(FX, (np.sin(2 * np.pi * f * s_) + .6 * np.sin(2 * np.pi * f * 2.7 * s_)) * np.exp(-s_ / .07), t, g)
def icewhistle(t0, t1, g=.12):
    d = t1 - t0; s_ = tt(d); f = 3200 - 2000 * s_ / d; put(FX, bp(noise(d), 1500, 6000) * .5 * adsr(d, .2, .02) + np.sin(2 * np.pi * np.cumsum(f) / SR) * .15 * adsr(d, .2, .02), t0, g)
def drip(t, g=.06): clink(t, g, 3800)
def flap(t, g=.06): d = .3; put(FX, bp(noise(d), 400, 2000) * adsr(d, .02, .15), t, g, .3)
def scrape(t0, d, g=.12): put(FX, bp(noise(d), 600, 3000) * adsr(d, .05, .2), t0, g)
def tock(t, g=.08): d = .06; s_ = tt(d); put(FX, np.sin(2 * np.pi * 1800 * s_) * np.exp(-s_ / .012), t, g)
# ---------- character blip voices (王师傅: low, warm, unhurried) ----------
def say(w, t0, t1, text):
    if w in ('xb', 'lao'): cvoice(w, t0, t1, text); return
    if w == 'fei': cvoice('af', t0, t1, text); return
    k = 0
    for ch in text:
        if ch in '，。！？…—、 ': continue
        ts = t0 + .06 + k * .12; k += 1
        if ts > t1 - .15: break
        d = .1; s_ = tt(d); f = 210 * (1 + .1 * np.sin(k * 1.7)); x = np.sin(2 * np.pi * f * s_) + .3 * np.sin(2 * np.pi * 2 * f * s_)
        put(FX, lp(x, 2200) * adsr(d, .012, .05), ts, .075, .1)
for w, a, b, s in DLG: say(w, a, b, s); VOICE.append((a, b))
cvoice('xb', S['SHOW2'] + .2, S['SHOW2'] + 1.6, '物理不会说谎'); VOICE.append((S['SHOW2'] + .2, S['SHOW2'] + 1.6))
# ---------- ambience ----------
for a, b in ((0, 26.2), (30.7, 48.4), (S['DIG'], S['RUN']), (S['LOOK'], S['THINK']), (S['SHOW1'], S['S1']), (S['REACT2'], S['ICEFRZ']), (S['RUN2'], S['CODEX']), (S['DAWN'], S['SYS']), (S['LAST'], S['END'])):
    wind_bed(a, b, .07)
for a, b in ((S['LOBBY'], S['LOG']), (S['BOOTH'], S['REPLAY']), (S['ARCH'], S['FILE'])): roomtone(a, b)
# ---------- the new opening (story time = output time below 48.4 s) ----------
def fallwhistle(t0, t1, g=.16):
    d = t1 - t0; s_ = tt(d); f = 1500 - 800 * (s_ / d) ** 1.4; x = np.sin(2 * np.pi * np.cumsum(f) / SR) * (s_ / d) ** 2 + .3 * bp(noise(d), 900, 2600) * (s_ / d) ** 2; put(FX, x * adsr(d, .3, .02), t0, g)
fallwhistle(.1, 3.56, .2); heart(.2, 3.5, 46, 58, .24); ping(.35, .07)
for i in range(11): tock(.6 + i * .25, .035)
snowthud(3.6, .85); whoosh(3.62, .5, 2000, 7000, .14); cvoice('lao', 3.72, 4.1, '哇'); whoosh(4.0, .4, 300, 1500, .1); snowthud(4.45, .35)
whoosh(5.55, .4, 200, 900, .05); wind(6.3, 2.1, .14); creak(6.7, 1.6, .07); flap(7.1); flap(7.8)
for i in range(14): ping(8.6 + i * .128, .025)
stampfx(10.1)
whoosh(12.0, .5, 300, 2000, .1); stampfx(12.05)
doorfx(13.0, .15); crunches(14.2, 18.6, .3, .18, .25)  # 阿飞's steps crunch; 王师傅 makes no sound at all
tick(19.25, .14); riser(19.4, 1.8, .05); shimmer(21.6, 1.2, .04); ping(22.1, .06)
ui_open(23.9); typing(24.05, 7, 9, .05); voice('pa_lin', 24.9, 1.4); VOICE.append((24.9, 26.0))
freeze(26.2, .25); stampfx(27.35); pop(28.5, .06)
crunch(31.0, .2); clink(31.1, .09, 2200); alarm(31.9, 2, .05)
timestop(35.4, .2, True); snowthud(35.98, .45); whoosh(36.3, .4, 800, 3000, .08); achieve(38.6, .07); unfreeze(38.9, .1)
ui_open(39.6)
for t in (40.0, 41.4, 42.8): stampfx(t)
heart(45.4, 48.4, 58, 64, .16)
# clue moments (inserted shots, output time)
RAW[0] = True
for nm in ('c3', 'c4', 'c5', 'c6'):
    t = ins_at(nm); d = [x[1] for x in EDL['ins'] if x[2] == nm][0]
    timestop(t, .18, True); heart(t + .2, t + d - .2, 56, 62, .2); ping(t + .35, .05); achieve(t + .6, .07); unfreeze(t + d - .3, .08)
RAW[0] = False
# ---------- lobby / log / booth ----------
doorfx(S['LOBBY'], .15); sip(S['LOBBY'] + .3, .12); clunk(S['LOBBY'] + 1.7, .12); step(S['LOBBY'] + 2.2, .2)
ui_open(S['LOG']); typing(S['LOG'] + .2, 22, 40, .04); typing(S['LOG'] + .9, 22, 40, .04); alarm(S['LOG'] + 1.4, 2, .04); static(S['LOG'] + 1.6, .6, .06); success(S['LOG'] + 4.2, .05); 
for i in range(20): tick(S['BOOTH'] + .2 + i * .12, .05)
vhs(S['REPLAY'], .5, .08)
for i in range(7): tick(S['REPLAY'] + .4 + i * .35, .12)
freeze(S['REPLAY'] + 2.5, .25); pop(S['REPLAY'] + 2.9, .08)
timestop(S['STROBE'], .2)
for i in range(6): ping(S['STROBE'] + .6 + .64 * i, .04)
pop(S['STROBE'] + 4.5, .08); pop(S['STROBE'] + 5.3, .08); insight(S['STROBE'] + 6.3, .05)
# ---------- wall foot / archive ----------
crunches(S['DIG'] + .1, S['DIG'] + 2.4, .25, .22, .1); clink(S['DIG'] + 2.4, .12, 1800); 
for i in range(6): drip(S['UP'] + 4.4 + i * .33, .05)
creak(S['UP'] + 4.6, 1.2, .05)
steps(S['RUN'], S['ARCH'], .14, .28)
scrape(S['ARCH'] + .4, .35, .1); scrape(S['ARCH'] + 1.4, .35, .1); whoosh(S['FILE'] + .1, .3, 800, 3000, .06); stampfx(S['FILE'] + 1.2)
for i in range(5): tock(S['LOOK'] + i, .07)
# ---------- the flash ----------
whoosh(S['CUP'], .35, 600, 2500, .08); plop(S['CUP'] + .35, .25); boing(S['FEIWIN'] + .05, .25); wind(S['FEIWIN'], 1.4, .12)
insight(S['FLASH'] + .4, .12); timestop(S['FLASH'] + .4, .22); shimmer(S['FLASH'] + .45, 2.4, .06, 1200, 5000)
ui_open(S['THINK'])
for i in range(12): tock(S['THINK'] + .25 + i * .5, .06)
# ---------- deduction show ----------
scribble(S['SHOW2'] + .15, .5, .07); scribble(S['SHOW2'] + .55, .6, .07)
for t in (S['S1'], S['S2']): timestop(t, .15)
for t in (S['S2'] + 1.3, S['S2'] + 1.6, S['S2'] + 2.1, S['S2'] + 6.6, S['S2'] + 7.1, S['S2'] + 12.0, S['S2'] + 12.5): pop(t, .07)
glide(S['S2'] + 3.0, 2.6, .06); ding(S['S2'] + 5.6, .07); whoosh(S['S2'] + 4.2, 1.4, 200, 1200, .06); ping(S['S2'] + 8.4, .05)
vhs(S['REPLAY5'], .5, .08)
for i in range(5): pop(S['REPLAY5'] + .9 + i * .12, .05)
ding(S['REPLAY5'] + 1.9, .05)
revswell(S['UNMASK'] + 2.0, 1.4, .08); whisper(S['UNMASK'] + 1.2, 1.4, .05)
# ---------- climax ----------
crack(T_CRACK, .3, True)
for i in range(4): drip(T_CRACK + .3 + i * .5, .04)
timestop(S['ICEFRZ'], .2, True); ui_open(S['ICEFRZ'] + 2.9); clunk(S['ICEFRZ'] + 4.3, .2)
unfreeze(S['RUN2'], .12); crunches(S['RUN2'] + .1, S['RUN2'] + 1.6, .2, .22); scrape(S['RUN2'] + .2, 1.4, .14)
icewhistle(T_ICEHIT - .75, T_ICEHIT - .16, .14); shatter(T_ICEHIT, .6); glassbreak(T_ICEHIT + .02, .45); snowthud(T_ICEHIT, .6)
for i in range(10): clink(T_ICEHIT + .3 + i * .19 + .05 * rng.random(), .04 * (1 - i / 12), 2600 + 300 * (i % 3))
whisper(S['AFTER'] + .6, 2.0, .04); clunk(S['AFTER'] + 1.6, .1)
ui_open(S['CODEX']); achieve(S['CODEX'] + .3, .07)
# ---------- sting ----------
creak(S['UPWIN'] + .1, .8, .05); tick(S['UPWIN'] + .85, .12)
ui_open(S['SYS']); glitch(S['SYS'] + 1.1, .9, .12); typing(S['SYS'] + 2.0, 4, 20, .05); stampfx(S['SYS'] + 2.6)
voice('pa_new', S['SYS'] + 2.15, 1.4); VOICE.append((S['SYS'] + 2.15, S['SYS'] + 3.8))
whoosh(S['LAST'], 2.0, 300, 2500, .1)
for t in [S['LAST'] + i * .17 for i in range(12)]: clink(t, .03, 3100)
# ---------- score + mix (gain riding before the limiter; phone speakers need it) ----------
sc_, sr_ = sf.read(os.path.join(HERE, 'score_ep04.wav')); sc_ = signal.resample_poly(sc_, SR, sr_) if sr_ != SR else sc_
SC = np.zeros((N, 2)); n_ = min(N, len(sc_)); SC[:n_] = sc_[:n_]
tt_ = tt(END); duck = np.ones(N)
for a_, b_ in VOICE:
    a_, b_ = o2n_c(a_), o2n_c(b_)
    duck *= 1 - .55 * np.clip(np.minimum((tt_ - (a_ - .15)) / .15, ((b_ + .25) - tt_) / .25), 0, 1)
fx = FX / max(1e-9, np.max(np.abs(FX))); vo = VO / max(1e-9, np.max(np.abs(VO)))
sc = SC * (1 - .4 * (1 - duck))[:, None]; sc /= max(1e-9, np.max(np.abs(sc)))
mix = fx * .62 + sc * .6 + vo * .75
w_ = int(.4 * SR); e_ = np.sqrt(np.convolve(np.mean(mix ** 2, 1), np.ones(w_) / w_, 'same') + 1e-12); db_ = 20 * np.log10(e_ + 1e-9)
gdb_ = np.clip((np.median(db_[db_ > -70]) + 4) - db_, -6, 9); gdb_[db_ < -70] = 0
k_ = int(1.0 * SR); gdb_ = np.convolve(gdb_, np.ones(k_) / k_, 'same'); mix = mix * (10 ** (gdb_ / 20))[:, None]
mix = np.tanh(mix / (np.max(np.abs(mix)) * .7)); mix /= max(1e-9, np.max(np.abs(mix)) / .95)
sf.write(os.path.join(HERE, 'mix_ep04.wav'), mix, SR); print('ok', round(END, 2), len(VOICE))
