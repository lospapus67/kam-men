"""Rotula titulos letra por letra a partir de Londrina Solid (licencia libre OFL): cada letra sale con su propio giro,
tamano y pulso, asi ninguna "a" es igual a otra. Uso: python3 rotulo.py <Londrina_Solid.ttf> <carpeta de salida>"""
import sys, math, random
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
F, OUT = TTFont(sys.argv[1]), sys.argv[2]
GS, CM, HM, EM = F.getGlyphSet(), F.getBestCmap(), F['hmtx'], F['head'].unitsPerEm
def letra(ch, x0, y0, R):
    g = CM[ord(ch)]; adv = HM[g][0]; pen = DecomposingRecordingPen(GS); GS[g].draw(pen)
    a = math.radians(R.uniform(-1.3, 1.3)); s = R.uniform(.98, 1.022); dy = R.uniform(-.008, .008) * EM; ph = [R.uniform(0, 6.3) for _ in range(4)]; A = .0026 * EM
    def t(p):
        x, y = p; x += A * math.sin(y / (.17 * EM) + ph[0]) + A * .6 * math.sin(x / (.09 * EM) + ph[1]); y += A * math.sin(x / (.15 * EM) + ph[2]) + A * .6 * math.sin(y / (.1 * EM) + ph[3])
        x -= adv / 2; x, y = x * s * math.cos(a) - y * s * math.sin(a), x * s * math.sin(a) + y * s * math.cos(a)
        return x0 + adv / 2 + x, y0 - (y + dy)
    d = ''
    q = lambda p: f'{p[0]:.0f} {p[1]:.0f}'
    for op, args in pen.value:
        if op == 'moveTo': d += 'M' + q(t(args[0]))
        elif op == 'lineTo': d += 'L' + q(t(args[0]))
        elif op == 'curveTo': d += 'C' + ' '.join(q(t(p)) for p in args)
        elif op == 'qCurveTo':
            pts = list(args)
            if pts[-1] is None: continue
            for i in range(len(pts) - 1):
                e = pts[i + 1] if i == len(pts) - 2 else ((pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2)
                d += 'Q' + q(t(pts[i])) + ' ' + q(t(e))
        elif op == 'closePath': d += 'Z'
    return d, adv
def rotulo(nombre, lineas, color, seed, lh=.98, giro=0, sangria=()):
    R = random.Random(seed); d = ''; W = 0
    for i, l in enumerate(lineas):
        x = (sangria[i] if i < len(sangria) else 0) * EM
        for ch in l:
            if ch == ' ': x += .22 * EM; continue
            p, adv = letra(ch, x, (i * lh + .8) * EM, R); d += p; x += adv * R.uniform(.995, 1.01) + (.03 * EM if ch.isdigit() else 0)
        W = max(W, x)
    H = ((len(lineas) - 1) * lh + 1.06) * EM; k = abs(math.tan(math.radians(giro))) * W
    open(f'{OUT}/rotulo-{nombre}.svg', 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{-.03*EM:.0f} {-k:.0f} {W+.12*EM:.0f} {H+k:.0f}"><path fill="{color}" transform="rotate({giro})" d="{d}"/></svg>')
ROJO, BLANCO, TINTA = '#b01420', '#fff', '#1b1614'
rotulo('portada', ['No te', 'quedes con', 'las ganas'], BLANCO, 4, giro=-3, sangria=(0, .04, .52))
rotulo('paquetes', ['Paquetes familiares'], ROJO, 7)
rotulo('para3', ['Para 3'], ROJO, 3); rotulo('para4', ['Para 4'], ROJO, 4); rotulo('para5', ['Para 5'], ROJO, 5)
rotulo('desde', ['Desde', '1983'], BLANCO, 83, giro=-2, sangria=(0, .1))
rotulo('delivery', ['En bicicleta,', 'y no a todos lados'], TINTA, 12, giro=-1.5)
rotulo('ubicanos', ['Ubícanos'], ROJO, 6)
