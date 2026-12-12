"""SFX + score + System voice for everything after the opening (local t = 0 at the end of the opening title)."""
import numpy as np, soundfile as sf
from scipy import signal
SR = 48000
END = 109.6
N = int(SR * END)
FX = np.zeros((N, 2)); MU = np.zeros((N, 2)); VO = np.zeros((N, 2)); rng = np.random.default_rng(23)
def tt(d): return np.arange(int(d * SR)) / SR
from timemap import NEW, BYPASS
WARP = [True]
def put(bus, x, t, g=1.0, pan=0.0):
    if WARP[0] and t >= 34.15: t += 2.4
    t = NEW(t)
    if t is None: return
    i = int(t * SR); x = x * g; j = min(N, i + len(x)); x = x[:j - i]
    if j <= i: return
    bus[i:j, 0] += x * np.sqrt(.5 * (1 - pan)); bus[i:j, 1] += x * np.sqrt(.5 * (1 + pan))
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
# ---------- sfx vocabulary ----------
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
def zap(t0, t1, g=.25):
    d = t1 - t0; s = tt(d); x = bp(noise(d), 1500, 9000) * (np.abs(np.sin(2 * np.pi * 60 * s)) ** 4) * (.6 + .4 * np.sign(np.sin(2 * np.pi * 7 * s)))
    x += np.sin(2 * np.pi * 120 * s) * .25 * (np.sin(2 * np.pi * 11 * s) > 0); put(FX, x * adsr(d, .01, .05), t0, g, .2)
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
    v, sr = sf.read(f'voice/{name}.wav'); v = signal.resample_poly(v, SR, sr); v = reverb(np.tanh(bp(v * .9, 180, 6500) * 1.6) * .6, .7, .18); put(VO, v, t, g)
    return t + len(v) / SR

rng = np.random.default_rng(41)
VOICE = []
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
    v, sr = sf.read(f'voice/{name}.wav'); v = signal.resample_poly(v, SR, sr); n = len(v); s = np.arange(n) / SR
    v = v * (1 - .55 * (np.sin(2 * np.pi * 5.3 * s) > .85)); v = v + .5 * np.roll(v, int(.012 * SR)) * (np.sin(2 * np.pi * .7 * s) > 0)
    v = np.tanh(bp(v, 250, 4200) * 2.2) * .55 + hp(noise(n / SR)[:n], 3000) * .02; v = reverb(v, 1.4, .35); put(VO, v, t, g); return t + n / SR


_put = put
HOOK = [False]
def put(bus, x, t, g=1.0, pan=0.0):
    if HOOK[0]: return _put(bus, x, t, g, pan)
    if t < 3.8: return
    return _put(bus, x, t + .6, g, pan)
import json
DLG=json.load(open('dlg.json'));TAGS=json.load(open('tags.json'))
RB,RL,BRK,SL0,SLD=33.5,37.5,39.6,33.45,1.6
VOICE=[]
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
    d=1.2;s_=tt(d);put(FX,lp(noise(d),900)*np.exp(-s_/.35)*.5,t+.15,.25)  # splash
def slowboing(t,g=.6):
    d=2.4;s_=tt(d);f=90+50*np.exp(-s_*2.2)*np.sin(2*np.pi*4*s_);x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-s_/.7)+np.sin(2*np.pi*(40-12*s_)*s_)*np.exp(-s_/.5)*1.1+lp(noise(d),600)*np.exp(-s_/.08)*.6
    put(FX,reverb(x,2.5,.35),t,g)
