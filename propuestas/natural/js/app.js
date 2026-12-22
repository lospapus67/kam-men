(function () {
  const C = window.KAMMEN;
  const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const num = (n) => Number.isInteger(n) ? String(n) : n.toFixed(2);
  const money = (n) => C.moneda + " " + num(n);
  const wa = (text) => "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(text);

  const packs = window.KAMMEN_MENU.find((c) => c.id === "paquetes").items;
  const find = (id) => packs.find((p) => p.id === id);
  const name = (p) => p.nombre.replace(/"/g, "");

  // Contact data
  const q = encodeURIComponent(C.nombre + " " + C.direccion);
  $("#wa-top").href = wa("Hola Kam Men, quisiera hacer un pedido.");
  $("#wa-carta").href = wa("Hola Kam Men, ¿qué platos a la carta tienen hoy?");
  $("#wa-zona").href = wa("Hola Kam Men, ¿llegan con delivery a mi zona? Mi dirección es: ");
  $("#maps").href = "https://www.google.com/maps/search/?api=1&query=" + q;
  $("#map").src = "https://www.google.com/maps?q=" + q + "&output=embed";
  $("#addr").textContent = C.direccion;
  $("#hours").innerHTML = C.horarios.map((h) => `<li><span>${esc(h[0])}</span><i></i><b>${esc(h[1])}</b></li>`).join("");
  $("#tel").href = "tel:" + C.telefono.replace(/\s/g, "");
  $("#tel").textContent = C.telefono;
  $("#phones").innerHTML = "Fijos " + C.fijos.map((n) => `<a href="tel:+511${n.replace("-", "")}">${n}</a>`).join(", ");
  $("#ig").href = C.instagram; $("#fb").href = C.facebook; $("#ta").href = C.tripadvisor;
  if (C.libroReclamaciones) $("#reclamos").innerHTML = `<a href="${esc(C.libroReclamaciones)}" target="_blank" rel="noopener">Libro de reclamaciones</a>`;
  if (C.aviso && new Date() <= new Date(C.aviso.hasta + "T23:59:59-05:00")) {
    $("#aviso-txt").textContent = C.aviso.texto;
    $("#aviso-btn").textContent = C.aviso.boton;
    $("#aviso-btn").href = wa(C.aviso.mensaje);
    $("#aviso").hidden = false;
  }
  $("#premios").innerHTML = (C.reconocimientos || []).map((r) => `<li><b>${esc(r.titulo)}.</b> <a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.texto)}</a></li>`).join("");
  $("#creditos").innerHTML = window.KAMMEN_CREDITOS.map((c) => `<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.autor)}</a>`).join(", ");

  // Printed menu: every package in view, with photos dropped between them. "antes" = position in the group's list.
  const FOTOS = {
    3: [],
    4: [{ antes: 1, clase: "f-tamarindo", src: "tamarindo", w: 1024, h: 1024, alt: "Chancho con tamarindo en un plato de loza pintada" }],
    5: [{ antes: 1, clase: "f-pato", src: "pato-cortado", w: 765, h: 994, alt: "Pato asado cortado en tajadas, con una taza de té", nota: "pato pekinés:<br>menús 4, 5 y 6" }]
  };
  const foto = (f) => `<figure class="foto ${f.clase}"><img src="img/${f.src}.webp" width="${f.w}" height="${f.h}" alt="${f.alt}" loading="lazy">${f.nota ? `<figcaption class="mano">${f.nota}</figcaption>` : ""}</figure>`;
  $("#grupos").innerHTML = [3, 4, 5].map((n) => {
    const parts = packs.filter((p) => p.personas === n).map((p) => `<article class="pack"><h4>${esc(name(p))}<i></i>${money(p.precio)}</h4>
      <ul>${p.desc.split(" · ").map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
      <div class="pack-pie"><small>unos ${money(Math.round(p.precio / n))} por persona</small><div data-add="${p.id}"></div></div></article>`);
    FOTOS[n].slice().reverse().forEach((f) => parts.splice(f.antes, 0, foto(f)));
    return `<section class="grupo" id="para-${n}"><h3><img src="img/rotulo-para${n}.svg" alt="Para ${n} personas"></h3><div class="packs">${parts.join("")}</div></section>`;
  }).join("");

  // Ballpoint strokes: every circle and tick is drawn with a different hand
  const rnd = (a, b) => a + Math.random() * (b - a);
  function circle() {
    const start = rnd(-2.6, -1.9), turns = 6.28 * rnd(1.08, 1.2), n = 14, tilt = rnd(-.25, .1), drift = rnd(3, 7), pts = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, a = start + t * turns, rx = 43 + rnd(-1.6, 1.6) + (t - .5) * drift, ry = 37 + rnd(-1.6, 1.6) + (t - .5) * drift, x = Math.cos(a) * rx, y = Math.sin(a) * ry;
      pts.push([50 + x * Math.cos(tilt) - y * Math.sin(tilt), 50 + x * Math.sin(tilt) + y * Math.cos(tilt)]);
    }
    let d = `M${pts[0].map((v) => v.toFixed(1))}`;
    for (let i = 0; i < n; i++) {
      const p = [pts[i - 1] || pts[i], pts[i], pts[i + 1], pts[i + 2] || pts[i + 1]], c = (a, b, s) => [a[0] + s * (b[0]) / 6, a[1] + s * (b[1]) / 6], v = (a, b) => [b[0] - a[0], b[1] - a[1]];
      d += `C${[...c(p[1], v(p[0], p[2]), 1), ...c(p[2], v(p[1], p[3]), -1), ...p[2]].map((k) => k.toFixed(1)).join(" ")}`;
    }
    return `<svg class="trazo" viewBox="0 0 100 100" aria-hidden="true"><path pathLength="1" d="${d}"/></svg>`;
  }
  const tick = () => `<svg viewBox="0 0 28 30" aria-hidden="true"><path pathLength="1" d="M${rnd(2, 5).toFixed(1)} ${rnd(15, 18).toFixed(1)}q3 3 ${rnd(5, 6.5).toFixed(1)} ${rnd(7, 9).toFixed(1)}Q${rnd(12, 16).toFixed(1)} 12 ${rnd(23, 27).toFixed(1)} ${rnd(2, 5).toFixed(1)}"/></svg>`;
  $$(".mode i").forEach((i) => { i.innerHTML = tick(); });

  function people(n) {
    $$(".cuantos button").forEach((b) => {
      const on = Number(b.dataset.people) === n, old = b.querySelector("svg"); if (old) old.remove();
      b.setAttribute("aria-pressed", "false");
      if (on) { b.insertAdjacentHTML("beforeend", circle()); b.getBoundingClientRect(); b.setAttribute("aria-pressed", "true"); }
    });
    $("#c-personas").textContent = n;
    setTimeout(() => $("#para-" + n).scrollIntoView(), matchMedia("(prefers-reduced-motion:reduce)").matches ? 0 : 420);
  }

  // Order slip
  const cart = {}, tilt = {};
  const stepper = (id) => `<span class="step"><button data-dec="${id}" aria-label="Quitar un ${esc(name(find(id)))}">−</button><b class="mano">${cart[id]}</b><button data-inc="${id}" aria-label="Agregar un ${esc(name(find(id)))}">+</button></span>`;
  const mode = () => $('input[name="mode"]:checked').value;
  function render(fresh) {
    const ids = Object.keys(cart), total = ids.reduce((s, id) => s + find(id).precio * cart[id], 0), count = ids.reduce((s, id) => s + cart[id], 0);
    $$("[data-add]").forEach((d) => { const id = d.dataset.add; d.innerHTML = cart[id] ? stepper(id) : `<button class="btn" data-inc="${id}" aria-label="Agregar ${esc(name(find(id)))}">Agregar</button>`; });
    $("#cart-items").innerHTML = ids.map((id) => {
      tilt[id] = tilt[id] || rnd(-2.2, 1).toFixed(1); const n = id === fresh ? " nuevo" : "";
      return `<li style="--r:${tilt[id]}deg">${stepper(id)}<span class="mano${n}">${esc(name(find(id)))}</span><span class="mano${n}">${num(find(id).precio * cart[id])}</span></li>`;
    }).join("");
    $("#cart-empty").hidden = count > 0;
    $("#cart-total").textContent = count ? num(total) : "";
    $("#bar-count").textContent = count + (count === 1 ? " paquete" : " paquetes"); $("#bar-total").textContent = money(total);
    if (count) $("#send").href = wa(message(total)); else $("#send").removeAttribute("href");
    bar();
  }
  function message(total) {
    const l = [`Hola Kam Men, quiero hacer este pedido (${mode()}):`];
    Object.keys(cart).forEach((id) => { const p = find(id); l.push(`- ${cart[id]} x ${name(p)} para ${p.personas} (${money(p.precio * cart[id])})`); });
    l.push("Total: " + money(total));
    const n = $("#c-name").value.trim(), note = $("#c-note").value.trim();
    if (n) l.push("Nombre: " + n);
    if (note) l.push((mode() === "delivery" ? "Dirección / comentarios: " : "Comentarios: ") + note);
    return l.join("\n");
  }
  function change(id, d, box) {
    const isNew = !cart[id];
    cart[id] = (cart[id] || 0) + d; if (cart[id] < 1) delete cart[id];
    render(isNew ? id : null);
    // The buttons were redrawn: give keyboard focus back to the matching one.
    const root = box.isConnected ? box : document;
    (root.querySelector(`[data-${d > 0 ? "inc" : "dec"}="${id}"]`) || root.querySelector(`[data-inc="${id}"]`) || $("#comanda")).focus({ preventScroll: true });
  }

  // The bottom bar steps aside while the order slip is on screen
  let seen = false;
  function bar() { $("#barra").hidden = seen || !Object.keys(cart).length; }
  new IntersectionObserver((e) => { seen = e[0].isIntersecting; bar(); }, { rootMargin: "0px 0px -20% 0px" }).observe($("#comanda"));

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button"); if (!t) return;
    const d = t.dataset, box = t.closest("#cart-items, [data-add]");
    if (d.people) people(Number(d.people));
    else if (d.inc) change(d.inc, 1, box);
    else if (d.dec) change(d.dec, -1, box);
  });
  $("#comanda").addEventListener("input", () => render());
  render();
})();
