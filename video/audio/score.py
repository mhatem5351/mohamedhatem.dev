"""The film's music, made from nothing but numbers: 96 BPM, D minor (nahawand).
Every node of the system has its own bell note. They arrive one job at a time and play together at the end."""
import sys, numpy as np
from scipy.signal import lfilter, butter, sosfilt, fftconvolve
from scipy.io import wavfile
SR, BPM = 48000, 96; BEAT = 60 / BPM; E8 = BEAT / 2; BAR = BEAT * 4; END = 67.5
N = int(SR * END); R = np.random.default_rng(96)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
T = lambda d: np.arange(int(SR * d)) / SR
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
class Bus:
    def __init__(s): s.b = np.zeros((2, N + SR * 6))
    def add(s, t, x, g=1.0, pan=0.0):
        i = int(round(t * SR)); x = np.atleast_2d(x)
        if i < 0: x = x[:, -i:]; i = 0
        a = (pan + 1) * np.pi / 4; L, Rr = np.cos(a) * 1.414, np.sin(a) * 1.414
        n = min(x.shape[1], s.b.shape[1] - i)
        s.b[0, i:i + n] += x[0, :n] * g * L; s.b[1, i:i + n] += x[-1, :n] * g * Rr
pads, bass, oud, bell, drum, fx = (Bus() for _ in range(6))

# ---- instruments
def pluck(m, d=2.2, bright=0.55, damp=0.9965):
    """An oud-like course: two strings a few cents apart, plucked near the bridge, through a small wooden body."""
    out = 0
    for cents in (-3.2, 3.6):
        f = hz(m) * 2 ** (cents / 1200); per = SR / f; s = 0.5 - bright * 0.32; D = per - s; k = int(D); fr = D - k
        n = int(SR * d); ex = np.zeros(n); L = int(per); ns = R.uniform(-1, 1, L); ns = lfilter([bright], [1, bright - 1], ns); ex[:L] = ns
        p = max(1, int(per * 0.17)); e2 = ex.copy(); e2[p:] -= 0.85 * ex[:-p]
        a = np.zeros(k + 3); a[0] = 1; a[k:k + 3] -= damp ** (1 + 110 / f * 0) * np.convolve([1 - fr, fr], [1 - s, s]); out = out + lfilter([1], a, e2)
    body = out + 1.1 * bp(out, 95, 210) + 0.8 * bp(out, 330, 620) - 0.35 * bp(out, 1500, 2600)
    t = T(d); body = hp(body * np.exp(-t * 0.9) * np.minimum(1, (d - t) / 0.12), 70); return body / np.max(np.abs(body))
def bellnote(m, d=3.4):
    t = T(d); f = hz(m); x = sum(a * np.sin(2 * np.pi * f * r * t + p) * np.exp(-t * k) for r, a, k, p in [(1, 1, 1.5, 0), (2.003, .42, 2.4, 1), (3.01, .2, 4.2, 2), (4.17, .13, 7, .4), (6.8, .06, 13, 1.2)] if f * r < 16000)
    return x * np.minimum(1, t / 0.003) * np.minimum(1, (d - t) / 0.2) / 1.5
def pad(notes, d, open_=0.5):
    t = T(d + 1.3); out = np.zeros((2, len(t))); env = np.minimum(1, t / 0.55) * np.where(t > d, np.exp(-(t - d) * 3.2), 1) * np.minimum(1, (d + 1.3 - t) / 0.1)
    for m in notes:
        for ch in (0, 1):
            for det in (-7, 0.8, 6.5):
                f = hz(m) * 2 ** ((det + ch * 1.7) / 1200); ph = R.uniform(0, 6.28)
                for h in range(1, 13):
                    if f * h > 7000: break
                    out[ch] += np.sin(2 * np.pi * f * h * t + ph * h) / h ** (2.3 - open_ * 0.9) * (1 if h < 3 else np.minimum(1, t / (0.4 + h * 0.09)))
    return out * env / (len(notes) * 2.6)