def ding(t,g=.07):d=1.2;s_=tt(d);put(FX,reverb(sum(np.sin(2*np.pi*mf(m)*s_)*np.exp(-s_/.4) for m in (88,95)),1.4,.3),t,g,.2)
# ---------- ambience ----------
t=tt(END);amb=lp(noise(END),220)*.03+bp(noise(END),5000,9000)*.004;fi=np.clip(t/.3,0,1)*np.clip((48.2-t)/.5,0,1)
corr=((t>3.8)&(t<8.4)).astype(float);put(FX,amb*fi*(1-.6*corr)+.012*np.sin(2*np.pi*50*t)*corr,0)
# ---------- S1 hook ----------
for ts in np.arange(0.0,2.95,2*np.pi/10):swipe(ts,.07,.3)
crack(0.05,.14);crack(1.2,.12);crack(2.2,.12);crack(2.98,.45,True)
for d_ in DLG:
    pop(d_[1]);cvoice(d_[0],d_[1],d_[2],d_[3])
for tg in TAGS:whoosh(tg[1],.25,1500,6000,.05);tick(tg[1]+.15,.06)
whoosh(3.6,.25,300,3000,.15)
# ---------- S2 corridor ----------
steps(3.85,4.8,.29,.22,-.3);ui_open(4.35);typing(4.6,7);typing(5.3,7);VOICE.append((4.65,voice('pa_reroute',4.65)))
glitch(5.3,.3,.14);static(5.3,.25,.08);blip(660,5.42,.05);boing(5.42,.06)
d=.6;s_=tt(d);put(FX,bp(noise(d),300,1200)*np.sin(np.pi*s_/d)*.09,6.95,1,-.1)
doorfx(7.2);steps(7.45,8.2,.29,.2,.2);whoosh(8.1,.4,200,2500,.12)
# ---------- S3 rink ----------
whoosh(8.4,.6,200,3000,.16);ui_open(8.9);typing(9.25,7);typing(10.55,12);typing(11.95,15,34,.035);VOICE.append((9.3,voice('pa_ice2',9.3)))
for ts in np.arange(8.4,13.6,2*np.pi/10):swipe(ts,.02,.5)
crack(11.0,.06)
# ---------- S4 ----------
for ts in np.arange(13.6,15.0,2*np.pi/10):swipe(ts,.07,.3)
crack(13.65,.15);static(15.0,.4,.12);glitch(15.05,.2,.1);ui_open(15.35);glitch(15.4,.15,.08)
for k in range(17):tick(15.6+k/24,.045,-.1)
VOICE.append((15.6,gvoice('pa_fake',15.6)));static(16.9,.3,.1);glitch(17.0,.15,.08)
for ts in np.arange(17.2,18.6,2*np.pi/15):swipe(ts,.08,.3)
crack(17.35,.18)
# ---------- S5 deduction ----------
whoosh(18.6,.3,400,3000,.08);scribble(19.85,.5,.07);insight(19.9,.04);whoosh(20.3,.18,1500,6000,.08);whoosh(20.4,.18,1500,6000,.08)
for ts in np.arange(19.8,24.3,2*np.pi/10):swipe(ts,.035,.3)
scribble(20.5,.8,.06);scribble(21.4,.9,.06);insight(22.45,.08);ui_open(23.45);whoosh(23.8,.16,2000,8000,.14);stampfx(23.95)
whoosh(24.3,.25,400,3000,.08)
# ---------- S6 the bet ----------
whoosh(25.8,.3,300,2500,.12);clunk(26.25,.3);d=.3;s_=tt(d);put(FX,np.sin(2*np.pi*120*s_)*np.exp(-s_/.05)*.2,26.25,1)
for k,tf in enumerate((30.4,30.5)):blip(1568+300*k,tf,.045)
insight(30.6,.05);scribble(30.6,.6,.05)
whoosh(31.9,.3,300,2000,.08);thud(32.4,.25);glide(32.42,1.05,.1,-.3,2200)
# ---------- slow motion + impact ----------
d=1.6;s_=tt(d);put(FX,(lp(noise(d),400)*.4+np.sin(2*np.pi*45*s_)*.3)*adsr(d,.05,.4),SL0,.25)  # time thickens
slowboing(RB,.6);ping(RB+.02,.05);ding(RB+.25,.06);ding(RB+.55,.07)
glide(SL0+SLD,RL-(SL0+SLD),.09,.2,2400)
clunk(RL,.35);thud(RL,.3);glide(RL+.05,8.0,.06,.2,1700)
insight(RL+.2,.06);ding(RL+.95,.08)
shatter(BRK,.45)
# ---------- cliffhanger ----------
d=1.8;s_=tt(d);put(FX,(np.sin(2*np.pi*55*s_)*.2+bp(noise(d),80,300)*.3)*adsr(d,.3,.5),44.0,.3)
for k in range(5):static(44.1+k*.33,.06,.06)
scribble(44.7,1.4,.04)
thud(45.8,.45);whoosh(45.65,.2,1000,6000,.1)
# ---------- score ----------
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

