"""EP03 · 电梯区 — SFX, character blips, System voice placement and the final mix. Times are film seconds (see js/main.js).
run from episodes/ep03/audio:  python3 score_ep03.py && python3 sound_ep03.py   -> mix_ep03.wav"""
import os, json
END = 80.4
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../series/audio/sfx_lib.py')).read())
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'voice'))
L2, WHY, L2F, DED, L3, CLR, TW, CDX, TAIL = 15.0, 32.3, 36.3, 40.9, 56.0, 64.6, 66.2, 72.6, 77.0
# ---------- shared textures ----------
def roar(t0, d, g=.2, f0=250, f1=1400):  # air rushing past a falling cab
    s_ = tt(d); x = noise(d); y = np.zeros(len(x)); n = 8
    for i in range(n):
        a, b = int(len(x) * i / n), int(len(x) * (i + 1) / n); f = f0 + (f1 - f0) * (i + .5) / n; y[a:b] = lp(x[a:b], f)
    put(FX, y * adsr(d, .08, .06) * (.4 + .6 * s_ / d), t0, g)
def hum(t0, d, g=.05, f=55):  # cab motor / idle hum
    s_ = tt(d); put(FX, lp(np.sin(2 * np.pi * f * s_) + .5 * np.sin(2 * np.pi * 2 * f * s_) + .2 * noise(d), 400) * adsr(d, .3, .3), t0, g)
def beep(t0, f=1800, g=.05, d=.09): s_ = tt(d); put(FX, np.sin(2 * np.pi * f * s_) * adsr(d, .004, .02), t0, g, -.3)
def cable(t0, g=.5):  # the snap: metallic twang + whip
    d = 2.2; s_ = tt(d); x = sum(np.sin(2 * np.pi * f * s_ * (1 - .08 * s_)) * np.exp(-s_ / (.25 + .2 * i)) for i, f in enumerate((140, 211, 377, 590, 910)))
    put(FX, reverb(x * .5 + hp(noise(d), 1500) * np.exp(-s_ / .05), 2.2, .35), t0, g); clang(t0, g * .6); boom(t0, g * .7)
def metal_screech(t0, d, g=.12):
    s_ = tt(d); f = 2400 * (1 - .35 * s_ / d) * (1 + .03 * np.sin(2 * np.pi * 17 * s_)); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * .4 + bp(noise(d), 1800, 6000) * .6
    put(FX, reverb(x * adsr(d, .01, .3), 1.2, .25), t0, g)
def sparks(t0, d, g=.05):
    s_ = tt(d); x = hp(noise(d), 4000) * (rng.random(len(s_)) > .985) * 6; put(FX, x * adsr(d, .01, .2), t0, g, .3)
def rattle(t0, t1, rate=7, g=.18):
    t = t0
    while t < t1: clunk(t, g); t += 1 / rate
def scream(t0, d=1.2, g=.06):  # 老李, pitched blip wail
    s_ = tt(d); f = 520 * (1 + .25 * np.sin(2 * np.pi * 5.5 * s_)) * (1 + .3 * s_ / d); put(FX, lp(np.sin(2 * np.pi * np.cumsum(f) / SR) * adsr(d, .05, .2), 3000), t0, g, .2)
def impact(t, g=.8):
    thud(t, g); splat(t, g * .6); crack(t, .4, True); boom(t, g * .6); static(t + .05, .65, .1)