def sub(m, d):
    t = T(d + .08); f = hz(m); x = np.sin(2 * np.pi * f * t) + 0.5 * np.sin(4 * np.pi * f * t) + 0.3 * np.sin(6 * np.pi * f * t) + .14 * np.sin(8 * np.pi * f * t)
    return np.tanh(1.3 * x) * np.minimum(1, t / 0.008) * np.where(t > d, np.maximum(0, 1 - (t - d) / .08), np.exp(-t * 0.8))
def doum(g=1):
    t = T(.6); f = 58 + 70 * np.exp(-t * 34); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 8.5); x += 0.25 * bp(R.normal(0, 1, len(t)), 300, 1200) * np.exp(-t * 90); return g * x
def tek(g=1):
    t = T(.22); x = bp(R.normal(0, 1, len(t)), 1700, 5200) * np.exp(-t * 46) * 1.4 + 0.5 * np.sin(2 * np.pi * 412 * t) * np.exp(-t * 42) + 0.28 * np.sin(2 * np.pi * 930 * t) * np.exp(-t * 60); return g * x
def shaker(g=1, k=70):
    t = T(.12); return g * hp(R.normal(0, 1, len(t)), 6500) * np.exp(-t * k) * np.minimum(1, t / .004)
def tick(f=3200, k=240): t = T(.05); return np.sin(2 * np.pi * f * t) * np.exp(-t * k) + 0.3 * hp(R.normal(0, 1, len(t)), 5000) * np.exp(-t * 500)
def whoosh(d, f0, f1, peak=.8):
    n = int(SR * d); t = np.linspace(0, 1, n); out = np.zeros((2, n)); env = np.where(t < peak, (t / peak) ** 2.4, ((1 - t) / (1 - peak)) ** 1.6)
    for ch in (0, 1):
        x = R.normal(0, 1, n); seg = 24; e = np.linspace(0, n, seg + 1).astype(int); y = np.zeros(n)
        for i in range(seg):
            a, b = max(0, e[i] - 900), min(n, e[i + 1] + 900); f = f0 * (f1 / f0) ** ((i + .5) / seg); w = np.ones(b - a); w[:min(1800, b - a)] *= np.linspace(0, 1, min(1800, b - a)) if a else 1; 
            if b < n: q_ = min(1800, b - a); w[-q_:] *= np.linspace(1, 0, q_)
            y[a:b] += bp(x[a:b], f * .72, min(f * 1.4, 20000), 1) * w
        out[ch] = y * env
    return out
pan_of = lambda i, n: -0.6 + 1.2 * i / max(1, n - 1)

# ---- harmony: one chord per bar
CH = {'Dm': (38, [57, 62, 65, 69]), 'Bb': (34, [58, 62, 65, 70]), 'Gm': (43 - 12 + 0, [58, 62, 67, 70]), 'C': (36, [55, 60, 64, 67]), 'F': (41 - 0, [57, 60, 65, 69]), 'A': (33, [57, 61, 64, 67]), 'D5': (38, [57, 62, 64, 69])}
BARS = ['Dm', 'Dm', 'Dm', 'Bb', 'Gm', 'Dm', 'C', 'Bb', 'C', 'Dm', 'Bb', 'F', 'Gm', 'Dm', 'A', 'Dm', 'Bb', 'C', 'F', 'C', 'Dm', 'Bb', 'C', 'Bb', 'C', 'D5', 'D5']
for i, c in enumerate(BARS):
    if i == 26: continue
    root, notes = CH[c]; op = 0.25 + 0.5 * min(1, i / 16) if i < 18 else (0.15 if i < 20 else 0.85); g = 0.34 if i > 1 else 0.3
    pads.add(i * BAR - (.12 if i else 0), pad(notes, BAR * (2.1 if i == 25 else 1), op), g * (1.0 if i < 20 else 1.12))
    if i < 2: continue
    lv = .5
    if i in (18,): pat = [(0, 3.6)]
    elif i < 4: pat = [(0, 1.6), (2.5, 1.2)]
    elif i < 23: pat = [(0, 1.3), (1.5, .45), (2, .9), (3.5, .45)]
    elif i < 25: pat = [(0, 1.8), (2, 1.8)]
    else: pat = [(0, 6)]
    for b, l in pat: bass.add(i * BAR + b * BEAT, sub(root if b != 3.5 else root + 7 if root < 38 else root - 5, l * BEAT), lv * (1 if b == 0 else .78))

