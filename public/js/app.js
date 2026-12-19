(function () {
  var C = window.KAMMEN, MENU = window.KAMMEN_MENU;
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var money = function (n) { return C.moneda + " " + n.toFixed(2); };
  var esc = function (s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; };
  var wa = function (text) { return "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(text); };
  var cart = {};

  // Only real data is shown publicly: categories marked ejemplo stay hidden.
  var packs = (MENU.filter(function (c) { return c.id === "paquetes"; })[0] || { items: [] }).items;

  // Contact data
  var q = encodeURIComponent(C.nombre + " " + C.direccion);
  $("#wa-top").href = wa("Hola Kam Men, quisiera hacer un pedido.");
  $("#wa-carta").href = wa("Hola Kam Men, ¿qué platos a la carta tienen hoy?");
  $("#wa-zona").href = wa("Hola Kam Men, ¿llegan con delivery a mi zona? Mi dirección es: ");
  $("#maps").href = "https://www.google.com/maps/search/?api=1&query=" + q;
  $("#map").src = "https://www.google.com/maps?q=" + q + "&output=embed";
  $("#addr").textContent = C.direccion;
  $("#hours").innerHTML = C.horarios.map(function (h) { return "<tr><td>" + esc(h[0]) + "</td><td>" + esc(h[1]) + "</td></tr>"; }).join("");
  $("#hero-hours").textContent = C.horarios.map(function (h) { return h[0] + ", " + h[1].replace(" – ", " a "); }).join(". ") + ".";
  $("#tel").href = "tel:" + C.telefono.replace(/\s/g, "");
  $("#tel").textContent = C.telefono;
  $("#phones").innerHTML = "Fijos " + C.fijos.map(function (n) { return '<a href="tel:+511' + n.replace("-", "") + '">' + n + "</a>"; }).join(", ");
  $("#ig").href = C.instagram; $("#fb").href = C.facebook; $("#ta").href = C.tripadvisor;
  if (C.libroReclamaciones) $("#reclamos").innerHTML = '<a href="' + C.libroReclamaciones + '" target="_blank" rel="noopener">Libro de reclamaciones</a>';

  // Seasonal notice and recognitions
  if (C.aviso && new Date() <= new Date(C.aviso.hasta + "T23:59:59-05:00")) {
    $("#aviso-txt").textContent = C.aviso.texto;
    $("#aviso-btn").textContent = C.aviso.boton;
    $("#aviso-btn").href = wa(C.aviso.mensaje);
    $("#aviso").hidden = false;
  }
  $("#premios").innerHTML = (C.reconocimientos || []).map(function (r) {
    return '<li><a href="' + r.url + '" target="_blank" rel="noopener"><strong>' + esc(r.titulo) + "</strong><span>" + esc(r.texto) + "</span></a></li>";
  }).join("");

  // Packages on the lazy susan
  var name = function (p) { return p.nombre.replace(/"/g, ""); };
  var sizes = packs.map(function (p) { return p.personas; }).filter(function (n, i, s) { return s.indexOf(n) === i; }).sort();
  var current = null, step = 0, dishes = [];

  function showSize(n, pid) {
    n = Number(n);
    $$(".filter button").forEach(function (b) { b.setAttribute("aria-pressed", String(Number(b.dataset.filter) === n)); });
    var list = packs.filter(function (p) { return p.personas === n; });
    $("#chips").innerHTML = list.map(function (p) {
      return '<button class="chip" data-pack="' + p.id + '" aria-pressed="false">' + esc(name(p)) + "<span>" + money(p.precio) + "</span></button>";
    }).join("");
    showPack(pid || list[0].id);
  }
  function showPack(id) {
    current = find(id); if (!current) return;
    $$(".chip").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.pack === id)); });
    dishes = current.desc.split(" · ");
    var n = dishes.length;
    $("#disco").dataset.n = n;
    $("#disco").innerHTML = dishes.map(function (d, i) {
      return '<div class="plato" data-i="' + i + '" style="--a:' + (i * 360 / n) + '"><span>' + esc(d) + "</span></div>";
    }).join("");
    $("#eje").innerHTML = "<span>" + esc(name(current)) + "</span>";
    $("#det-people").textContent = "Para " + current.personas + " personas";
    $("#det-name").textContent = name(current);
    $("#det-dishes").innerHTML = dishes.map(function (d, i) { return '<li><button data-dish="' + i + '">' + esc(d) + "</button></li>"; }).join("");
    $("#det-price").textContent = money(current.precio);
    $("#det-pp").textContent = "Unos " + C.moneda + " " + Math.round(current.precio / current.personas) + " por persona";
    $("#det-add").dataset.id = current.id;
    step = 0; turn(true);
    render();
  }
  // Rotation R puts dish "step" at the front (bottom, facing the diner).
  function turn(instant, extra) {
    var n = dishes.length, R = 180 - step * 360 / n + (extra || 0);
    var disco = $("#disco");
    disco.classList.toggle("instant", !!instant);
    disco.style.setProperty("--R", R);
    var front = ((step % n) + n) % n;
    $$(".plato").forEach(function (el) { el.classList.toggle("front", Number(el.dataset.i) === front); });
    $$("#det-dishes button").forEach(function (b) {
      if (Number(b.dataset.dish) === front) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
    });
  }
  function goTo(i) {
    var n = dishes.length, now = ((step % n) + n) % n, d = i - now;
    if (d > n / 2) d -= n; if (d < -n / 2) d += n;
    step += d; turn();
  }

  // Horizontal swipe or drag on the table turns it; vertical scrolling stays with the page.
  (function () {
    var mesa = $("#mesa"), x0 = null, moved = 0;
    mesa.addEventListener("pointerdown", function (e) { x0 = e.clientX; moved = 0; });
    mesa.addEventListener("pointermove", function (e) {
      if (x0 === null) return;
      moved = e.clientX - x0;
      if (Math.abs(moved) > 6) turn(true, moved * 0.6);
    });
    function end(e) {
      if (x0 === null) return;
      var n = dishes.length, deg = moved * 0.6, k = Math.round(deg / (360 / n));
      x0 = null;
      if (Math.abs(moved) > 6) { step -= k; turn(); return; }
      var pl = e.target.closest && e.target.closest(".plato");
      if (pl) goTo(Number(pl.dataset.i));
    }
    mesa.addEventListener("pointerup", end);
    mesa.addEventListener("pointercancel", function () { x0 = null; turn(); });
  })();

  // Cart
  function find(id) { return packs.filter(function (p) { return p.id === id; })[0]; }
  function mode() { var r = $('input[name="mode"]:checked'); return r ? r.value : "Delivery"; }
  function render() {
    var ids = Object.keys(cart), total = 0, count = 0;
    $("#cart-items").innerHTML = ids.map(function (id) {
      var e = cart[id]; total += e.item.precio * e.qty; count += e.qty;
      return '<li><span class="nm">' + esc(e.item.nombre.replace(/"/g, "")) + "<br><small>Para " + e.item.personas + ", " + money(e.item.precio) + '</small></span><span class="qty"><button data-dec="' + id + '" aria-label="Quitar uno">−</button><span>' + e.qty + '</span><button data-inc="' + id + '" aria-label="Agregar uno">+</button></span></li>';
    }).join("");
    $("#cart-empty").hidden = ids.length > 0;
    $("#cart-total").textContent = money(total);
    $("#bar-count").textContent = count;
    $("#bar-total").textContent = money(total);
    $("#orderbar").hidden = count === 0;
    $$(".add").forEach(function (b) { var n = cart[b.dataset.id] ? cart[b.dataset.id].qty : 0; b.classList.toggle("in", n > 0); b.textContent = n ? "Agregado (" + n + "), agregar otro" : "Agregar al pedido"; });
    var send = $("#send");
    send.setAttribute("aria-disabled", ids.length ? "false" : "true");
    send.href = ids.length ? wa(message(total)) : "#";
  }
  function message(total) {
    var l = ["Hola Kam Men, quiero hacer este pedido (" + mode().toLowerCase() + "):"];
    Object.keys(cart).forEach(function (id) { var e = cart[id]; l.push("- " + e.qty + " x " + e.item.nombre.replace(/"/g, "") + " para " + e.item.personas + " (" + money(e.item.precio * e.qty) + ")"); });
    l.push("Total: " + money(total));
    var n = $("#c-name").value.trim(), note = $("#c-note").value.trim();
    if (n) l.push("Nombre: " + n);
    if (note) l.push((mode() === "Delivery" ? "Dirección / comentarios: " : "Comentarios: ") + note);
    return l.join("\n");
  }
  function change(id, d) {
    if (!cart[id]) { var it = find(id); if (!it) return; cart[id] = { item: it, qty: 0 }; }
    cart[id].qty += d; if (cart[id].qty <= 0) delete cart[id];
    render();
  }
  var lastFocus = null;
  function toggleCart(open) {
    $("#cart").classList.toggle("open", open);
    $("#cart").setAttribute("aria-hidden", String(!open));
    $("#scrim").hidden = !open;
    if (open) { lastFocus = document.activeElement; $("#close-cart").focus(); } else if (lastFocus) lastFocus.focus();
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest("button"); if (!t) return;
    if (t.dataset.people && t.classList.contains("seat")) { showSize(t.dataset.people); $("#paquetes").scrollIntoView(); }
    else if (t.dataset.filter) showSize(t.dataset.filter);
    else if (t.dataset.pack) showPack(t.dataset.pack);
    else if (t.dataset.dish) goTo(Number(t.dataset.dish));
    else if (t.id === "girar") { step++; turn(); }
    else if (t.classList.contains("add")) change(t.dataset.id, 1);
    else if (t.dataset.inc) change(t.dataset.inc, 1);
    else if (t.dataset.dec) change(t.dataset.dec, -1);
  });
  $("#open-cart").addEventListener("click", function () { toggleCart(true); });
  $("#close-cart").addEventListener("click", function () { toggleCart(false); });
  $("#scrim").addEventListener("click", function () { toggleCart(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") toggleCart(false); });
  ["#c-name", "#c-note"].forEach(function (s) { $(s).addEventListener("input", render); });
  $$('input[name="mode"]').forEach(function (r) { r.addEventListener("change", render); });

  showSize(sizes.indexOf(4) >= 0 ? 4 : sizes[0], "pc");
})();
