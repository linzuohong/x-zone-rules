"""EP03 v2 · 失重电梯 — SFX, blip voices, phone voices, System voice, and the final mix. Film seconds (see js/story.js S{} and DLG2).
run from episodes/ep03_v2/audio:  python3 score_ep03v2.py && python3 sound_ep03v2.py  -> mix_ep03v2.wav"""
import os, sys, json
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE); from edl import o2n, o2n_c, ins_at, NEW_END
END = NEW_END  # the film after the EDL (js/edl.js); cues below stay on the original timeline and are mapped by MAP
exec(open(os.path.join(HERE, '../../../series/audio/sfx_lib.py')).read())
RAW = [False]
MAP = lambda t: t if RAW[0] else o2n(t)
def raw(f): RAW[0] = True; f(); RAW[0] = False
os.chdir(os.path.join(HERE, 'voice'))
# ---------- textures ----------
def hum(t0, d, g=.05, f=50):
    s_ = tt(d); put(FX, lp(np.sin(2 * np.pi * f * s_) + .5 * np.sin(2 * np.pi * 2 * f * s_) + .25 * noise(d), 420) * adsr(d, .3, .3), t0, g)
def motor(t0, d, f0=55, f1=70, g=.06):
    s_ = tt(d); f = f0 + (f1 - f0) * np.clip(s_ / min(d, 2.0), 0, 1); x = np.sin(2 * np.pi * np.cumsum(f) / SR) + .4 * np.sin(2 * np.pi * np.cumsum(2 * f) / SR) + .2 * noise(d)
    put(FX, lp(x, 500) * adsr(d, .4, .5), t0, g)
def vibrate(t0, d=.45, g=.22):
    s_ = tt(d); x = np.sign(np.sin(2 * np.pi * 150 * s_)) * .5 + np.sin(2 * np.pi * 75 * s_) * .5; put(FX, lp(x, 900) * adsr(d, .01, .03), t0, g, -.2)
def ringtone(t0, g=.05):
    for i, m in enumerate((76, 83, 79, 83)): pluck(m + .3, t0 + i * .16, g, .3, -.2)
def pvoice(t0, t1, text, g=.09, f0=280):
    k = 0; buf = np.zeros(int((t1 - t0 + .5) * SR))
    for ch in text:
        if ch in '，。！？…—、 ': continue
        ts = .04 + k * .1; k += 1
        if t0 + ts > t1 - .1: break
        d = .08; s_ = tt(d); f = f0 * (1 + .15 * np.sin(k * 2.3)); x = np.sin(2 * np.pi * f * (1 + .04 * np.sin(2 * np.pi * 14 * s_)) * s_) + .4 * np.sin(2 * np.pi * 2 * f * s_)
        i = int(ts * SR); buf[i:i + len(x)] += x * adsr(d, .006, .03)
    buf = np.tanh(bp(buf, 450, 3000) * 2.5) * .6 + hp(noise(len(buf) / SR), 2500) * .03
    put(FX, buf, t0, g, .1)
def roar(t0, d, g=.2, f0=250, f1=1400):
    s_ = tt(d); x = noise(d); y = np.zeros(len(x)); n = 8
    for i in range(n):
        a, b = int(len(x) * i / n), int(len(x) * (i + 1) / n); y[a:b] = lp(x[a:b], f0 + (f1 - f0) * (i + .5) / n)
    put(FX, y * adsr(d, .08, .1), t0, g)
def slowroar(t0, d, g=.25): put(FX, lp(noise(d), 260) * adsr(d, .3, .4) * .9, t0, g)
def cable(t0, g=.5):
    d = 2.2; s_ = tt(d); x = sum(np.sin(2 * np.pi * f * s_ * (1 - .08 * s_)) * np.exp(-s_ / (.25 + .2 * i)) for i, f in enumerate((140, 211, 377, 590, 910)))
    put(FX, reverb(x * .5 + hp(noise(d), 1500) * np.exp(-s_ / .05), 2.2, .35), t0, g); clang(t0, g * .6); boom(t0, g * .7)
def metal_screech(t0, d, g=.12):
    s_ = tt(d); f = 2400 * (1 - .35 * s_ / d) * (1 + .03 * np.sin(2 * np.pi * 17 * s_)); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * .4 + bp(noise(d), 1800, 6000) * .6
    put(FX, reverb(x * adsr(d, .01, .3), 1.2, .25), t0, g)
