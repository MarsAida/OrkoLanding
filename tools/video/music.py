"""Tanıtım videosu için telifsiz, kodla üretilen arka plan müziği (numpy + scipy).
Sakin, kurumsal: yumuşak ped, hafif arpej, ölçülü bas ve vuruş. Sahne geçişleri ölçü başlarına denk gelir.
Kullanım: python music.py <çıktı.wav> [süre_sn=34.5]
"""
import sys
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, fftconvolve

SR = 48000
BAR = 2.1            # sn; ~114 BPM. Sahne sınırları (4.2 / 12.4 / 18.6 / 29.8) ölçü başlarına yakın düşer.
BEAT = BAR / 4
DUR = float(sys.argv[2]) if len(sys.argv) > 2 else 34.5
N = int(DUR * SR)
# Katmanların girdiği ölçüler (ortam değişkeniyle değiştirilebilir): arpej, bas+vuruş, zil, kapanış.
import os
ARP, DRUM, HAT, OUTRO = (int(os.environ.get(k, d)) for k, d in (('ARP', 2), ('DRUM', 6), ('HAT', 9), ('OUTRO', 14)))
rng = np.random.default_rng(7)

def hz(m): return 440.0 * 2 ** ((m - 69) / 12)
def lp(x, f, order=2): return sosfilt(butter(order, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, order=2): return sosfilt(butter(order, f, 'high', fs=SR, output='sos'), x)

def place(buf, sig, t):
    i = int(t * SR)
    if i >= N: return
    j = min(N, i + len(sig)); buf[i:j] += sig[: j - i]

# Re majör: Dadd9 – A/C# – Bm7 – Gmaj7, ikişer ölçü.
CHORDS = [
    dict(bass=38, pad=[57, 62, 64, 66, 69], arp=[74, 78, 81, 76, 81, 78, 74, 69]),   # Dadd9
    dict(bass=37, pad=[57, 61, 64, 69],     arp=[73, 76, 81, 76, 73, 76, 81, 69]),   # A/C#
    dict(bass=35, pad=[59, 62, 66, 69],     arp=[74, 78, 81, 78, 74, 78, 71, 69]),   # Bm7
    dict(bass=31, pad=[55, 59, 62, 66, 69], arp=[74, 78, 79, 78, 74, 71, 74, 78]),   # Gmaj7
]
def chord_at(bar): return CHORDS[(bar // 2) % 4]
BARS = int(np.ceil(DUR / BAR))

def pad_note(m, dur):
    t = np.arange(int(dur * SR)) / SR
    f = hz(m); x = np.zeros_like(t)
    for det in (-0.06, 0.0, 0.07):                       # hafif koro
        ff = f * 2 ** (det / 12)
        x += np.sin(2 * np.pi * ff * t) + 0.35 * np.sin(2 * np.pi * 2 * ff * t) + 0.12 * np.sin(2 * np.pi * 3 * ff * t)
    a = int(1.0 * SR); r = int(1.6 * SR)                 # uzun giriş/çıkış: akorlar birbirine karışır, boşluk kalmaz
    env = np.ones_like(t); env[:a] = np.linspace(0, 1, a) ** 1.5; env[-r:] *= np.linspace(1, 0, r) ** 1.5
    return x * env / 3

def pluck(m, vel=1.0):
    d = 0.9; t = np.arange(int(d * SR)) / SR; f = hz(m)
    x = np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 9) + 0.2 * np.sin(2 * np.pi * 3 * f * t) * np.exp(-t * 14)
    env = np.exp(-t * 5.5); env[: int(0.004 * SR)] *= np.linspace(0, 1, int(0.004 * SR))
    return x * env * vel

def bass_note(m, dur):
    t = np.arange(int(dur * SR)) / SR; f = hz(m)
    x = np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * 2 * f * t)
    env = np.exp(-t * 1.6); a = int(0.01 * SR); env[:a] *= np.linspace(0, 1, a); env[-int(0.05 * SR):] *= np.linspace(1, 0, int(0.05 * SR))
    return x * env

def kick():
    d = 0.32; t = np.arange(int(d * SR)) / SR
    f = 46 + 70 * np.exp(-t * 32); ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t * 11)

