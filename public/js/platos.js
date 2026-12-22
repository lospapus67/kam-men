// Ilustraciones de los platos vistos desde arriba. El dibujo se elige por el nombre del plato (ver kind);
// si mañana hay fotos reales, basta con cambiar lo que devuelve dish().
(function () {
  function rnd(seed) { let a = seed; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const f = n => n.toFixed(1);
  const el = (c, x, y, rx, ry, r = 0) => `<ellipse class="${c}" cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}"${r ? ` transform="rotate(${f(r)} ${f(x)} ${f(y)})"` : ''}/>`;
  const pa = (c, d, x = 0, y = 0, r = 0, s = 1) => `<path class="${c}" d="${d}"${x || y || r || s !== 1 ? ` transform="translate(${f(x)} ${f(y)}) rotate(${f(r)}) scale(${s})"` : ''}/>`;
  function blob(R, x, y, r, wob = .18, n = 9) {
    const pts = []; for (let i = 0; i < n; i++) { const a = i / n * 6.283, q = r * (1 - wob + R() * wob * 2); pts.push([x + Math.cos(a) * q, y + Math.sin(a) * q]); }
    let d = ''; for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % n], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2; d += (i ? '' : `M${f((pts[n - 1][0] + p[0]) / 2)} ${f((pts[n - 1][1] + p[1]) / 2)}`) + `Q${f(p[0])} ${f(p[1])} ${f(mx)} ${f(my)}`; }
    return d + 'Z';
  }
  const inDisc = (R, r) => { const a = R() * 6.283, q = r * Math.sqrt(R()); return [100 + Math.cos(a) * q, 100 + Math.sin(a) * q]; };
  const scallion = (R, n, r) => Array.from({ length: n }, () => { const [x, y] = inDisc(R, r); return el('ring', x, y, 2.6, 2.3); }).join('');

  const FOOD = {
    wantan(R) {
      const w = 'M-23 9C-19-1-12-5-7-6C-5-17 5-19 8-7C15-6 21 0 24 10C16 6 9 9 1 16C-7 9-14 6-23 9Z';
      let s = '';
      [[62, 82, -30], [97, 62, 12], [66, 122, 20], [104, 138, -8], [140, 122, -28], [104, 101, 176]].forEach(([x, y, r]) => {
        s += pa('gold o', w, x, y, r, 1.05) + pa('fold', 'M-7-6C-3 0 3 1 8-7M-14 4C-8 1-4 4 1 12M15 4C9 1 5 4 1 12', x, y, r, 1.05) + el('sauce', x, y - 3, 5.5, 4, r) + el('hl', x - 5, y - 5, 3, 1.4, r - 30);
      });
      return s + `<g>${el('white o', 143, 76, 20, 20)}${el('red o', 143, 76, 15, 15)}${el('hl', 138, 70, 5, 2.4, -35)}</g>`;
    },
    chaufa(R) {
      let s = pa('mound o', blob(R, 100, 100, 57, .05, 14));
      for (let i = 0; i < 210; i++) { const [x, y] = inDisc(R, 53); s += el(R() > .35 ? 'rice' : 'rice2', x, y, 4.6, 1.8, R() * 180); }
      for (let i = 0; i < 15; i++) { const [x, y] = inDisc(R, 46); s += pa('egg o2', blob(R, x, y, 5.4, .3, 6)); }
      for (let i = 0; i < 11; i++) { const [x, y] = inDisc(R, 45); s += pa('meat o2', blob(R, x, y, 5.8, .22, 6)); }
      for (let i = 0; i < 9; i++) { const [x, y] = inDisc(R, 46); s += pa('red o2', blob(R, x, y, 3, .25, 5)); }
      return s + scallion(R, 22, 50);
    },
    tallarin(R) {
      let s = pa('mound o', blob(R, 100, 100, 58, .06, 13)), a = '';
      for (let i = 0; i < 30; i++) {
        const [x, y] = inDisc(R, 40), t = R() * 360, l = 30 + R() * 26;
        a += `<g transform="rotate(${f(t)} ${f(x)} ${f(y)})"><path class="nood2" d="M${f(x - l / 2)} ${f(y)}q${f(l / 4)} ${f(-14 + R() * 8)} ${f(l / 2)} 0t${f(l / 2)} 0"/><path class="nood" d="M${f(x - l / 2)} ${f(y)}q${f(l / 4)} ${f(-14 + R() * 8)} ${f(l / 2)} 0t${f(l / 2)} 0"/></g>`;
      }
      s += a;
      for (let i = 0; i < 9; i++) { const [x, y] = inDisc(R, 42); s += pa('meat o2', 'M-10-3Q0-8 10-3Q8 5-1 5Q-9 4-10-3Z', x, y, R() * 360); }
      for (let i = 0; i < 9; i++) { const [x, y] = inDisc(R, 44); s += pa(i % 3 ? 'leaf o2' : 'red o2', 'M-12 0Q0-6 12 0Q0 4-12 0Z', x, y, R() * 360); }
      return s + scallion(R, 9, 44);
    },
    pato(R, name) {
      let s = '';
      for (let i = 0; i < 11; i++) { const a = i / 11 * 6.283; s += pa('leaf o2', blob(R, 100 + Math.cos(a) * 46, 100 + Math.sin(a) * 46, 15, .25, 8)); }
      const row = (n, y, sp, k) => { for (let i = 0; i < n; i++) { const t = (i - (n - 1) / 2), x = 100 + t * sp, yy = y + t * t * k; s += `<g transform="translate(${f(x)} ${f(yy)}) rotate(${f(t * 5)})">${pa('white o', 'M-9-20Q0-25 9-20L10 18Q0 24-10 18Z')}${pa('duck', 'M-9-20Q0-25 9-20L9.5 2Q0 7-9.5 2Z')}${el('hl', -3, -12, 1.8, 6, 6)}</g>`; } };
      row(7, 78, 14, .9); row(7, 122, 14, .9);
      if (/lim[oó]n/i.test(name)) [[60, 100], [140, 100]].forEach(([x, y]) => s += el('egg o', x, y, 11, 11) + el('white', x, y, 8, 8) + pa('fold', 'M-8 0H8M-4-7L4 7M4-7L-4 7', x, y));
      if (/taus|sichap/i.test(name)) for (let i = 0; i < 16; i++) { const [x, y] = inDisc(R, 42); s += el('dark', x, y, 2.6, 2); }
      return s + scallion(R, 9, 40);
    },
    chijau(R) {
      let s = pa('sauce', blob(R, 100, 102, 55, .07, 12));
      [[78, -34], [90, -12], [104, 10], [120, 30]].forEach(([y, dx], i) => { for (let k = 0; k < 3; k++) { const x = 66 + k * 34 + (i % 2) * 6; s += pa('fried o', 'M-19-7Q-22 0-18 7Q0 10 19 6Q22-1 18-7Q0-10-19-7Z', x, y - 4 + k * 3, -12 + R() * 14) + el('hl', x - 5, y - 8 + k * 3, 7, 1.6, -10); } });
      for (let i = 0; i < 46; i++) { const [x, y] = inDisc(R, 46); s += el('seed', x, y, 1.7, 1, R() * 180); }
      return s + scallion(R, 12, 44);
    },
    tamarindo(R) {
      let s = pa('redd', blob(R, 100, 100, 57, .07, 12));
      for (let i = 0; i < 17; i++) { const a = i * 2.4, q = 9 * Math.sqrt(i) + 4, x = 100 + Math.cos(a) * q * 1.12, y = 100 + Math.sin(a) * q * 1.12; if (i % 4 === 3) s += pa('egg o', 'M-9-8L9-6Q8 6 0 9Q-9 6-9-8Z', x, y, R() * 360); else if (i % 4 === 1) s += pa('green o', 'M-8-7Q0-10 8-6Q10 1 7 8Q-1 5-8 7Q-6 0-8-7Z', x, y, R() * 360); else s += pa('red o', blob(R, x, y, 12, .14, 8)) + el('hl', x - 4, y - 5, 4, 1.8, -30); }
      return s;
    },
    verduras(R) {
      let s = pa('sauce lite', blob(R, 100, 101, 55, .07, 12));
      [[70, 76], [128, 72], [142, 112], [78, 128], [112, 140], [58, 104]].forEach(([x, y]) => { s += pa('leaf o', 'M-5 0L-4 17Q0 20 4 17L5 0Z', x, y, R() * 80 - 40);[[0, -7], [-9, -1], [9, -1], [-4, 6], [6, 6]].forEach(([a, b]) => s += el('green o', x + a, y + b, 8, 7.6)); for (let i = 0; i < 6; i++) s += el('leafd', x - 9 + R() * 18, y - 9 + R() * 16, 1.5, 1.5); });
      [[100, 92], [104, 112], [90, 106], [118, 98], [100, 62]].forEach(([x, y]) => s += pa('white o', 'M-14-5Q0-11 14-4Q11 7-2 8Q-13 6-14-5Z', x, y, R() * 360));
      [[84, 90], [122, 124], [92, 122], [112, 80]].forEach(([x, y]) => s += el('orange o', x, y, 8, 8) + el('hl', x, y, 3.4, 3.4));
      return s;
    },
    enrollado(R) {
      let s = pa('sauce', blob(R, 100, 104, 54, .08, 12));
      [[100, 100], [64, 88], [86, 60], [122, 62], [140, 94], [128, 130], [90, 138], [60, 122]].forEach(([x, y]) => s += el('gold o', x, y, 18, 17) + el('white o2', x, y, 13, 12.4) + `<path class="spiral" d="M${x} ${y}q5-5 7 1t-7 8t-12-6t7-12t14 5"/>` + el('hl', x - 8, y - 11, 5, 1.6, -35));
      return s + scallion(R, 14, 50);
    },
    perlas(R) {
      let s = '';
      for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; s += pa('leaf o2', blob(R, 100 + Math.cos(a) * 45, 100 + Math.sin(a) * 45, 17, .28, 9)); }
      [[100, 100], [72, 86], [92, 66], [122, 70], [138, 96], [126, 124], [98, 134], [70, 116]].forEach(([x, y]) => { s += pa('gold o', blob(R, x, y, 17.5, .07, 13)); for (let i = 0; i < 9; i++) { const a = R() * 6.28, q = R() * 13; s += el('fleck', x + Math.cos(a) * q, y + Math.sin(a) * q, 2, 1.2, R() * 180); } s += el('hl', x - 6, y - 7, 4.4, 2.2, -35); });
      return s;
    },
    chicharron(R) {
      let s = '';
      for (let i = 0; i < 14; i++) { const a = i * 2.4, q = 11.5 * Math.sqrt(i) + 2, x = 98 + Math.cos(a) * q, y = 102 + Math.sin(a) * q; s += pa(i % 3 ? 'gold o' : 'fried o', blob(R, x, y, 15, .26, 8)); for (let k = 0; k < 3; k++) s += el('fleck', x - 7 + R() * 14, y - 7 + R() * 14, 2.2, 1.2, R() * 180); s += el('hl', x - 4, y - 6, 4, 1.7, -30); }
      return s + `<g>${el('leaf o', 142, 70, 14, 14)}${el('white', 142, 70, 10.5, 10.5)}${pa('ringl', 'M-10 0H10M-5-9L5 9M5-9L-5 9', 142, 70)}</g>`;
    },
    saltado(R) {
      let s = pa('sauce', blob(R, 100, 101, 56, .07, 12));
      for (let i = 0; i < 22; i++) { const a = i * 2.4, q = 10.4 * Math.sqrt(i) + 2, x = 100 + Math.cos(a) * q, y = 100 + Math.sin(a) * q, r = R() * 360; s += i % 5 === 2 ? pa('green o', 'M-13-4Q0-9 13-3Q12 4 0 3Q-12 5-13-4Z', x, y, r) : i % 5 === 4 ? pa('white o2', 'M-12 3Q0-10 12 3Q0-3-12 3Z', x, y, r) : i % 7 === 1 ? pa('red o', 'M-11-4Q0-8 11-3Q10 4 0 3Q-10 5-11-4Z', x, y, r) : pa('meat o', 'M-13-5Q0-11 13-4Q12 6 0 7Q-12 6-13-5Z', x, y, r) + el('hl', x - 2, y - 3, 5, 1.4, r); }
      return s + scallion(R, 8, 44);
    }
  };
  function kind(n) {
    if (/wantan/i.test(n)) return 'wantan'; if (/chaufa/i.test(n)) return 'chaufa'; if (/tallar/i.test(n)) return 'tallarin';
    if (/perlas/i.test(n)) return 'perlas'; if (/enrollado/i.test(n)) return 'enrollado'; if (/pato/i.test(n)) return 'pato';
    if (/chicharr/i.test(n)) return 'chicharron'; if (/tamarindo|piña/i.test(n)) return 'tamarindo'; if (/verdura|br[oó]coli/i.test(n)) return 'verduras';
    if (/chi jau|su chu|sillao|wad/i.test(n)) return 'chijau'; return 'saltado';
  }
  const GRECA = 'M0 9V0H11V9H4V4H7.4';
  function plate(k) {
    const around = (n, fn) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${f(i * 360 / n)} 100 100)">${fn(i)}</g>`).join('');
    const base = `<circle class="pl-base" cx="100" cy="100" r="97"/>`;
    if (k === 1) return base + `<circle class="pl-band" cx="100" cy="100" r="85.5"/>` + around(18, i => `<circle class="${i % 2 ? 'pl-dot' : 'pl-dot2'}" cx="100" cy="14.5" r="${i % 2 ? 4.6 : 3}"/>${i % 2 ? '<circle class="pl-pip" cx="100" cy="14.5" r="1.5"/>' : ''}`) + `<circle class="pl-line" cx="100" cy="100" r="94"/><circle class="pl-line" cx="100" cy="100" r="76.5"/><circle class="pl-well" cx="100" cy="100" r="72"/>`;
    if (k === 2) return base + `<circle class="pl-thick" cx="100" cy="100" r="93"/><circle class="pl-line" cx="100" cy="100" r="86"/>` + around(26, () => `<path class="pl-greca" transform="translate(94.5 15.6) scale(.95)" d="${GRECA}"/>`) + `<circle class="pl-line" cx="100" cy="100" r="72.5"/>`;
    return base + `<circle class="pl-line" cx="100" cy="100" r="93.5"/><circle class="pl-line" cx="100" cy="100" r="90.5"/>` + around(22, () => `<path class="pl-motif" d="M100 26Q93 18 100 12.5Q107 18 100 26Z"/><circle class="pl-pip2" cx="111.6" cy="20" r="1.5"/>`) + `<circle class="pl-line" cx="100" cy="100" r="72.5"/><circle class="pl-well" cx="100" cy="100" r="71"/>`;
  }
  const cache = {};
  function dish(name, pl) {
    const h = [...name].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7), k = kind(name), p = pl ?? ({ chaufa: 0, tallarin: 2, wantan: 1, pato: 0, perlas: 2, tamarindo: 0, enrollado: 1, verduras: 2 }[k] ?? 1);
    return cache[name + p] || (cache[name + p] = `<svg class="dish" viewBox="0 0 200 200" aria-hidden="true">${plate(p)}<g class="food">${FOOD[k](rnd(h), name)}</g></svg>`);
  }
  const teapot = `<svg class="dish teapot" viewBox="0 0 200 160" aria-hidden="true"><path class="tp-h" d="M150 60C196 40 200 120 150 104"/><path class="pl-base o" d="M42 66L8 44Q2 52 8 60L38 96Z"/><circle class="pl-base o" cx="96" cy="82" r="62"/><circle class="pl-line" cx="96" cy="82" r="54"/><circle class="pl-line" cx="96" cy="82" r="30"/>${Array.from({ length: 10 }, (_, i) => `<path class="pl-motif" transform="rotate(${i * 36} 96 82)" d="M96 50Q88 41 96 32Q104 41 96 50Z"/>`).join('')}<circle class="red o" cx="96" cy="82" r="9"/></svg>`;
  const cup = `<svg class="dish cup" viewBox="0 0 60 60" aria-hidden="true"><circle class="pl-base o" cx="30" cy="30" r="28"/><circle class="pl-line" cx="30" cy="30" r="24"/><circle class="tea" cx="30" cy="30" r="20"/><ellipse class="hl" cx="23" cy="22" rx="6" ry="2.6" transform="rotate(-35 23 22)"/></svg>`;
  const bike = `<svg class="bike" viewBox="0 0 220 140" aria-hidden="true"><g class="bk"><circle cx="52" cy="98" r="33"/><circle cx="168" cy="98" r="33"/><path d="M52 98L88 52H146L108 98H52M88 52L108 98M84 40H102M88 52L92 40M168 98L144 34M144 34Q160 26 166 38"/><circle cx="108" cy="98" r="9"/><path d="M52 98L60 46M36 46H80"/><rect class="bk-box" x="26" y="6" width="50" height="40" rx="3"/><path class="bk-gr" d="M36 36V16H62V34H46V25H53"/></g><g class="bk-sp"><path d="M52 65V131M19 98H85M29 75L75 121M75 75L29 121M168 65V131M135 98H201M145 75L191 121M191 75L145 121"/></g></svg>`;
  window.KAMMEN_PLATOS = { dish, teapot, cup, bike };
})();