def sparks(t0, d, g=.05): s_ = tt(d); put(FX, hp(noise(d), 4000) * (rng.random(len(s_)) > .985) * 6 * adsr(d, .01, .2), t0, g, .3)
def roofstep(t0, g=.22): d = .3; s_ = tt(d); put(FX, reverb(lp(noise(d), 600) * np.exp(-s_ / .04) + np.sin(2 * np.pi * 70 * s_) * np.exp(-s_ / .05) * .6 + bp(noise(d), 1500, 4000) * np.exp(-s_ / .02) * .2, 1.0, .35), t0, g, .1)
def paper(t0, d=.4, g=.06): s_ = tt(d); put(FX, bp(noise(d), 2000, 8000) * (np.abs(np.sin(2 * np.pi * 7 * s_)) ** 3) * adsr(d, .02, .1), t0, g, .2)
def clink(t0, g=.08): bell_fx(98, t0, g); clunk(t0, .15)
def tinnitus(t0, d, g=.012): s_ = tt(d); put(FX, np.sin(2 * np.pi * 4200 * s_) * adsr(d, .8, .8), t0, g)
def busy(t0, n=3, g=.05):
    for k in range(n): s_ = tt(.35); put(FX, bp(np.sin(2 * np.pi * 425 * s_), 300, 3400) * adsr(.35, .01, .02), t0 + k * .7, g)
def whine(t0, d, g=.05): s_ = tt(d); put(FX, np.sin(2 * np.pi * (2000 + 900 * s_ / d) * s_) * adsr(d, .3, .3) * .3, t0, g)
def collect(t0): ping(t0, .05); ui_open(t0 + .02)  # a clue joins the tray
# ---------- the opening (0–14.7), as locked ----------
hum(0, 3.95, .06); hum(3.95, 10.05 - 3.95, .035)
for t_ in (.55, 1.45, 2.35, 3.25): vibrate(t_)
for t_ in (.6, 2.4): ringtone(t_)
whoosh(1.58, .45, 300, 2500, .12); tick(3.95, .14)
static(4.25, 1.75, .025); pvoice(4.30, 5.95, '小白？你人呢？我在 B2 等你半天了。')
d_ = .45; s_ = tt(d_); put(FX, bp(noise(d_), 900, 5000) * (.5 + .5 * np.sin(2 * np.pi * 22 * s_)) * np.sin(np.pi * s_ / d_) * .9, 6.0, .22, .25)
static(6.5, 1.3, .02); pvoice(6.55, 7.75, '……你旁边，谁在喝东西？', .085)
heart(6.6, 10.0, 1.0, 1.7, .32); static(8.23, .08, .06); cvoice('lao', 8.45, 9.4, '谁啊？')
d_ = 1.0; s_ = tt(d_); put(FX, np.sin(2 * np.pi * (2400 + 300 * np.sin(2 * np.pi * 3 * s_)) * s_) * adsr(d_, .3, .2) * .2, 9.3, .05)
clunk(10.05, .35); buzz(9.95, .1, .04); boom(10.30, .5); thud(10.30, .4); whoosh(10.5, .6, 200, 1500, .06); typing(11.05, 19, 27, .03)
glitch(12.75, .17, .12); whisper(12.75, .35, .07, 0); static(12.75, .17, .06)   # flash-forward 1: the hair
clang(13.0, .22); static(13.0, .2, .09); roar(13.0, .3, .14)                       # flash-forward 2: the fall
# ---------- character blips for every story line ----------
DLG = [['xb',15.3,16.3,'……马上到。'],['xb',17.0,17.9,'……保安。'],['lao',18.4,19.1,'哦。'],['xb',26.1,26.9,'腿麻了。'],['lao',35.0,35.9,'腿麻了？'],['lao',37.2,39.3,'新人啊……想太多，不好。'],['lao',48.0,48.7,'放这儿。'],
  ['lao',64.0,65.3,'下去了，别怕。'],['lao',72.8,75.0,'信号不好，手机给我，我帮你看看。'],['xb',75.6,77.0,'……不用了，李哥。'],['lao',77.9,80.6,'这条，记住。到时候，最后一秒，跳。'],['lao',81.2,83.8,'新人只要守规矩，就不会出事。'],
  ['lao',94.4,95.8,'……她怎么在这。'],['lao',102.4,104.3,'那个女人，害死过一个新人。'],['lao',104.6,106.6,'她写的字，一个都别信。'],['lao',113.0,114.6,'到了。新人，下车吧。'],['lao',118.0,120.4,'记住——最后一秒，跳。'],
  ['xb',139.1,139.9,'一……'],['xb',141.7,142.25,'二——'],['xb',148.4,150.1,'果然。'],['lao',199.5,200.5,'小白！！'],['lao',205.3,206.2,'你看什么？'],['xb',206.6,208.6,'没什么。李哥，你挺重的。'],
  ['lao',212.1,214.0,'……这杯子，是老员工的。'],['lao',214.2,215.8,'可他，早就不在了。'],['xb',216.1,217.8,'还有一件事我想不通。'],['xb',218.1,220.5,'车顶上的脚步声……秤一格都没动。']]
