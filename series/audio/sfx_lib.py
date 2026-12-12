"""SERIES AUDIO · sound-design vocabulary (SFX, synth layers, System voice placement).
Usage in an episode script:   END = 95.0; exec(open('<kit>/series/audio/sfx_lib.py').read())
Then place sounds on the buses FX (effects), MU (synth music layers), VO (voice) with put()/helpers, and mix (see episodes/ep02/audio/sound_ep02.py).
Optional: set MAP = f(t) -> new time or None (drop) to remap a timeline after a recut."""
import numpy as np, soundfile as sf, json
from scipy import signal
SR = 48000
N = int(SR * END)
FX = np.zeros((N, 2)); MU = np.zeros((N, 2)); VO = np.zeros((N, 2)); rng = np.random.default_rng(23)
VOICE = []
MAP = lambda t: t
def put(bus, x, t, g=1.0, pan=0.0):
    t = MAP(t)
    if t is None: return
    i = int(t * SR)
    if i >= N or len(x) == 0: return
    if i < 0: x = x[-i:]; i = 0
    x = x[:N - i] * g
    bus[i:i + len(x), 0] += x * (1 - max(0, pan)); bus[i:i + len(x), 1] += x * (1 + min(0, pan))
def tt(d): return np.arange(int(d * SR)) / SR
def env(d, a=.005, r=None):
    s = tt(d); e = np.minimum(1, s / max(a, 1e-4))
    if r: e = e * np.exp(-s / r)
    return e
def adsr(d, a=.01, r=.2):
    s = tt(d); return np.minimum(1, s / max(a, 1e-4)) * np.clip((d - s) / max(r, 1e-4), 0, 1)
def bp(x, lo, hi, o=2): return signal.sosfilt(signal.butter(o, [lo, hi], 'bandpass', fs=SR, output='sos'), x)
def lp(x, f, o=2): return signal.sosfilt(signal.butter(o, f, 'lowpass', fs=SR, output='sos'), x)
def hp(x, f, o=2): return signal.sosfilt(signal.butter(o, f, 'highpass', fs=SR, output='sos'), x)
def noise(d): return rng.standard_normal(int(d * SR))
def reverb(x, d=1.6, mix=.3):
    ir = rng.standard_normal(int(d * SR)) * np.exp(-tt(d) / (d / 5)); ir = lp(ir, 5000); ir /= np.sqrt(np.sum(ir ** 2))
    w = signal.fftconvolve(x, ir)[:len(x) + int(d * SR)]; out = np.zeros(len(w)); out[:len(x)] += x * (1 - mix); return out + w * mix
def sweep(f0, f1, d, sh=1.0): s = tt(d); return np.sin(2 * np.pi * np.cumsum(f0 + (f1 - f0) * (s / d) ** sh) / SR)
def mf(m): return 440 * 2 ** ((m - 69) / 12)
def blip(f, t, g=.08, pan=0, d=.07): s = tt(d); put(FX, np.sin(2 * np.pi * f * s) * np.exp(-s / (d / 5)), t, g, pan)
def tick(t, g=.12, pan=0): put(FX, hp(noise(.02), 3000) * env(.02, .001, .006), t, g, pan)
def whoosh(t, d, lo=300, hi=2500, g=.3, pan=0): s = tt(d); put(FX, reverb(bp(noise(d), lo, hi) * np.sin(np.pi * s / d) ** 2, 1.0, .25), t, g, pan)
def step(t, g=.4, pan=0): d = .12; s = tt(d); put(FX, lp(noise(d), 900) * np.exp(-s / .025) * .5 + np.sin(2 * np.pi * 90 * s) * np.exp(-s / .03) * .3, t, g, pan)
def steps(t0, t1, dt, g=.35, pan=0):
    for k, ts in enumerate(np.arange(t0, t1, dt)): step(ts, g * (.85 + .15 * (k % 2)), pan)
def ui_open(t): blip(880, t, .08); blip(1320, t + .08, .08); whoosh(t - .02, .3, 1500, 8000, .1)
def typing(t0, n, rate=30, g=.05):
    for k in range(n): tick(t0 + k / rate, g, -.1)