def celesta(m, t0, g=.05, d=1.2, pan=0):
    s = tt(d); f = mf(m); x = (np.sin(2 * np.pi * f * s) + .3 * np.sin(2 * np.pi * 2 * f * s) * np.exp(-s / .15) + .12 * np.sin(2 * np.pi * 4.01 * f * s) * np.exp(-s / .05)) * np.exp(-s / .45) * adsr(d, .002, .2)
    put(MU, reverb(x, 2.2, .4), t0, g, pan)
# ================= v3 additions (new timeline, no offset) =================
HOOK[0] = True
VOICE = [(a_ + .6, b_ + .6) for a_, b_ in VOICE]
t = tt(END); amb = lp(noise(END), 220) * .035 + bp(noise(END), 5000, 9000) * .004; fi = np.clip(t / .05, 0, 1) * np.clip((52.4 - t) / .3, 0, 1)
corr = ((t > 4.4) & (t < 9.0)).astype(float); put(FX, amb * fi * (1 - .6 * corr) + .012 * np.sin(2 * np.pi * 50 * t) * corr, 0)
def buzz(t0, d, g=.05, gaps=()):
    s_ = tt(d); x = (np.sign(np.sin(2 * np.pi * 100 * s_)) * .3 + np.sin(2 * np.pi * 200 * s_) * .4 + np.sin(2 * np.pi * 300 * s_) * .2) * (1 + .3 * (rng.random(len(s_)) > .97))
    m_ = np.ones(len(s_))
    for a_, b_ in gaps: m_[int((a_ - t0) * SR):int((b_ - t0) * SR)] = 0
    put(FX, lp(x, 2500) * m_ * adsr(d, .02, .1), t0, g, .25)
def zap(t0, g=.12): d = .12; s_ = tt(d); put(FX, (hp(noise(d), 2000) * .7 + np.sign(np.sin(2 * np.pi * 120 * s_)) * .4) * np.exp(-s_ / .03), t0, g, .25)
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
# ---- cold open ----
FL = [(1.85, 1.95), (2.05, 2.3), (2.38, 2.5)]
buzz(0, 4.0, .05, FL)
for a_, b_ in FL: zap(a_, .12); zap(b_, .08)
for ts in np.arange(0.0, 1.95, 2 * np.pi / 10): swipe(ts, .07, .3)
heart(0.0, 3.6, 1.5, 2.3, .38)
crack(.1, .12); crack(1.0, .12); crack(3.6, .5, True)
for ts in np.arange(3.62, 4.0, .035): crack(ts, .05)
revswell(1.85, 1.0, .1); d = .9; s_ = tt(d); put(FX, np.sin(2 * np.pi * (38 - 8 * s_) * s_) * np.exp(-s_ / .3), 1.85, .5)
whisper(2.05, .5, .09, .6); whisper(2.38, .3, .06, .7)
for d_ in (['lao', .35, 1.8, '划了三小时……一厘米都没动。'], ['lao', 2.75, 3.6, '……谁在那儿？']): pop(d_[1], .05); cvoice(*d_)
whoosh(.55, .25, 1500, 6000, .05); tick(.7, .06)
d = .5; s_ = tt(d); put(FX, np.sin(2 * np.pi * np.cumsum(400 * np.exp(-s_ * 6) + 40) / SR) * np.exp(-s_ / .2), 4.0, .2)  # lights die
pad([16, 28], 0, 3.7, .05, 300, .3, .2); cluster(0, 1.85, .01); cluster(2.5, 1.1, .016); boom(3.6, .45, 2.0)
d = 1.5; s_ = tt(d); put(MU, reverb(np.sin(2 * np.pi * 1975 * s_) * adsr(d, .3, .9) * .5, 2.4, .5), 2.5, .03)
# ---- flicker events in the rest (old +0.6) ----
for a_, b_ in [(10.6, 10.85), (15.0, 15.35), (16.9, 17.15), (31.15, 31.32), (39.6, 39.85), (44.55, 44.78), (45.1, 45.32)]:
    a_ += .6; b_ += .6; zap(a_, .1); zap(b_, .07)
    for tz in np.arange(a_, b_, 1 / 15): zap(tz, .03)