for w_, a_, b_, s__ in DLG: cvoice(w_, a_, b_, s__)
# ---------- Act 1 ----------
hum(14.7, 35.3, .05); buzz(14.7, .4, .05); heart(15.0, 19.0, 1.3, 1.4, .18)
collect(20.0); insight(23.8, .03)
whoosh(27.15, .5, 300, 2000, .07); tapestop(27.2, .5, .05); thud(29.15, .25); collect(29.9); insight(30.6, .05)
d_ = 1.0; s_ = tt(d_); put(FX, bp(noise(d_), 800, 3000) * adsr(d_, .2, .4) * .4, 34.0, .05)   # cloth: he turns
paper(40.5, .6, .05); ping(41.35, .02); ping(44.6, .03); collect(45.2)
steps(47.0, 47.8, .3, .22); clink(48.3); collect(48.8); steps(48.6, 49.4, .3, .2)
thud(50.2, .35); motor(50.0, 4.5, 50, 68, .07); beep_t = 50.3
s_ = tt(.09); put(FX, np.sin(2 * np.pi * 2000 * s_) * adsr(.09, .004, .02), 50.3, .06, -.3)
timestop(54.5, .26); [pop(x_, .06) for x_ in (54.9, 55.7, 56.2, 57.1, 57.8)]; insight(58.7, .05); collect(59.6); unfreeze(61.45)
motor(61.5, 49.6, 68, 66, .06)
vibrate(65.5); vibrate(66.0); ringtone(65.55); tick(66.3, .12); static(66.5, 3.4, .02); pvoice(66.6, 69.8, '别坐那部电梯！上一个坐它的新人，零四一六——', .09, 300)
static(69.8, 1.0, .1); glitch(69.9, .4, .1); busy(70.9)
whoosh(72.5, .5, 400, 2000, .04)
# ---------- Act 2 ----------
thud(84.7, .55); clang(84.7, .15)
for t_ in (85.3, 85.95, 86.6, 87.25): roofstep(t_)
d_ = 2.6; s_ = tt(d_); put(FX, hp(noise(d_), 3000) * (rng.random(len(s_)) > .97) * adsr(d_, .1, .5) * 1.5, 85.7, .03)
s_ = tt(.09); put(FX, np.sin(2 * np.pi * 2000 * s_) * adsr(.09, .004, .02), 88.4, .05, -.3); collect(89.0)
creak(91.0, 2.4, .05); whisper(91.2, 2.4, .07, 0); ui_open(91.6)
for k in range(4): whoosh(97.0 + k * .4, .35, 1500, 6000, .03)
paper(98.6, .3, .07); paper(99.0, .8, .05); collect(101.0); paper(106.6, .3, .05)
motor(107.6, 3.5, 66, 48, .06); s_ = tt(.09); put(FX, np.sin(2 * np.pi * 1300 * s_) * adsr(.09, .004, .02), 107.6, .05, -.3)
glitch(109.9, 1.0, .06); ding(111.0, .08); doorfx(111.3, .3); whisper(111.6, 3.4, .05, -.3); steps(111.5, 112.5, .3, .2)
# silence 115.0–115.3, then the snap
boom(115.3, .45); clunk(115.32, .4)
I0 = ins_at('shaft')   # the shaft shot (new): wind, a glint, the snip, the cable, the cab falling away
def _shaft():
    wind(I0, 1.5, .10); creak(I0 + .1, .6, .05); bell_fx(103, I0 + .48, .035)
    put(FX, hp(noise(.06), 3000) * env(.06, .001, .02), I0 + .72, .35); cable(I0 + .75, .65); whoosh(I0 + .82, .65, 160, 1500, .16)