def thud(t, g=.5): d = .8; s = tt(d); put(FX, reverb(np.sin(2 * np.pi * (60 - 16 * s) * s) * np.exp(-s / .16) + lp(noise(d), 700) * np.exp(-s / .04) * .4, 1.2, .25), t, g)
def chord(t, notes, g=.07, d=1.6): s = tt(d); x = sum(np.sin(2 * np.pi * mf(m) * s) for m in notes) * np.exp(-s / .5) * env(d, .004); put(FX, reverb(x, 1.6, .3), t, g)
def stampfx(t): thud(t, .55); chord(t + .02, [62, 66, 69, 74], .06)
def zap(t0, g=.12): d = .12; s_ = tt(d); put(FX, (hp(noise(d), 2000) * .7 + np.sign(np.sin(2 * np.pi * 120 * s_)) * .4) * np.exp(-s_ / .03), t0, g, .25)
def vhs(t, d=.7, g=.1):
    s = tt(d); f = 1800 + 6000 * s / d + 300 * np.sin(2 * np.pi * 17 * s); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * .6 + bp(noise(d), 2500, 7000)
    put(FX, x * adsr(d, .03, .05), t, g)
def clunk(t, g=.35): put(FX, lp(noise(.12), 1200) * env(.12, .002, .04), t, g)
def swirl(t, d, g=.12): s = tt(d); put(FX, reverb(bp(noise(d), 600, 3000) * (.5 + .5 * np.sin(2 * np.pi * 2 / np.pi * s)) * adsr(d, .2, .4), 1.4, .35), t, g)
def wind(t, d, g=.18): s = tt(d); put(FX, lp(noise(d), 500) * adsr(d, .4, .5), t, g)
def soft_land(t): d = .12; s = tt(d); put(FX, lp(noise(d), 1500) * np.exp(-s / .02) * .3, t, 1, .3)
def success(t, g=.07):
    d = 2.2; s = tt(d); x = sum(np.sin(2 * np.pi * mf(m) * s) * np.exp(-s / (.9 - .1 * i)) for i, m in enumerate((72, 76, 79, 84, 86))) * env(d, .004)
    put(FX, reverb(x * g + np.sin(2 * np.pi * (65 - 10 * s) * s) * np.exp(-s / .5) * .5, 2.0, .35), t)
def static(t, d, g=.12): put(FX, hp(noise(d), 1200) * adsr(d, .01, .05) * (rng.random(int(d * SR)) > .4), t, g)
def alarm(t, n=4, g=.06):
    for k in range(n): s = tt(.22); put(FX, np.sign(np.sin(2 * np.pi * 880 * s)) * adsr(.22, .005, .03) * .5, t + k * .38, g)
def sip(t, g=.14): d = .35; s = tt(d); put(FX, bp(noise(d), 1500, 6000) * (.5 + .5 * np.sin(2 * np.pi * 26 * s)) * np.sin(np.pi * s / d), t, g, .3)
def gulp(t): d = .35; s = tt(d); put(FX, np.sin(2 * np.pi * np.cumsum(420 * np.exp(-s * 6) + 120) / SR) * np.exp(-s / .08) * .12, t)
def splat(t, g=.7):
    d = 1.2; s = tt(d); x = np.sin(2 * np.pi * (70 - 30 * s) * s) * np.exp(-s / .15) * .9 + bp(noise(d), 300, 2500) * np.exp(-s / .08) * .5 + np.sin(2 * np.pi * (380 + 90 * np.sin(2 * np.pi * 9 * s)) * s) * np.exp(-s / .25) * .25
    put(FX, reverb(x, 1.6, .3), t, g)
def voice(name, t, g=1.5):
    v, sr = sf.read(f'{name}.wav'); v = signal.resample_poly(v, SR, sr); v = reverb(np.tanh(bp(v * .9, 180, 6500) * 1.6) * .6, .7, .18); put(VO, v, t, g)
    return t + len(v) / SR
def glide(t, d, g=.08, pan=0, f=2600):  # sled runner hiss on ice
    s = tt(d); x = bp(noise(d), f * .6, f * 1.8) * (.8 + .2 * np.sin(2 * np.pi * 3.1 * s)) * adsr(d, .08, .25); put(FX, x, t, g, pan)
def swipe(t, g=.05, pan=.3): d = .22; s = tt(d); put(FX, bp(noise(d), 500, 2500) * np.sin(np.pi * s / d) ** 3, t, g, pan)
def scribble(t, d, g=.06): s = tt(d); x = bp(noise(d), 2500, 7000) * (np.abs(np.sin(2 * np.pi * 9 * s)) ** 2) * adsr(d, .01, .05); put(FX, x, t, g, -.15)
def insight(t, g=.06): d = 1.6; s = tt(d); x = sum(np.sin(2 * np.pi * mf(m) * s) * np.exp(-s / .5) for m in (83, 88, 95)) * env(d, .002); put(FX, reverb(x, 1.8, .4), t, g)
def boing(t, g=.4):
    d = .7; s = tt(d); f = 180 + 120 * np.exp(-s * 7) * np.sin(2 * np.pi * 14 * s); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-s / .18)
    x += np.sin(2 * np.pi * (75 - 20 * s) * s) * np.exp(-s / .08) * .8 + lp(noise(d), 1800) * np.exp(-s / .02) * .5; put(FX, reverb(x, 1.2, .2), t, g)