# ---------- 0 · cold open: real-time 3-second fall ----------
cable(-.25, .55); roar(0, 2.55, .32); alarm(0, 5, .05)
for k in range(9): beep(.15 + 2.4 * (1 - (1 - k / 9) ** 1.6), 2200, .05)
scream(.05, 1.6, .05); heart(.2, 2.3, 2.2, 4.0, .25); buzz(.6, .3, .03); buzz(1.5, .25, .03)
whoosh(2.42, .14, 600, 4000, .2)            # the jump (then 0.15 s of silence)
impact(2.70, .95)
typing(2.9, 10); VOICE.append((3.35, voice('pa_dead', 3.35)))
# ---------- 2 · rewind + LOAD ----------
tapestop(3.4, .35, .1); revswell(4.1, .7, .07); glitch(3.42, .3, .1); ui_open(3.55); bell_fx(88, 3.6, .05)
# ---------- 3 · freeze + question ----------
timestop(4.2, .3); typing(4.65, 8, 30, .04)
# ---------- 4 · myth bust ----------
whoosh(6.25, 3.1, 200, 1600, .14); for_ = [pop(x_, .06) for x_ in (7.2, 7.6, 8.2, 10.1, 10.5, 11.0)]
thud(9.46, .35); insight(10.8, .05); achieve(12.6); whoosh(13.25, .25, 600, 3000, .12); boing(13.5, .35); scribble(13.7, .9)
# ---------- 5 · loop 2: boarding, rules, the lying display, ▒▒, the snap ----------
tapestop(15.0, .3, .08); glitch(15.0, .25, .1); steps(15.0, 15.9, .29, .3); beep(15.95, 1500, .05); ui_open(15.6); ui_open(15.95)
doorfx(16.4, .25); hum(15.0, 8.3, .09, 50)
ui_open(17.9); typing(18.15, 20); typing(18.95, 18)
glitch(19.75, .2, .1); typing(19.75, 20, 30, .04); whisper(19.8, 1.6, .07, .1); static(19.9, .2, .05); static(20.6, .15, .05); ui_open(20.6)
VOICE.append((20.45, gvoice('pa_rule3', 20.45)))
hum(23.2, 6.4, .07, 62); beep(23.3, 2000, .06)
cvoice('xb', 23.6, 24.4, '……不对。'); timestop(24.4, .22); pop(24.9, .06); pop(25.2, .05); pop(25.4, .05); scribble(25.8, .8); unfreeze(26.65)
cvoice('xb', 26.7, 28.3, '显示屏在骗人——我们在往上走。')
beep(28.3, 1700, .04); beep(28.9, 1300, .04); glitch(28.6, .9, .07); ding(29.5, .08); stampfx(29.6)
doorfx(30.0, .25); whisper(30.0, 1.7, .08, -.2); bell_fx(64, 30.2, .03); ui_open(30.25)
cvoice('lao', 30.6, 31.5, '那是……林？'); clunk(31.85, .4)
cable(32.1, .6); buzz(32.1, .2, .05)
# ---------- 6 · why 0.0 ----------
timestop(32.3, .3); pop(33.5, .06); pop(33.9, .06); for_ = [pop(x_, .04) for x_ in (34.5, 34.7, 34.9)]; scribble(34.9, 1.0); achieve(35.2)
# ---------- 7 · loop 2 continues: the late brake ----------
unfreeze(36.25); roar(36.3, 2.08, .26); alarm(36.4, 5, .045); heart(36.3, 38.3, 2.5, 3.6, .22)
cvoice('xb', 36.45, 37.15, '刹车！'); cvoice('lao', 37.25, 38.4, '等等……最后一秒再拉！'); clunk(37.0, .3)
metal_screech(38.38, .48, .16); sparks(38.38, .5, .06); clang(38.38, .3)
impact(39.01, .95); typing(39.2, 10); ui_open(39.75); VOICE.append((39.95, voice('pa_last', 39.95)))
# ---------- 8 · deduction ----------
timestop(40.9, .28, True); for_ = [pop(x_, .05) for x_ in (41.0, 41.3, 42.1, 42.3, 45.3)]; scribble(42.9, .9)
for k in range(15): tick(41.8 + k * .2, .05)
ui_open(46.3); for_ = [tick(46.4 + k * .25, .07) for k in range(7)]; stampfx(48.1)
whoosh(49.5, .5, 400, 3000, .06); ping(50.2, .05); ping(51.3, .06); pop(51.9, .06); insight(52.2, .06); achieve(49.1)
pop(53.5, .05); pop(53.7, .05); pop(54.1, .06); pop(54.5, .07)
cvoice('xb', 54.3, 55.8, '老李，读数一归零——立刻拉。')
# ---------- 9 · the last try ----------
unfreeze(55.95); roar(56.0, .25, .28); cvoice('xb', 56.02, 56.55, '拉！')
d_ = 4.6; s_ = tt(d_); put(FX, lp(noise(d_), 300) * adsr(d_, .2, .3) * .8, 56.25, .3)   # slow-motion roar, low-passed
heart(56.3, 60.6, 1.2, 2.2, .35); rattle(56.5, 60.95, 3.2, .2); cvoice('lao', 56.65, 57.75, '卡、卡住了！！')
ui_open(57.9); bell_fx(76, 58.0, .04)
cvoice('lao', 59.42, 60.37, '时间过半了……完了！'); cvoice('xb', 60.42, 61.0, '还没！才掉了 ¼！')
clang(61.08, .5); metal_screech(61.08, 2.1, .2); sparks(61.08, 2.1, .08); boom(61.08, .5); thud(61.12, .4)
ping(61.45, .05); ping(62.25, .05); thud(63.2, .55); creak(63.25, 1.1, .05); ping(63.25, .06); clunk(61.6, .3)
cvoice('lao', 63.45, 64.5, '……活、活了？')
# ---------- 10 · STAGE CLEAR ----------
success(64.6, .08); achieve(65.0); VOICE.append((64.95, voice('pa_clear', 64.95)))
# ---------- 11 · twist ----------
buzz(66.2, .5, .05); creak(66.7, 1.0, .07); steps(66.8, 67.3, .2, .25); beep(66.85, 900, .04)
buzz(67.7, .1, .05); whisper(68.0, 1.6, .09, 0); boom(68.1, .45); bell_fx(64, 68.1, .05); heart(68.2, 69.1, 1.4, 1.6, .25)
cvoice('xb', 68.2, 69.1, '……它没在掉。'); timestop(69.1, .25, True); pop(69.5, .06); pop(70.0, .07); scribble(70.3, .9)
ui_open(71.2); typing(71.5, 11); VOICE.append((71.95, voice('pa_truth', 71.95)))
# ---------- 12 · codex ----------
whoosh(72.6, .4, 600, 4000, .07); for_ = [pop(x_, .05) for x_ in (72.85, 73.03, 73.21)]
# ---------- 13 · tail ----------
hum(77.0, 1.8, .05, 55); beep(77.4, 1500, .05); beep(77.9, 1200, .05); beep(78.3, 900, .05); cable(78.7, .5); roar(78.7, .3, .2)
glitch(79.0, .4, .12); ui_open(79.0); VOICE.append((79.05, voice('pa_load4', 79.05)))
# ---------- the orchestral score ----------
sc_, sr_ = sf.read('../score_ep03.wav'); sc_ = signal.resample_poly(sc_, SR, sr_) if sr_ != SR else sc_
SC = np.zeros((N, 2)); n_ = min(N, len(sc_)); SC[:n_] = sc_[:n_]
# ---------- mix (EP02 recipe: fx .6, synth .22, score .62, voice .72; music ducks under the System voice) ----------
VOICE = [(a_, b_) for a_, b_ in VOICE]
tt_ = tt(END); duck = np.ones(N)
for a_, b_ in VOICE: duck *= 1 - .6 * np.clip(np.minimum((tt_ - (a_ - .15)) / .15, ((b_ + .25) - tt_) / .25), 0, 1)
fx = FX / max(1e-9, np.max(np.abs(FX))); mu = MU * duck[:, None]; mu /= max(1e-9, np.max(np.abs(mu))); vo = VO / max(1e-9, np.max(np.abs(VO)))
sc = SC * (1 - .45 * (1 - duck))[:, None]; sc /= max(1e-9, np.max(np.abs(sc)))
mix = fx * .6 + mu * .22 + sc * .62 + vo * .72; mix /= max(1, np.max(np.abs(mix)) / .95)
sf.write('../mix_ep03.wav', mix, SR); print('ok', [round(b_ - a_, 2) for a_, b_ in VOICE])
