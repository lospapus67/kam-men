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

  // Packages
  var corners = '<svg class="c c1"><use href="#greca"/></svg><svg class="c c2"><use href="#greca"/></svg><svg class="c c3"><use href="#greca"/></svg><svg class="c c4"><use href="#greca"/></svg>';
  function card(p) {
    var per = Math.round(p.precio / p.personas);
    return '<article class="frame pack">' + corners +
      "<h4>" + esc(p.nombre.replace(/"/g, "")) + "</h4>" +
      "<ul>" + p.desc.split(" · ").map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul>" +
      '<div class="pack-buy"><p class="price">' + money(p.precio) + '<span class="pp">Unos ' + C.moneda + " " + per + " por persona</span></p>" +
      '<button class="add" data-id="' + p.id + '">Agregar</button></div></article>';
  }
  var sizes = packs.map(function (p) { return p.personas; }).filter(function (n, i, s) { return s.indexOf(n) === i; }).sort();
  $("#pack-grid").innerHTML = sizes.map(function (n) {
    var list = packs.filter(function (p) { return p.personas === n; });
    var min = Math.min.apply(null, list.map(function (p) { return p.precio; }));
    return '<section class="group" data-people="' + n + '" aria-labelledby="g' + n + '"><header class="group-title"><h3 id="g' + n + '">Para ' + n + ' personas</h3><p>' + list.length + (list.length === 1 ? " paquete" : " paquetes") + ", desde " + money(min) + '</p></header><div class="group-packs">' + list.map(card).join("") + "</div></section>";
  }).join("");

  function filter(n) {
    $$(".filter button").forEach(function (b) { b.setAttribute("aria-selected", String(b.dataset.filter === n)); });
    $$(".group").forEach(function (el) { el.hidden = n !== "all" && el.dataset.people !== n; });
  }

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
    $$(".add").forEach(function (b) { var n = cart[b.dataset.id] ? cart[b.dataset.id].qty : 0; b.classList.toggle("in", n > 0); b.textContent = n ? "Agregado (" + n + ")" : "Agregar"; });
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
    if (t.dataset.people && t.classList.contains("seat")) { filter(t.dataset.people); $("#paquetes").scrollIntoView(); }
    else if (t.dataset.filter) filter(t.dataset.filter);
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

  render();
})();