def ping(t, g=.05): bell_fx(96, t, g)
def bell_fx(m, t, g): d = 1.4; s = tt(d); f = mf(m); put(FX, reverb(np.sin(2 * np.pi * f * s + 1.5 * np.exp(-s / .2) * np.sin(2 * np.pi * f * 2.7 * s)) * np.exp(-s / .4), 1.6, .4), t, g)
def freeze(t, g=.3):  # time stops: crystal crack + low thunk
    d = 1.2; s = tt(d); x = hp(noise(d), 4000) * np.exp(-s / .05) * .6 + np.sin(2 * np.pi * (55 - 10 * s) * s) * np.exp(-s / .2) + sum(np.sin(2 * np.pi * mf(m) * s) for m in (100, 103)) * np.exp(-s / .35) * .15
    put(FX, reverb(x, 2.0, .35), t, g)
def unfreeze(t, g=.12): d = .5; s = tt(d); put(FX, np.sin(2 * np.pi * np.cumsum(300 + 1400 * (s / d) ** 2) / SR) * (s / d) ** 2 * .5 + bp(noise(d), 1500, 6000) * (s / d) ** 2, t, g)
def glitch(t, d=.25, g=.12):
    s = tt(d); x = np.sign(np.sin(2 * np.pi * (300 + 900 * (np.floor(s * 40) % 3)) * s)) * .4 + bp(noise(d), 800, 5000); put(FX, x * (rng.random(len(s)) > .3) * adsr(d, .005, .03), t, g)
def doorfx(t, g=.25): d = 1.0; s = tt(d); put(FX, reverb(np.sin(2 * np.pi * (220 + 40 * np.sin(2 * np.pi * 3 * s)) * s) * .08 * adsr(d, .1, .3) + lp(noise(d), 600) * np.exp(-s / .1) * .3, 1.2, .3), t, g, .4)
def tapestop(t, d=.4, g=.12): s = tt(d); f = 900 * (1 - s / d) ** 2 + 40; put(FX, np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * .3 * adsr(d, .01, .05), t, g)
def gvoice(name, t, g=1.4):  # the fake rule: same System voice, corrupted
    v, sr = sf.read(f'{name}.wav'); v = signal.resample_poly(v, SR, sr); n = len(v); s = np.arange(n) / SR
    v = v * (1 - .55 * (np.sin(2 * np.pi * 5.3 * s) > .85)); v = v + .5 * np.roll(v, int(.012 * SR)) * (np.sin(2 * np.pi * .7 * s) > 0)
    v = np.tanh(bp(v, 250, 4200) * 2.2) * .55 + hp(noise(n / SR)[:n], 3000) * .02; v = reverb(v, 1.4, .35); put(VO, v, t, g); return t + n / SR
def cvoice(who,t0,t1,text):  # blip "voices": one syllable per character
    f0={'xb':520,'lao':300,'af':430}[who];n=len([ch for ch in text if ch not in '，。！？…—、 '])
    k=0
    for i,ch in enumerate(text):
        if ch in '，。！？…—、 ':continue
        ts=t0+.04+k*.095;k+=1
        if ts>t1-.15:break
        d=.075;s_=tt(d);f=f0*(1+.18*np.sin(k*2.1))*(1.25 if i==len(text)-2 and text[-1] in '！？' else 1)
        if who=='af':x=np.sign(np.sin(2*np.pi*f*s_))*.35+np.sin(2*np.pi*2*f*s_)*.3
        elif who=='lao':x=np.sin(2*np.pi*f*(1+.04*np.sin(2*np.pi*14*s_))*s_)+.4*np.sin(2*np.pi*2*f*s_)
        else:x=np.sin(2*np.pi*f*s_)+.25*np.sin(2*np.pi*3*f*s_)
        put(FX,lp(x,3500)*adsr(d,.006,.03),ts,.07,{'xb':-.15,'lao':.15,'af':-.3}[who])
def pop(t,g=.06):d=.08;s_=tt(d);put(FX,np.sin(2*np.pi*(900-500*s_/d)*s_)*np.exp(-s_/.02),t,g)
def crack(t,g=.18,big=False):
    d=.9 if big else .35;s_=tt(d);x=hp(noise(d),1500)*np.exp(-s_/(.08 if big else .03))*(rng.random(len(s_))>.55)+bp(noise(d),200,900)*np.exp(-s_/.12)*.6
    if big:x+=np.sin(2*np.pi*(80-30*s_)*s_)*np.exp(-s_/.2)
    put(FX,reverb(x,1.6,.35),t,g,rng.uniform(-.3,.3))