revswell(15.6, 1.0, .08); whisper(15.65, .8, .06, -.4)  # the veteran arrives
whisper(17.95, 1.3, .045, .6); d = 1.3; s_ = tt(d); put(MU, reverb(np.sin(2 * np.pi * 2637 * s_) * adsr(d, .3, .6), 2.0, .5), 17.95, .02)  # the ghost in the ice
cluster(9.0, 5.2, .008); cluster(14.2, 5.0, .012)
heart(26.4, 34.05, 1.4, 2.7, .3)
crack(31.8, .3, True); revswell(31.75, .6, .06)
revswell(44.6, 1.0, .08); screech(45.7, 1.6, .045); whisper(45.2, .6, .05, .5)
# ---- stinger: rule 3 ----
glitch(48.85, .3, .12); static(48.85, .3, .08); ui_open(48.85)
for k in range(13): tick(48.95 + k / 14, .05, 0)
VOICE.append((49.4, gvoice('pa_rule3', 49.4)))
d = 3.1; s_ = tt(d); put(MU, (np.sin(2 * np.pi * 41.2 * s_) + .5 * np.sin(2 * np.pi * 43.6 * s_)) * adsr(d, .4, .2) * .5, 48.65, .2)
crack(51.75, .5, True); thud(51.75, .4)

# ---- fill the quiet stretches with tension, not music ----
d = 1.2; s_ = tt(d); put(FX, reverb(bp(noise(d), 200, 1500) * np.sin(np.pi * s_ / d) ** 2, 1.5, .4), 8.1, .22, .3)  # cold air spills out of the door
for tb in np.arange(20.4, 24.9, .5): tick(tb, .09, .2); tick(tb + .25, .04, .2)  # a clock: the ice is running out of time
d = 4.5; s_ = tt(d); put(MU, np.sin(2 * np.pi * 55 * s_) * (.6 + .4 * np.sin(2 * np.pi * 2 * s_)) * adsr(d, .3, .4), 20.4, .12)
heart(41.6, 44.6, 1.0, 1.4, .26); d = 3.2; s_ = tt(d); put(MU, reverb(sum(np.sin(2 * np.pi * f * s_) for f in (82.4, 87.3)) * adsr(d, .5, .6), 2.0, .4), 41.5, .06)

HOOK[0] = True
def achieve(t0, g=.06):
    for i, m in enumerate((76, 80, 83, 88)): bell_fx(m, t0 + i * .06, g * (.8 + .1 * i))
    whoosh(t0 - .05, .3, 2000, 9000, .06)
# ---- game layer SFX ----
blip(1320, 14.25, .05); blip(1760, 14.33, .04)  # tracker appears
blip(1568, 24.6, .06); blip(2093, 38.42, .06)  # objectives ticked
achieve(24.85); achieve(35.0); achieve(41.05)
ui_open(29.0); [tick(29.1 + k * .1, .06) for k in range(6)]; thud(29.75, .3)  # the bet card: countdown, lock
alarm(31.8, 3, .05)  # ice integrity below 15%