# ---- the oud line, in eighths
P = dict(D3=50, F3=53, A3=57, C4=60, D4=62, E4=64, F4=65, G4=67, A4=69, B4=70, C5=72, Cs=73, D5=74, E5=76, F5=77, G5=79, A5=81)
LINE = {
 0: [(4, 'D4', .5)], 1: [(0, 'A3', .5), (3, 'D4', .55), (4, 'F4', .6), (6, 'E4', .55)],
 2: [(0, 'D4', .9), (3, 'A4', .8), (4, 'G4', .7), (5, 'F4', .7), (6, 'E4', .7), (7, 'F4', .6)], 3: [(0, 'D4', .9), (3, 'F4', .7), (4, 'E4', .7), (5, 'D4', .7), (6, 'C4', .7), (7, 'D4', .6)],
 4: [(0, 'G4', .9), (2, 'B4', .8), (3, 'A4', .7), (4, 'G4', .8), (6, 'F4', .7), (7, 'G4', .6)], 5: [(0, 'A4', .9), (3, 'F4', .7), (4, 'E4', .75), (6, 'D4', .8)], 6: [(0, 'E4', .85), (2, 'G4', .75), (3, 'F4', .7), (4, 'E4', .75), (6, 'C4', .7), (7, 'D4', .6)],
 7: [(0, 'F4', .9), (2, 'D4', .7), (3, 'F4', .7), (4, 'B4', .85), (6, 'A4', .7), (7, 'G4', .65)], 8: [(0, 'E4', .85), (2, 'G4', .75), (4, 'C5', .85), (6, 'B4', .75), (7, 'A4', .7)],
 9: [(0, 'D5', 1), (2, 'A4', .8), (3, 'D5', .8), (4, 'C5', .85), (5, 'B4', .75), (6, 'A4', .75), (7, 'G4', .7)], 10: [(0, 'F4', .9), (2, 'B4', .8), (3, 'A4', .75), (4, 'B4', .85), (6, 'C5', .8), (7, 'D5', .75)], 11: [(0, 'C5', .95), (2, 'A4', .8), (3, 'G4', .7), (4, 'A4', .85), (6, 'F4', .75), (7, 'A4', .7)],
 12: [(0, 'D5', 1), (2, 'B4', .8), (3, 'D5', .8), (4, 'G4', .8), (5, 'A4', .75), (6, 'B4', .8), (7, 'A4', .7)], 13: [(0, 'A4', .95), (2, 'F4', .75), (3, 'A4', .75), (4, 'D5', .9), (6, 'C5', .75), (7, 'A4', .7)], 14: [(0, 'Cs', .95), (2, 'E5', .85), (3, 'D5', .8), (4, 'Cs', .85), (5, 'B4', .75), (6, 'A4', .75), (7, 'G4', .65)],
 15: [(0, 'D5', 1), (4, 'A4', .75), (6, 'F4', .7)], 16: [(0, 'B4', .95), (2, 'D5', .8), (3, 'C5', .75), (4, 'B4', .8), (6, 'F4', .7)], 17: [(0, 'G4', .85), (2, 'C5', .8), (4, 'E5', .9), (6, 'D5', .8), (7, 'C5', .7)],
 20: [(0, 'D5', 1), (1, 'D5', .6), (3, 'A4', .8), (4, 'F5', 1), (5, 'E5', .8), (6, 'D5', .8), (7, 'C5', .75)], 21: [(0, 'D5', 1), (2, 'B4', .8), (3, 'F5', .9), (4, 'D5', .9), (6, 'C5', .8), (7, 'B4', .75)], 22: [(0, 'C5', 1), (2, 'G4', .8), (3, 'C5', .8), (4, 'E5', 1), (5, 'D5', .8), (6, 'C5', .8), (7, 'E5', .8)],
 23: [(0, 'D5', 1), (6, 'F5', .7)], 24: [(0, 'E5', .9), (4, 'G4', .7), (6, 'C5', .7)], 25: [(0, 'D4', .9), (0.12, 'A4', .8), (.24, 'D5', .9)],
}
for bar, ev in LINE.items():
    for e, n, v in ev:
        human = R.normal(0, .004); oud.add(bar * BAR + e * E8 + human, pluck(P[n], 2.6 if bar < 25 else 4.6, .42 + .25 * v), .4 * v, -.18)
        if 20 <= bar < 23: oud.add(bar * BAR + e * E8 + .011, pluck(P[n] - 12, 2, .4), .24 * v, .28)
        if bar in (9, 12, 20, 21) and e == 0: oud.add(bar * BAR + .024, pluck(P[n] - 12, 2.2, .5), .26, .2)

