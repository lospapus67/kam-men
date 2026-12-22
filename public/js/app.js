(function () {
  const C = window.KAMMEN, P = window.KAMMEN_PLATOS;
  const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const money = (n) => C.moneda + " " + (Number.isInteger(n) ? n : n.toFixed(2));
  const wa = (text) => "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(text);

  // Only real data is shown publicly: categories marked ejemplo stay hidden.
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
  $("#hours").innerHTML = C.horarios.map((h) => `<li><span>${esc(h[0])}</span><b>${esc(h[1])}</b></li>`).join("");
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
  $("#premios").innerHTML = (C.reconocimientos || []).map((r) => `<li><a href="${esc(r.url)}" target="_blank" rel="noopener"><b>${esc(r.titulo)}</b><span>${esc(r.texto)}</span></a></li>`).join("");

  // Illustrations around the page
  $("#hero-platos").innerHTML = ["Pato Pekinés Salsa Tausí", "4 Chaufas con Pollo", "Tallarín Kam Men", "Chancho con Tamarindo", "1 doc Wantan Frito"]
    .map((d, i) => `<div class="hp hp${i + 1}" style="--i:${i}">${P.dish(d)}</div>`).join("");
  $("#bici").innerHTML = P.bike; $("#tetera").innerHTML = P.teapot; $("#taza").innerHTML = P.cup;

  // The table: one place setting per person, dishes on a turning tray
  const RING = { 4: [20.5, 27], 5: [22.5, 25.4], 6: [24.6, 23.6] }; // [distance to centre, plate width] in % of the table
  let current = null, step = 0;
  const dishes = () => current.desc.split(" · ");

  function showSize(n, pid) {
    $$("[data-people]").forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.people) === n)));
    const list = packs.filter((p) => p.personas === n);
    $("#tabs").innerHTML = list.map((p) => `<button data-pack="${p.id}">${esc(name(p))}</button>`).join("");
    showPack(pid || list[0].id);
  }
  function showPack(id) {
    current = find(id);
    const list = dishes(), n = list.length, ring = RING[n] || RING[6], people = current.personas;
    $$("#tabs button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.pack === id)));
    $("#sitios").innerHTML = Array.from({ length: people }, (_, i) => `<div class="sitio" style="--a:${i * 360 / people + 180}deg"><i></i><u></u>${P.cup}</div>`).join("");
    $("#giratoria").innerHTML = list.map((d, i) => {
      const a = (90 + i * 360 / n) * Math.PI / 180;
      return `<div class="plato" data-dish="${i}" style="--i:${i};width:${ring[1]}%;left:${(50 + Math.cos(a) * ring[0]).toFixed(2)}%;top:${(50 + Math.sin(a) * ring[0]).toFixed(2)}%"><div>${P.dish(d)}</div></div>`;
    }).join("");
    $("#det-name").textContent = name(current);
    $("#det-dishes").innerHTML = list.map((d, i) => `<li><button data-dish="${i}">${esc(d)}</button></li>`).join("");
    $("#det-price").textContent = money(current.precio);
    $("#det-pp").textContent = `Para ${people}, unos ${money(Math.round(current.precio / people))} por persona`;
    step = 0; turn(0, true); render();
  }
  // Dish number "step" sits at the front of the table, next to the diner.
  function turn(extra, instant) {
    const n = dishes().length, front = ((step % n) + n) % n, tray = $("#giratoria");
    tray.classList.toggle("instant", !!instant);
    tray.style.transform = `rotate(${-step * 360 / n + (extra || 0)}deg)`;
    $$("#det-dishes button").forEach((b, i) => i === front ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"));
  }
  function goTo(i) {
    const n = dishes().length, now = ((step % n) + n) % n;
    let d = i - now; if (d > n / 2) d -= n; if (d < -n / 2) d += n;
    step += d; turn();
  }
  // A sideways swipe turns the table; vertical scrolling stays with the page.
  (function () {
    const mesa = $("#mesa"); let x0 = null, moved = 0;
    mesa.addEventListener("pointerdown", (e) => { x0 = e.clientX; moved = 0; });
    window.addEventListener("pointermove", (e) => { if (x0 === null) return; moved = e.clientX - x0; if (Math.abs(moved) > 6) turn(-moved * 0.6, true); });
    window.addEventListener("pointerup", (e) => {
      if (x0 === null) return; x0 = null;
      if (Math.abs(moved) > 6) { step += Math.round(moved * 0.6 / (360 / dishes().length)); requestAnimationFrame(() => turn()); return; }
      const pl = e.target.closest(".plato"); if (pl) goTo(Number(pl.dataset.dish));
    });
    window.addEventListener("pointercancel", () => { if (x0 !== null) { x0 = null; turn(); } });
  })();

  // Order
  const cart = {};
  const stepper = (id) => `<span class="step"><button data-dec="${id}" aria-label="Quitar un ${esc(name(find(id)))}">−</button><b>${cart[id]}</b><button data-inc="${id}" aria-label="Agregar un ${esc(name(find(id)))}">+</button></span>`;
  const mode = () => $('input[name="mode"]:checked').value;
  function render() {
    const ids = Object.keys(cart), total = ids.reduce((s, id) => s + find(id).precio * cart[id], 0), count = ids.reduce((s, id) => s + cart[id], 0);
    $("#det-add").innerHTML = cart[current.id] ? stepper(current.id) : `<button class="btn btn-laca" data-inc="${current.id}">Agregar</button>`;
    $("#cart-items").innerHTML = ids.map((id) => `<li><span><b>${esc(name(find(id)))}</b> para ${find(id).personas}<br><small>${money(find(id).precio)}</small></span>${stepper(id)}</li>`).join("");
    $("#cart-empty").hidden = count > 0; $("#orderbar").hidden = !count;
    $("#bar-count").textContent = count; $("#bar-total").textContent = $("#cart-total").textContent = money(total);
    if (count) $("#send").href = wa(message(total)); else $("#send").removeAttribute("href");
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
    cart[id] = (cart[id] || 0) + d; if (cart[id] < 1) delete cart[id];
    render();
    // The buttons were redrawn: give keyboard focus back to the matching one.
    (box.querySelector(`[data-${d > 0 ? "inc" : "dec"}="${id}"]`) || box.querySelector(`[data-inc="${id}"]`) || $("#close-cart")).focus({ preventScroll: true });
  }

  document.addEventListener("click", (e) => {
    if (e.target === $("#cart")) return $("#cart").close();
    const t = e.target.closest("button"); if (!t) return;
    const d = t.dataset, box = t.closest("#cart, #det-add");
    if (d.people) { showSize(Number(d.people)); if (t.classList.contains("seat")) $("#paquetes").scrollIntoView(); }
    else if (d.pack) showPack(d.pack);
    else if (d.dish) goTo(Number(d.dish));
    else if (d.inc) change(d.inc, 1, box);
    else if (d.dec) change(d.dec, -1, box);
    else if (t.id === "open-cart") $("#cart").showModal();
    else if (t.id === "close-cart") $("#cart").close();
  });
  $("#cart").addEventListener("input", render);

  showSize(4, "pc");
})();