# ================= v5: freeze explainer + the rest of the episode (film time) =================
VOICE = [(a_ + (2.4 if a_ >= 34.15 else 0), b_ + (2.4 if b_ >= 34.15 else 0)) for a_, b_ in VOICE]
WARP[0] = False; HOOK[0] = True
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
# ---- freeze explainer at the collision (34.1-36.5) ----
timestop(34.12, .2); shimmer(34.7, 1.0, .05, 900, 3600); insight(35.45, .06); unfreeze(36.2, .1)
# ---- the rest ----
R = 54.6
def U(u): return R + u
UW = 31.5 + ((19.08 - 13.7) / (120 / 130) - 4.4); F3B = UW + 3.4
RDLG = [['xb', .3, 1.5, '等等……这个包。'], ['lao', 1.6, 2.9, '包怎么了？它自己飞过来的。'], ['xb', 17.75, 18.95, '别接！趴下！！'],
        ['xb', 29.7, 31.4, '老李！把包顶到前面——当垫子！'], ['xb', F3B + .2, F3B + 1.05, '上岸！'], ['lao', 41.4, 42.6, '他……人呢？'], ['lao', 47.8, 49.6, '他是……你的上一个新员工。']]
for w, a_, b_, tx in RDLG: pop(U(a_), .05); cvoice(w, U(a_), U(b_), tx)
buzz(U(0), 3.0, .02)
glide(U(0), 3.0, .06, .2, 1700)
timestop(U(3.0), .25); d = 14.0; s_ = tt(d); put(FX, reverb(np.sin(2 * np.pi * 2637 * s_) * .3 * adsr(d, .5, .5), 2.0, .5), U(3.0), .015)
whoosh(U(3.5), .7, 300, 3000, .1); whoosh(U(6.1), .5, 1500, 6000, .08); thud(U(6.6), .2); whoosh(U(9.6), .3, 800, 4000, .08)
tapestop(U(11.0), .3, .05); whoosh(U(11.0), 1.6, 200, 5000, .12)
whisper(U(14.6), 1.2, .07, .5); creak(U(15.2), .8, .07)
for k in range(10): crack(U(16.0) + k * .06, .06)
glassbreak(U(16.6), .45)
glide(U(17.0), 3.5, .06, .2, 1700)
whoosh(U(17.0), .5, 300, 2000, .08); alarm(U(17.15), 2, .05)
d = 2.6; s_ = tt(d); put(FX, reverb(lp(noise(d), 700) * np.sin(np.pi * s_ / d) ** 2, 1.8, .4), U(17.75), .22)  # the bag, slowed, passing overhead
whoosh(U(18.0), .3, 400, 2500, .06)
timestop(U(20.5), .22, True); ui_open(U(20.8)); typing(U(21.0), 13); typing(U(21.9), 3)
VOICE.append((U(21.15), voice('pa_rule4', U(21.15))))
timestop(U(24.4), .12); scribble(U(24.5), .7, .06); scribble(U(25.6), .9, .06); insight(U(26.9), .07)
for k in range(15): tick(U(27.8) + k * .1, .05)
bell_fx(88, U(29.4), .05)
whoosh(U(31.5), .4, 300, 3000, .12)
for a_ in (31.5, 31.6): zap(U(a_), .1)
whisper(U(31.55), .6, .05, .6)
glide(U(31.5), UW - 31.5, .1, .2, 2000); heart(U(31.5), U(32.9), 2.2, 3.0, .32)
foomp(U(UW), .55); clang(U(UW), .3); thud(U(UW), .5)
timestop(U(UW + .05), .15); zap(U(UW + .2), .1); shimmer(U(UW + 1.0), .8, .03, 400, 900); unfreeze(U(F3B - .2), .1)
for k in range(12): crack(U(F3B) + k * .16, .08)
alarm(U(F3B + .1), 3, .05)
whoosh(U(F3B + 1.0), .4, 400, 3000, .1); whoosh(U(F3B + 1.15), .4, 400, 3000, .1); thud(U(F3B + 1.5), .25); thud(U(F3B + 1.65), .25)
shatter(U(F3B + 1.9), .4)
blip(2093, U(F3B + 2.0), .06); achieve(U(F3B + 2.2)); achieve(U(UW + 2.7)); achieve(U(20.0))
zap(U(41.0), .1); zap(U(41.12), .06); creak(U(41.3), 1.4, .06); creak(U(44.0), 1.2, .05)
shimmer(U(42.6), .6, .03, 2000, 4000); steps(U(43.0), U(43.8), .29, .18, .2); whoosh(U(43.9), .25, 500, 3000, .05)
whoosh(U(44.2), .3, 800, 5000, .08); whoosh(U(45.5), .3, 800, 5000, .07); scribble(U(46.1), 1.0, .05)
d = .4; s_ = tt(d); put(FX, np.sin(2 * np.pi * (300 - 80 * s_) * s_) * np.exp(-s_ / .1) * .05, U(49.7), 1)
whoosh(U(50.0), .4, 300, 5000, .12); thud(U(50.2), .35)
for k in range(4): tick(U(50.9) + k * .25, .06)
VOICE.append((U(50.5), voice('pa_clear', U(50.5))))
whoosh(U(53.5), .4, 400, 3000, .08)
for k in range(4): tick(U(53.8) + k * .3, .05)
pop(U(55.9), .06)
glitch(U(59.5), .3, .12); static(U(59.5), .3, .08); typing(U(59.8), 20); typing(U(62.3), 15)
VOICE.append((U(60.0), gvoice('pa_0416', U(60.0))))
crack(U(63.9), .5, True); thud(U(63.9), .4)
for tb in np.arange(U(3.6), U(12.6), .5): tick(tb, .07, .2); tick(tb + .25, .03, .2)
heart(U(41.5), U(49.5), .9, 1.1, .22)