def hat():
    d = 0.06; t = np.arange(int(d * SR)) / SR
    return hp(rng.standard_normal(len(t)), 7000) * np.exp(-t * 70)

pad = np.zeros(N); arp = np.zeros(N); bass = np.zeros(N); drums = np.zeros(N); hats = np.zeros(N)
for b in range(BARS):
    t0 = b * BAR; c = chord_at(b)
    if b % 2 == 0:                                     # ped: iki ölçülük akor
        for m in c['pad']: place(pad, pad_note(m, 2 * BAR + 1.7), t0 - 0.5 if b else t0)
    if b >= ARP:                                       # arpej (sekizlikler)
        gain = 1.0 if b < OUTRO else 0.6
        for k in range(8):
            if b >= OUTRO and k % 2: continue          # kapanışta seyrelir
            place(arp, pluck(c['arp'][k], (0.9 if k % 2 == 0 else 0.6) * gain), t0 + k * BEAT / 2)
    if b >= DRUM:                                      # bas ve vuruş
        place(bass, bass_note(c['bass'], BEAT * 2.4), t0)
        place(bass, bass_note(c['bass'], BEAT * 1.4) * 0.8, t0 + 2.5 * BEAT)
        if b < OUTRO:
            place(drums, kick(), t0); place(drums, kick() * 0.8, t0 + 2 * BEAT)
    if HAT <= b < OUTRO:                               # hafif hi-hat
        for k in (1, 3, 5, 7): place(hats, hat() * (0.9 if k in (3, 7) else 0.6), t0 + k * BEAT / 2)

# arpeje noktalı sekizlik yankı
dl = int(0.75 * BEAT * SR); echo = np.zeros(N + 4 * dl); echo[:N] = arp
for i in range(1, 4): echo[i * dl : i * dl + N] += arp * (0.42 ** i)
arp = lp(echo[:N], 5200)

mix_dry = 0.26 * lp(pad, 2600) + 0.36 * arp + 0.50 * lp(bass, 220, 4) + 0.50 * drums + 0.09 * hats
# basit yankı odası: üstel sönen gürültüyle evrişim (ped ve arpej)
ir_t = np.arange(int(1.8 * SR)) / SR
def reverb(x, seed):
    ir = np.random.default_rng(seed).standard_normal(len(ir_t)) * np.exp(-ir_t * 3.2); ir = hp(lp(ir, 6000), 250); ir /= np.sqrt((ir ** 2).sum())
    return fftconvolve(x, ir)[:N]
wet_src = 0.26 * lp(pad, 2600) + 0.36 * arp
L = mix_dry + 0.22 * reverb(wet_src, 1); R = mix_dry + 0.22 * reverb(wet_src, 2)
st = np.stack([L, R], axis=1)
st = hp(st.T, 28).T
# bölüm bölüm yükselen ana seviye: giriş sakin, Karaca sahnesinden itibaren tam
tt = np.arange(N) / SR
level = np.interp(tt, [0, ARP * BAR, DRUM * BAR - 0.6, DRUM * BAR + 0.2, DUR], [0.62, 0.74, 0.86, 1.0, 1.0])
st *= level[:, None]
# giriş ve çıkış
fi = int(0.6 * SR); fo = int(min(3.2, DUR * 0.14) * SR)
st[:fi] *= np.linspace(0, 1, fi)[:, None] ** 2; st[-fo:] *= np.linspace(1, 0, fo)[:, None] ** 1.6
st = np.tanh(st / np.abs(st).max() * 1.35) / np.tanh(1.35) * 0.82          # yumuşak sınırlama, tepe ~ -1.7 dBFS
wavfile.write(sys.argv[1], SR, (st * 32767).astype(np.int16))
rms = 20 * np.log10(np.sqrt((st ** 2).mean())); print(f"wrote {sys.argv[1]} {DUR}s peak {20*np.log10(np.abs(st).max()):.1f} dBFS rms {rms:.1f} dBFS")
