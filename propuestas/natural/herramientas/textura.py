"""Fabrica las texturas: grano de papel y tinta de imprenta, sin costuras al repetirse (ruido armado en frecuencia)."""
import sys, numpy as np, cv2
OUT = sys.argv[1]; N = 480; rng = np.random.default_rng(6271)
fy, fx = np.meshgrid(np.fft.fftfreq(N), np.fft.fftfreq(N), indexing='ij'); r = np.hypot(fx, fy) + 1e-6
def noise(p, lo=0, hi=1): 
    s = np.fft.fft2(rng.normal(size=(N, N))) * r ** -p * (r > lo) * (r < hi); n = np.fft.ifft2(s).real; return (n - n.mean()) / n.std()
fib = np.zeros((N, N), np.float32)                          # fibras sueltas del papel
for _ in range(520):
    x, y, a, l = rng.uniform(0, N), rng.uniform(0, N), rng.uniform(0, 3.14), rng.uniform(8, 34); k = rng.normal(0, .5)
    pts = [(x + np.cos(a + k * t) * l * t, y + np.sin(a + k * t) * l * t) for t in np.linspace(0, 1, 8)]
    for dx in (-N, 0, N):
        for dy in (-N, 0, N): cv2.polylines(fib, [np.array([(q[0] + dx, q[1] + dy) for q in pts], np.int32)], False, float(rng.uniform(.3, 1)), 1, cv2.LINE_AA)
paper = 250 + noise(.35, .02) * 2.3 + noise(1.6, 0, .05) * 1.5 - fib * 7
cv2.imwrite(f'{OUT}/papel.webp', np.clip(paper, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 90])
m = noise(1.5, 0, .08) * .5 + noise(.5, .02) * .5              # tinta roja: manchas suaves y puntitos donde no pego
ink = np.dstack([np.full((N, N), v, float) for v in (30, 20, 176)]) * (1 + m[..., None] * .035)
miss = np.clip((noise(.55, .06) + noise(1.2, 0, .1) * .5 - 3.3) * 1.6, 0, .8)[..., None]
ink = ink * (1 - miss) + np.array([196, 205, 240]) * miss
cv2.imwrite(f'{OUT}/tinta.webp', np.clip(ink, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 88])