raw(_shaft); static(115.3, .4, .08); s_ = tt(.09); put(FX, np.sin(2 * np.pi * 900 * s_) * adsr(.09, .004, .02), 115.6, .06, -.3); roar(115.4, 1.6, .26)
slowroar(117.0, 6.0, .22); heart(117.2, 123.0, .9, .9, .3); whine(117.6, 4.0, .05)
# ---------- Act 3 ----------
tinnitus(123.0, 9.0); heart(123.3, 132.0, .7, .75, .25)
for t_ in (123.5, 125.25, 127.0, 129.2): ping(t_, .025)
ui_open(134.1); [tick(134.3 + k * .4, .07) for k in range(7)]; stampfx(136.8)
slowroar(137.6, 4.6, .24); heart(137.7, 142.1, 1.2, 2.0, .3)
clunk(139.43, .35); [clunk(139.5 + k * .22, .2) for k in range(9)]; whoosh(141.4, .4, 500, 3000, .08)
clang(142.43, .5); metal_screech(142.43, 2.1, .2); sparks(142.43, 2.1, .08); boom(142.43, .5); roar(142.43, 2.1, .18)
thud(144.55, .6); creak(144.6, 1.3, .06)
ping(145.2, .05); ping(146.0, .06); paper(146.7, .8, .06); heart(145.0, 148.2, .8, .6, .15); insight(148.9, .06)
# ---------- Act 4 · the reveal ----------
timestop(152.0, .2); typing(152.6, 14, 30, .03)
for x_ in (155.8, 156.7, 157.6, 158.4): pop(x_, .06)
insight(159.3, .05); thud(161.0, .3); bell_fx(91, 161.0, .05)
for x_ in (163.8, 164.1): pop(x_, .06)
whine(165.1, 3.0, .04); thud(168.3, .3); insight(170.1, .05)
for x_ in (174.2, 174.7, 175.4, 175.9): pop(x_, .06)
thud(176.6, .3); ping(178.6, .05); insight(179.0, .05)
for x_ in (182.6, 182.9, 183.5): pop(x_, .06)
insight(184.3, .04); whoosh(187.5, .5, 400, 3000, .05); ping(188.0, .05); ping(189.1, .06); pop(189.7, .07); insight(190.5, .06)
whisper(193.2, 3.5, .04, .3)
# ---------- coda ----------
creak(197.6, 1.0, .06); doorfx(197.7, .25)
for t_ in (198.0, 198.35, 198.7, 199.05, 199.4): roofstep(t_, .14)
thud(202.35, .5); creak(202.5, .8, .05); s_ = tt(.09); put(FX, np.sin(2 * np.pi * 2400 * s_) * adsr(.09, .004, .02), 202.5, .05, -.3)
scribble(210.0, 1.4, .06); ping(211.9, .04)
roofstep(220.6, .09); roofstep(221.05, .09)
static(221.0, .5, .08); ui_open(221.2); typing(221.5, 17, 30, .04); _s = o2n(222.4); VOICE.append((_s, _s + voice('pa_fail', 222.4) - 222.4))
paper(224.4, .5, .05); scribble(224.7, 1.3, .07)
creak(227.2, 1.2, .06); whisper(227.3, 1.8, .08, 0); boom(229.3, .45)
whoosh(229.5, .4, 600, 4000, .06); [pop(x_, .05) for x_ in (229.8, 230.0, 230.2)]
boom(235.6, .4); glitch(235.8, .3, .08)
# ---------- the score + mix ----------
sc_, sr_ = sf.read(os.path.join(HERE, 'score_ep03v2.wav')); sc_ = signal.resample_poly(sc_, SR, sr_) if sr_ != SR else sc_
SC = np.zeros((N, 2)); n_ = min(N, len(sc_)); SC[:n_] = sc_[:n_]
tt_ = tt(END); duck = np.ones(N)
for a_, b_ in VOICE: duck *= 1 - .6 * np.clip(np.minimum((tt_ - (a_ - .15)) / .15, ((b_ + .25) - tt_) / .25), 0, 1)
fx = FX / max(1e-9, np.max(np.abs(FX))); mu = MU * duck[:, None]; mu /= max(1e-9, np.max(np.abs(mu))); vo = VO / max(1e-9, np.max(np.abs(VO)))
sc = SC * (1 - .45 * (1 - duck))[:, None]; sc /= max(1e-9, np.max(np.abs(sc)))
mix = fx * .6 + mu * .22 + sc * .6 + vo * .72
# gain riding for phone speakers: lift quiet passages toward a target (max +9 dB, max -6 dB), smoothed; true silence stays silent
w_ = int(.4 * SR); e_ = np.sqrt(np.convolve(np.mean(mix ** 2, 1), np.ones(w_) / w_, 'same') + 1e-12); db_ = 20 * np.log10(e_ + 1e-9)
tgt_ = -24 + 20 * np.log10(max(1e-9, np.sqrt(np.mean(mix ** 2))) ) - (-24); gdb_ = np.clip((np.median(db_[db_ > -70]) + 4) - db_, -6, 9); gdb_[db_ < -70] = 0
k_ = int(1.0 * SR); gdb_ = np.convolve(gdb_, np.ones(k_) / k_, 'same'); mix = mix * (10 ** (gdb_ / 20))[:, None]
mix = np.tanh(mix / (np.max(np.abs(mix)) * .7)) ; mix /= max(1e-9, np.max(np.abs(mix)) / .95)
sf.write(os.path.join(HERE, 'mix_ep03v2.wav'), mix, SR); print('ok', [round(b_ - a_, 2) for a_, b_ in VOICE])
