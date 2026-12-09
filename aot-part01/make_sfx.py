#!/usr/bin/env python3
"""Procedural cinematic SFX for AOT Part01 (no external assets).
Generated with numpy only: wind ambience, rumble riser, gate impact,
transition whooshes, chaos crowd/footsteps bed, soft accents."""
import numpy as np, wave, os

SR = 48000
OUTD = "/workspace/app/aot-part01/work/sfx"
os.makedirs(OUTD, exist_ok=True)
rng = np.random.default_rng(42)

def save(name, x):
    x = np.clip(x, -0.99, 0.99)
    p = os.path.join(OUTD, name)
    with wave.open(p, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())
    print(name, f"{len(x)/SR:.2f}s peak={np.max(np.abs(x)):.2f}")

def lowpass_fft(x, cutoff):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1/SR)
    X *= np.exp(-f / max(cutoff, 1.0))
    return np.fft.irfft(X, len(x))

def smooth_env(n, points):
    xs = np.linspace(0, 1, n)
    px = np.array([p[0] for p in points]); py = np.array([p[1] for p in points])
    return np.interp(xs, px, py)

T = 72.28
# --- wind ambience, full length, baked envelope (quiet under cliffhanger) ---
n = int(T * SR); t = np.arange(n) / SR
wind = lowpass_fft(rng.standard_normal(n), 420) * 0.55
wind += lowpass_fft(rng.standard_normal(n), 140) * 0.45
lfo = 0.75 + 0.25 * np.sin(2*np.pi*0.07*t) + 0.12*np.sin(2*np.pi*0.23*t+1.3)
env = smooth_env(n, [(0,0.35),(0.15,0.55),(0.48,0.6),(0.52,0.85),(0.60,1.0),(0.62,0.55),(0.88,0.6),(0.97,0.35),(1,0.12)])
wind = wind * lfo * env
wind /= np.max(np.abs(wind)) * 1.02
save("wind_amb.wav", wind * 0.5)

# --- rumble riser 39.2 -> 44.6 (Titan reveal), ends with drop ---
def riser(dur=5.4):
    n = int(dur*SR); t = np.arange(n)/SR
    f = 28 + 44*(t/dur)**1.5
    ph = np.cumsum(2*np.pi*f/SR)
    x = 0.65*np.sin(ph) + 0.35*np.sin(ph*2.02)
    x += lowpass_fft(rng.standard_normal(n), 220) * (0.5 + t/dur)
    e = np.clip(t/dur,0,1)**1.6
    e[-int(0.18*SR):] *= np.linspace(1,0,int(0.18*SR))
    return x*e*0.8
save("rumble_riser.wav", riser())

# --- gate impact: sub thump + cracks + debris tail (3.5s) ---
def impact(dur=3.5):
    n = int(dur*SR); t = np.arange(n)/SR
    f = 26 + 38*np.exp(-t*2.2)
    ph = np.cumsum(2*np.pi*f/SR)
    x = 0.9*np.sin(ph)*np.exp(-t*1.4)
    burst = lowpass_fft(rng.standard_normal(n), 900) * np.exp(-t*6) * 0.8
    crack = np.zeros(n)
    for _ in range(26):
        i0 = int(rng.uniform(0.02,1.1)*SR); ln = int(rng.uniform(0.01,0.06)*SR)
        crack[i0:i0+ln] = rng.standard_normal(ln) * np.linspace(1,0,ln) * rng.uniform(0.3,0.9)
    debris = lowpass_fft(rng.standard_normal(n), 500) * np.exp(-np.clip(t-0.15,0,None)*1.1) * 0.4
    y = x + burst + crack + debris
    return y/np.max(np.abs(y))*0.95
save("gate_impact.wav", impact())

# --- whoosh (0.5s band-sweep approximation via chunked FFT lowpass growth) ---
def whoosh(dur=0.5):
    n = int(dur*SR); x = rng.standard_normal(n); y = np.zeros(n)
    chunk = SR//20
    for i in range(0, n, chunk):
        seg = x[i:i+chunk]; p = i/n
        cut = 300 + 2400*np.sin(np.pi*min(p*1.15,1.0))
        y[i:i+chunk] = lowpass_fft(seg, cut)
    e = np.sin(np.pi*np.clip(np.arange(n)/n,0,1))**1.5
    y *= e
    return y/np.max(np.abs(y))*0.7
save("whoosh.wav", whoosh())

# --- chaos bed 5.44s: footsteps puffs + distant rumble + crowd wash ---
def chaos(dur=5.44):
    n = int(dur*SR); t = np.arange(n)/SR
    x = lowpass_fft(rng.standard_normal(n), 650) * 0.5
    for _ in range(46):  # footstep thuds
        i0 = int(rng.uniform(0, dur-0.12)*SR); ln = int(0.09*SR)
        seg = np.sin(np.linspace(0, np.pi, ln)) * lowpass_fft(rng.standard_normal(ln), 300)
        x[i0:i0+ln] += seg * rng.uniform(0.25,0.7)
    x += 0.25*np.sin(2*np.pi*44*t) * (0.6+0.4*np.sin(2*np.pi*0.4*t))
    e = smooth_env(n, [(0,0),(0.12,1),(0.9,1),(1,0.25)])
    return x*e*0.6
save("chaos_bed.wav", chaos())

# --- soft accent (character intros / final) ---
def accent(dur=1.1):
    n = int(dur*SR); t = np.arange(n)/SR
    x = np.sin(2*np.pi*196*t)*0.5 + np.sin(2*np.pi*294*t)*0.3 + np.sin(2*np.pi*392*t)*0.15
    e = np.sin(np.pi*np.clip(t/dur,0,1))**2
    return x*e*0.5
save("soft_accent.wav", accent())
print("SFX DONE")
