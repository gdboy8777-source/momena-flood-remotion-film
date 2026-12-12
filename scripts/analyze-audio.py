"""Derive per-frame voice envelope (30 fps) + fine pause map from narration.wav -> src/film/data/voice.json
   env: string of base-36 digits 0..z scaled 0..35 (one char per frame) = smoothed speech loudness (normalised)
"""
import wave, json, numpy as np, sys
w = wave.open("narration/narration.wav"); sr = w.getframerate(); n = w.getnframes()
x = np.frombuffer(w.readframes(n), dtype=np.int16).astype(np.float32) / 32768.0
FPS = 30
hop = sr // 100  # 10 ms
k = len(x) // hop
rms = np.sqrt((x[: k * hop].reshape(k, hop) ** 2).mean(axis=1))
# gentle high-pass-ish: remove very slow noise floor
floor = np.percentile(rms, 8)
peak = np.percentile(rms, 98)
r = np.clip((rms - floor * 1.6) / (peak - floor * 1.6), 0, 1.5)
# per-frame (33.3ms) = max of 3-4 hops, then light smoothing
nf = int(len(x) / sr * FPS) + 2
fr = np.zeros(nf)
for f in range(nf):
    a = int(f * 100 / FPS); b = int((f + 1) * 100 / FPS) + 1
    seg = r[a:b]
    fr[f] = seg.max() if len(seg) else 0
sm = np.convolve(fr, [0.25, 0.5, 0.25], mode="same")
env = np.clip(sm, 0, 1.0)
chars = "0123456789abcdefghijklmnopqrstuvwxyz"
s = "".join(chars[int(round(v * 35))] for v in env)
# Separate, strictly frame-local mouth envelope. Unlike the pause detector above,
# it uses no neighbouring frames, so silence does not inherit the previous
# frame's voice and an onset is not borrowed from the future.
mouth = []
for f in range(nf):
    a = int(f * sr / FPS); b = min(len(x), int((f + 1) * sr / FPS))
    seg = x[a:b]
    level = np.sqrt(np.mean(seg * seg)) if len(seg) else 0
    v = np.clip((level - floor * 1.6) / (peak - floor * 1.6), 0, 1)
    mouth.append(chars[int(round(v * 35))])
# fine pauses: runs of >= 4 frames (≈0.13 s) where env < 0.06
pauses = []
f = 0
while f < nf:
    if env[f] < 0.06:
        g = f
        while g < nf and env[g] < 0.06: g += 1
        if g - f >= 4: pauses.append([round(f / FPS, 3), round(g / FPS, 3)])
        f = g
    else: f += 1
json.dump({"fps": FPS, "frames": nf, "env": s, "mouthEnv": "".join(mouth), "pauses": pauses}, open("src/film/data/voice.json", "w"), separators=(",", ":"))
print("frames", nf, "pauses", len(pauses), "floor", floor, "peak", peak, "voiced%", float((env > 0.1).mean()))