# ---- v7: flash-forward + title stamp (new film time, no remap) ----
BYPASS[0] = True
slowboing(4.42, .45); thud(4.4, .4); whoosh(4.36, .3, 1000, 6000, .12)
d = .95; s_ = tt(d); put(FX, lp(noise(d), 300) * .4 * adsr(d, .05, .3), 4.4, .3)
tapestop(5.2, .2, .08); glitch(5.3, .2, .12); d = .5; s_ = tt(d); put(FX, np.sin(2 * np.pi * np.cumsum(200 + 1800 * (s_ / d) ** 2) / SR) * .3 * (s_ / d), 4.85, .1)
thud(5.35, .35)
BYPASS[0] = False
VOICE = [(NEW(a_), NEW(b_)) for a_, b_ in VOICE if NEW(a_) is not None]
VOICE = [(a_, b_ if b_ is not None else a_ + 2) for a_, b_ in VOICE]
# ---------- the orchestral score ----------
sc_, sr_ = sf.read('score_ep02.wav'); sc_ = signal.resample_poly(sc_, SR, sr_) if sr_ != SR else sc_
SC = np.zeros((N, 2)); n_ = min(N, len(sc_)); SC[:n_] = sc_[:n_]

# ---------- mix ----------
tt_ = tt(END); duck = np.ones(N)
for a_, b_ in VOICE: duck *= 1 - .6 * np.clip(np.minimum((tt_ - (a_ - .15)) / .15, ((b_ + .25) - tt_) / .25), 0, 1)
fx = FX / max(1e-9, np.max(np.abs(FX))); mu = MU * duck[:, None]; mu /= max(1e-9, np.max(np.abs(mu))); vo = VO / max(1e-9, np.max(np.abs(VO)))
sc = SC * (1 - .45 * (1 - duck))[:, None]; sc /= max(1e-9, np.max(np.abs(sc)))
mix = fx * .6 + mu * .22 + sc * .62 + vo * .72; mix /= max(1, np.max(np.abs(mix)) / .95)
sf.write('mix_ep02.wav', mix, SR); print('ok', [round(b_ - a_, 2) for a_, b_ in VOICE])