# ---- drums: maqsum (doum tek . tek doum . tek .)
for i in range(4, 23):
    if i in (18, 19): continue
    full = i >= 9; t0 = i * BAR
    for e, k, v in [(0, 'd', 1), (1, 't', .62), (3, 't', .7), (4, 'd', .9), (6, 't', .75)] + ([(7.0, 't', .35), (6.5, 't', .28)] if full and i % 2 else []):
        if k == 't' and not full and e in (1,): continue
        (drum.add(t0 + e * E8, doum(), .52 * v * (1 if full else .8)) if k == 'd' else drum.add(t0 + e * E8 + R.normal(0, .003), tek(), .17 * v * (1 if full else .7), .3))
    if full:
        for s in range(16): drum.add(t0 + s * E8 / 2 + R.normal(0, .002), shaker(k=55 if s % 4 == 2 else 95), (.052 if s % 4 == 2 else .026) * (1.25 if i >= 20 else 1), -.38)
for i, e in enumerate(np.arange(0, 8, 2)): drum.add(45 + e * E8 * 1, doum(), .34)                       # run: a heartbeat
for i, e in enumerate(np.arange(0, 8, 1)): drum.add(47.5 + e * E8, doum(), .2 + .03 * i)
for i in range(12): drum.add(50 - (12 - i) * E8 / 2, tek(), .03 + .012 * i, .2)
for b in (5, 22.5, 30, 37.5, 50, 57.5): drum.add(b, doum(), .55); fx.add(b - .0, lp(whoosh(1.8, 5200, 900, .02), 6000), .07)

# ---- the nodes: a note each, on arrival; then together
LAND = dict(data=(5, 62), retrieve=(14.375, 65), orchestrator=(22.5, 69), guard=(25, 72), generate=(26.25, 74), rerank=(30, 76), gpu=(33.125, 77), tools=(37.5, 81), evaluate=(41.25, 86))
names = list(LAND)
for i, (k, (t, m)) in enumerate(LAND.items()): bell.add(t, bellnote(m), .36, pan_of(i, 9)); bell.add(t, bellnote(m + 12, 2), .1, -pan_of(i, 9))
RT = [('guard', .5), ('orchestrator', .95), ('data', .75), ('retrieve', 1.4), ('rerank', 1.9), ('tools', 1.95), ('generate', 2.4), ('evaluate', 2.9)]
for k, s in RT: bell.add(45.625 + s * 1.02, bellnote(LAND[k][1] if k != 'evaluate' else 84), .3, pan_of(names.index(k), 9))
bell.add(45.3, bellnote(79), .2); [bell.add(48.62 + i * .1, bellnote(m), .2, .3) for i, m in enumerate((79, 84, 91))]
for r_ in range(3):
    for k, s in RT:
        if k in ('data', 'tools'): continue
        bell.add(50 + r_ * 2.5 + s * .68, bellnote(LAND[k][1] + (12 if LAND[k][1] < 70 else 0), 1.6), .085, pan_of(names.index(k), 9))