def shatter(t,g=.4):
    d=2.0;s_=tt(d);x=hp(noise(d),2000)*np.exp(-s_/.25)*(rng.random(len(s_))>.4)+np.sin(2*np.pi*(60-25*s_)*s_)*np.exp(-s_/.3)*1.2+bp(noise(d),300,1200)*np.exp(-s_/.6)*.5
    put(FX,reverb(x,2.2,.35),t,g)
    for k in range(14):bell_fx(int(rng.integers(90,104)),t+.05+rng.random()*.6,.02)
    d=1.2;s_=tt(d);put(FX,lp(noise(d),900)*np.exp(-s_/.35)*.5,t+.15,.25)
def slowboing(t,g=.6):
    d=2.4;s_=tt(d);f=90+50*np.exp(-s_*2.2)*np.sin(2*np.pi*4*s_);x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-s_/.7)+np.sin(2*np.pi*(40-12*s_)*s_)*np.exp(-s_/.5)*1.1+lp(noise(d),600)*np.exp(-s_/.08)*.6
    put(FX,reverb(x,2.5,.35),t,g)
def ding(t,g=.07):d=1.2;s_=tt(d);put(FX,reverb(sum(np.sin(2*np.pi*mf(m)*s_)*np.exp(-s_/.4) for m in (88,95)),1.4,.3),t,g,.2)
def saw(f, d): s = tt(d); return 2 * ((f * s) % 1.0) - 1
def pad(notes, t0, d, g=.05, cut=900, a=.8, r=1.0, pan=0):
    x = np.zeros(int(d * SR))
    for m in notes:
        for det in (-.07, 0, .07): x += saw(mf(m + det), d)
    put(MU, reverb(lp(x / (3 * len(notes)), cut) * adsr(d, a, r), 2.4, .4), t0, g, pan)
def bell(m, t0, g=.05, d=2.0, pan=0):
    s = tt(d); f = mf(m); x = np.sin(2 * np.pi * f * s + 2.2 * np.exp(-s / .25) * np.sin(2 * np.pi * f * 3.5 * s)) * np.exp(-s / .7) * adsr(d, .002, .3)
    put(MU, reverb(x, 2.6, .45), t0, g, pan)
def pluck(m, t0, g=.06, d=.45, pan=0, br=1.0):
    s = tt(d); f = mf(m); x = sum(np.sin(2 * np.pi * f * k * s) * np.exp(-s * (6 + 5 * k / br)) / k for k in range(1, 6)); put(MU, reverb(x * adsr(d, .002, .05), 1.2, .25), t0, g, pan)
def bass(m, t0, d, g=.18): s = tt(d); f = mf(m); put(MU, (np.sin(2 * np.pi * f * s) + .35 * lp(saw(f, d), 400)) * adsr(d, .005, .05) * np.exp(-s / (d * 1.5)), t0, g)
def hat(t0, g=.025): put(MU, hp(noise(.05), 7000) * np.exp(-tt(.05) / .012), t0, g, .3)
def kick(t0, g=.3): s = tt(.4); put(MU, np.sin(2 * np.pi * (110 * np.exp(-s * 18) + 45) * s) * np.exp(-s / .12), t0, g)
def boom(t0, g=.4, d=2.4): s = tt(d); put(MU, reverb(np.sin(2 * np.pi * (46 - 9 * s) * s) * np.exp(-s / .7), 2.5, .3), t0, g)
def riser(t0, d, g=.05): s = tt(d); x = np.sin(2 * np.pi * np.cumsum(200 + 1200 * (s / d) ** 2) / SR) * .6 + hp(noise(d), 2500) * .5; put(MU, x * (s / d) ** 2.2, t0, g)
def celesta(m, t0, g=.05, d=1.2, pan=0):
    s = tt(d); f = mf(m); x = (np.sin(2 * np.pi * f * s) + .3 * np.sin(2 * np.pi * 2 * f * s) * np.exp(-s / .15) + .12 * np.sin(2 * np.pi * 4.01 * f * s) * np.exp(-s / .05)) * np.exp(-s / .45) * adsr(d, .002, .2)
    put(MU, reverb(x, 2.2, .4), t0, g, pan)
