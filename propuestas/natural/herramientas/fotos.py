"""Prepara las fotos: iguala el color, agrega grano fino y recorta los platos "a tijera".
Uso: python3 fotos.py <carpeta con las fotos originales> <carpeta de salida>
Para usar fotos propias del restaurante basta cambiar el archivo y volver a trazar el contorno."""
import sys, glob, numpy as np, cv2
SRC, OUT = sys.argv[1], sys.argv[2]
rng = np.random.default_rng(1983)
def load(p): return cv2.imread(glob.glob(f'{SRC}/{p}*.jpg')[0])
def grade(im, sat=1.0, warm=0.0, gamma=1.0, con=1.0):
    f = im.astype(np.float32) / 255
    f = np.clip(f, 0, 1) ** gamma
    f = np.clip((f - .5) * con + .5, 0, 1)
    f[..., 2] *= 1 + warm; f[..., 0] *= 1 - warm
    g = f.mean(2, keepdims=True); f = g + (f - g) * sat
    n = cv2.GaussianBlur(rng.normal(0, 1, f.shape[:2]).astype(np.float32), (0, 0), .7) * .035
    return (np.clip(f + n[..., None], 0, 1) * 255).astype(np.uint8)
def save(name, im, q=74): cv2.imwrite(f'{OUT}/{name}.webp', im, [cv2.IMWRITE_WEBP_QUALITY, q])
def cut(name, src, pts, **g):
    """pts = contorno trazado a mano, punto por punto, siguiendo el borde del plato y la comida que se sale."""
    im = load(src); H, W = im.shape[:2]
    p = np.array(pts, float); n = len(p); c = []
    for i in range(n):                                       # curva suave entre puntos (Catmull-Rom)
        a, b, d, e = p[i - 1], p[i], p[(i + 1) % n], p[(i + 2) % n]
        for t in np.linspace(0, 1, 8, endpoint=False):
            c.append(.5 * (2 * b + (d - a) * t + (2 * a - 5 * b + 4 * d - e) * t ** 2 + (3 * b - a - 3 * d + e) * t ** 3))
    c = np.array(c); c += (c.mean(0) - c) * .008
    c = cv2.approxPolyDP(c.astype(np.float32), 1.4, True)     # la tijera deja tramos rectos cortos
    al = np.zeros((H * 2, W * 2), np.uint8); cv2.fillPoly(al, [(c * 2).astype(np.int32)], 255, cv2.LINE_AA)
    al = cv2.resize(al, (W, H), interpolation=cv2.INTER_AREA)
    x, y, w, h = cv2.boundingRect(c); y0, x0 = max(0, y - 2), max(0, x - 2)
    save(name, np.dstack([grade(im, **g), al])[y0:y + h + 2, x0:x + w + 2], 76)
CHAUFA = [(500,78),(590,84),(680,108),(770,150),(850,215),(905,290),(936,370),(938,440),(918,520),(872,600),(800,665),(720,715),(630,742),(540,748),(450,735),(360,705),(270,655),(195,590),(140,510),(110,430),(106,360),(125,290),(165,225),(225,165),(300,118),(390,88)]
ALITAS = [(48,290),(60,265),(130,225),(200,165),(270,120),(340,108),(385,100),(388,78),(402,76),(408,98),(440,92),(460,78),(500,80),(540,92),(560,68),(530,45),(515,22),(528,16),(560,50),(620,72),(660,105),(700,125),(780,148),(850,180),(920,235),(975,300),(1005,370),(1012,440),(990,520),(940,590),(870,650),(780,705),(680,740),(580,755),(470,750),(360,722),(270,690),(190,640),(130,580),(90,510),(66,440),(62,390),(68,345),(52,335)]
cut('chaufa', '63d5340c', CHAUFA, sat=1.12, warm=.05, gamma=.84, con=1.06)
cut('alitas', '327af9da', ALITAS, sat=.92, warm=.03, con=1.04)
im = load('eda23e3a'); save('mesa', grade(im[92:, :], sat=1.05, warm=-.03, gamma=.88, con=1.06), 76)
im = load('6b359ddc'); save('pato-cortado', grade(im, sat=.95, gamma=.95, con=1.04)[30:, :], 72)
im = load('4435e803'); save('tamarindo', grade(im, sat=.86, warm=.02, gamma=.95), 72)
im = load('021a22be'); save('tallarin-rosa', grade(im, sat=1.0, gamma=.9), 72)
im = load('465434fa'); save('pato-mantel', grade(im, sat=.95, warm=-.02, gamma=.92), 74)