for i, k in enumerate(names): bell.add(58.6 + i * .1, bellnote(LAND[k][1]), .24, pan_of(i, 9))
for i, m in enumerate((74, 81, 86, 88)): bell.add(62.5 + i * .16, bellnote(m, 4.6), .2, pan_of(i, 4))

# ---- sounds of the pictures
fx.add(4.0, whoosh(1.0, 500, 3600, .97), .17); fx.add(1.2, whoosh(3.6, 200, 1500, .9), .05)
for i in range(64): fx.add(5.62 + i / 32 + R.normal(0, .004), tick(2300 + R.uniform(-300, 300), 420), .018, .35)                   # SQL being typed
for _ in range(900):                                                                                                                # the sources pouring in
    u = R.uniform(); t0 = 11.5 + u * 1.5 + .75; f = hz(R.choice([74, 77, 81, 84, 86, 89, 93, 98])); tt = T(.16); fx.add(t0 + R.uniform(-.25, .2), np.sin(2 * np.pi * f * tt) * np.exp(-tt * 38), .012, R.uniform(-.9, .9))
fx.add(11.3, whoosh(2.6, 900, 5200, .85), .06)
for i in range(12): fx.add(14.85 + i * .0625, tick(2100 + R.uniform(-200, 200), 380), .04, .1)
for i, m in enumerate((81, 86)): bell.add(15.78 + i * .09, bellnote(m, 1.4), .13, .2)
fx.add(17.3, whoosh(2.8, 260, 1400, .5), .07)
for i in range(6): oud.add(18.4 + i * .3125, pluck((86, 81, 84, 79, 82, 77)[i], .7, .7), .09, pan_of(i, 6))
for i in range(14): fx.add(22.9 + i * .0893, tick(hz(74 + [0, 3, 5, 7, 10, 12, 15, 17, 19, 22, 24, 27, 29, 31][i] - 0), 60), .05, pan_of(i, 14))
fx.add(26.75, whoosh(1.5, 700, 4200, .35), .13)
for i in range(6): fx.add(30.3 + i * .156, tick(hz(74 + [0, 3, 7, 10, 12, 15][i]), 60), .05, pan_of(i, 6))
fx.add(33.0, whoosh(4.2, 90, 170, .3), .1)
for i in range(48): fx.add(33.8 + i * E8 / 4, tick(1100 + 500 * (i % 4 == 0), 200), .016, -.5 + (i % 8) / 8)
for i in range(96): fx.add(37.72 + i * .0155, tick(4400 if i < 27 else 2700, 300), .055 if i < 27 else .034, -.7 + 1.4 * i / 95)
fx.add(40.55, tick(900, 120), .2, .1)
for i, m in enumerate((77, 81, 86)): bell.add(40.68 + i * .075, bellnote(m, 1.6), .15, .15)
for i in range(7): fx.add(42.5 + i * .09, tick(hz(74 + [0, 3, 5, 7, 10, 12, 15][i]) , 50), .06, -.5 + i * .12)
fx.add(48.4, whoosh(1.6, 300, 6000, .98), .15)
for i in range(6): fx.add(50.1 + i * 1.25, whoosh(.35, 1800, 5200, .5), .045, -.3)
fx.add(56.3, whoosh(1.2, 400, 4500, .98), .11); fx.add(57.5, whoosh(1.2, 3000, 700, .25), .1)