def buzz(t0, d, g=.05, gaps=()):
    s_ = tt(d); x = (np.sign(np.sin(2 * np.pi * 100 * s_)) * .3 + np.sin(2 * np.pi * 200 * s_) * .4 + np.sin(2 * np.pi * 300 * s_) * .2) * (1 + .3 * (rng.random(len(s_)) > .97))
    m_ = np.ones(len(s_))
    for a_, b_ in gaps: m_[int((a_ - t0) * SR):int((b_ - t0) * SR)] = 0
    put(FX, lp(x, 2500) * m_ * adsr(d, .02, .1), t0, g, .25)
def heart(t0, t1, r0, r1, g=.35):
    tb = t0
    while tb < t1:
        k = (tb - t0) / max(.01, t1 - t0); r = r0 + (r1 - r0) * k
        for o, gg in ((0, 1), (.16, .6)): d = .3; s_ = tt(d); put(FX, np.sin(2 * np.pi * (52 - 14 * s_) * s_) * np.exp(-s_ / .07), tb + o, g * gg * (.6 + .4 * k))
        tb += 1 / r
def whisper(t0, d, g=.06, pan=.5):
    s_ = tt(d); x = sum(bp(noise(d), f * .9, f * 1.1) * (.5 + .5 * np.sin(2 * np.pi * (3 + i) * s_ + i)) for i, f in enumerate((700, 1200, 2500)))
    put(FX, reverb(x * np.sin(np.pi * s_ / d) ** 2, 1.8, .5), t0, g, pan)
def revswell(t1, d=1.2, g=.08): s_ = tt(d); x = reverb(bp(noise(d), 300, 3000), 2.0, .6)[:len(s_)] * (s_ / d) ** 3; put(FX, x, t1 - d, g)
def screech(t0, d=1.4, g=.04): s_ = tt(d); x = sum(np.sin(2 * np.pi * f * (1 + .006 * np.sin(2 * np.pi * 5 * s_)) * s_) for f in (1760, 1865, 2489)); put(MU, reverb(x * adsr(d, .05, .6), 2.0, .5), t0, g)
def cluster(t0, d, g=.012): s_ = tt(d); x = sum(np.sin(2 * np.pi * f * s_ + i) for i, f in enumerate((1318, 1396, 1975, 2093))); put(MU, reverb(x * adsr(d, 1.0, 1.0), 2.4, .5), t0, g)
def achieve(t0, g=.06):
    for i, m in enumerate((76, 80, 83, 88)): bell_fx(m, t0 + i * .06, g * (.8 + .1 * i))
    whoosh(t0 - .05, .3, 2000, 9000, .06)
def timestop(t0, g=.25, low=False):
    d = .9; s_ = tt(d); f = (900 if not low else 300) * np.exp(-s_ * 4) + 60
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-s_ / .35) * .5 + hp(noise(d), 3000) * np.exp(-s_ / .08) * .4
    put(FX, reverb(x, 2.2, .45), t0, g)
def shimmer(t0, d, g=.04, f0=800, f1=3200):
    s_ = tt(d); f = f0 + (f1 - f0) * (s_ / d); put(FX, reverb(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * s_ / d), 1.6, .4), t0, g)
def glassbreak(t0, g=.4):
    d = 1.6; s_ = tt(d); x = hp(noise(d), 2500) * np.exp(-s_ / .2) * (rng.random(len(s_)) > .5) + np.sin(2 * np.pi * (70 - 20 * s_) * s_) * np.exp(-s_ / .25)
    put(FX, reverb(x, 2.0, .35), t0, g)
    for k in range(16): bell_fx(int(rng.integers(92, 106)), t0 + rng.random() * .5, .018)
def clang(t0, g=.35): d = 1.2; s_ = tt(d); x = sum(np.sin(2 * np.pi * f * s_) * np.exp(-s_ / (.3 + .1 * i)) for i, f in enumerate((310, 523, 787, 1180))) + lp(noise(d), 1200) * np.exp(-s_ / .03); put(FX, reverb(x, 1.4, .3), t0, g)
def foomp(t0, g=.4): d = .5; s_ = tt(d); put(FX, lp(noise(d), 500) * np.exp(-s_ / .09) + np.sin(2 * np.pi * (90 - 40 * s_) * s_) * np.exp(-s_ / .12), t0, g)
def creak(t0, d=1.2, g=.06): s_ = tt(d); f = 140 + 40 * np.sin(2 * np.pi * .8 * s_); x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * (np.sin(2 * np.pi * 9 * s_) > 0) * .3; put(FX, reverb(bp(x, 300, 2500) * np.sin(np.pi * s_ / d), 1.4, .4), t0, g, .4)
def cvoiceR(who, t0, t1, text): cvoice(who, t0, t1, text)
def U(u): return R + u