# ---- room, balance, master
def room(d, damp, seed):
    r = np.random.default_rng(seed); n = int(SR * d); t = np.arange(n) / SR; ir = np.stack([lp(r.normal(0, 1, n), damp, 1) for _ in range(2)]) * np.exp(-t * 6.9 / d); pre = int(.018 * SR); ir = np.concatenate([np.zeros((2, pre)), ir], 1); return hp(ir, 180) / np.sqrt(np.sum(ir ** 2, 1, keepdims=True))
hall = room(2.6, 4200, 3); near = room(.7, 6500, 4)
wet = lambda b, ir, g: np.stack([fftconvolve(b[c], ir[c])[:b.shape[1]] for c in (0, 1)]) * g
duck = np.ones(N + SR * 6)
for i in range(9, 23):
    if i in (18, 19): continue
    for e in (0, 4): k = int((i * BAR + e * E8) * SR); m = int(.32 * SR); duck[k:k + m] = np.minimum(duck[k:k + m], .62 + .38 * (np.arange(m) / m) ** .7)
P_ = np.stack([hp(c, 130) for c in pads.b]) * duck
mix = P_ * .92 + bass.b * (.4 + .6 * duck) * .3 + oud.b * 2.05 + bell.b * 1.0 + drum.b * .95 + fx.b * 1.25
mix = mix + wet(P_, hall, .2) + wet(oud.b, hall, .42) + wet(oud.b, near, .32) + wet(bell.b, hall, .42) + wet(drum.b, near, .12) + wet(fx.b, hall, .28)
mix = mix[:, :N]; t = np.arange(N) / SR
mix *= np.interp(t, [0, 4.9, 5, 10, 22.4, 22.5, 44.9, 45.2, 49.9, 50, 57.4, 57.6, 67.5], [.95, 1.0, .78, .82, .86, 1, 1, .8, .92, 1.12, 1.12, .98, .95])   # the film builds, breathes at 45, opens at 50
mix *= np.minimum(1, t / .05) * np.where(t > 64.6, np.maximum(0, 1 - (t - 64.6) / 2.85) ** 1.6, 1)
mix = np.tanh(mix / np.percentile(np.abs(mix), 99.95) * .95) * .8
out = sys.argv[1] if len(sys.argv) > 1 else 'out/score.wav'
wavfile.write(out, SR, (mix.T * 32767 * .98).astype(np.int16)); print('ok', out, mix.shape[1] / SR)
if '--stems' in sys.argv:
    for n_, b in dict(pads=P_, bass=bass.b, oud=oud.b, bell=bell.b, drum=drum.b, fx=fx.b).items(): print(n_, 'rms by scene', [round(float(20 * np.log10(np.sqrt(np.mean(b[:, int(a * SR):int(z * SR)] ** 2)) + 1e-9)), 1) for a, z in [(0, 5), (5, 10), (10, 17.5), (17.5, 22.5), (22.5, 30), (30, 37.5), (37.5, 45), (45, 50), (50, 57.5), (57.5, 67.5)]])

if '--stems' in sys.argv:
    m = mix.mean(0); F = np.abs(np.fft.rfft(m)) ** 2; fr = np.fft.rfftfreq(len(m), 1 / SR); tot = F.sum()
    print('share of energy', {f'{a}-{z}': round(float(100 * F[(fr >= a) & (fr < z)].sum() / tot), 1) for a, z in [(20, 80), (80, 200), (200, 500), (500, 1500), (1500, 5000), (5000, 16000)]})
    print('stereo correlation', round(float(np.corrcoef(mix)[0, 1]), 2), 'dc', float(mix.mean()))
    for nm, (t_, _) in LAND.items(): a = int((t_ - .02) * SR); w = np.abs(m[a:a + int(.12 * SR)]); print(nm, 'onset at', round(t_ - .02 + float(np.argmax(np.diff(np.convolve(w, np.ones(240) / 240, 'same')))) / SR, 3), 'wanted', t_)
