(function () {
  var C = window.KAMMEN, MENU = window.KAMMEN_MENU;
  var $ = function (s) { return document.querySelector(s); };
  var money = function (n) { return C.moneda + " " + n.toFixed(2); };
  var cart = {}; // id -> {item, qty}
  var activeCat = "todas", query = "";

  function esc(s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; }
  function waLink(text) { return "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(text); }

  // Datos de contacto
  var mapsQ = encodeURIComponent(C.nombre + " " + C.direccion);
  $("#wa-hero").href = waLink("Hola Kam Men, quisiera hacer un pedido.");
  $("#maps-hero").href = "https://www.google.com/maps/search/?api=1&query=" + mapsQ;
  $("#map").src = "https://www.google.com/maps?q=" + mapsQ + "&output=embed";
  $("#addr").textContent = C.direccion;
  $("#hours").innerHTML = C.horarios.map(function (h) { return "<tr><td>" + esc(h[0]) + "</td><td>" + esc(h[1]) + "</td></tr>"; }).join("");
  $("#tel").href = "tel:" + C.telefono.replace(/\s/g, "");
  $("#tel").textContent = C.telefono;
  $("#ig").href = C.instagram;
  $("#fb").href = C.facebook;
  $("#phones").innerHTML = "Teléfonos: " + C.fijos.map(function (n) { return '<a href="tel:+511' + n.replace("-", "") + '">' + n + "</a>"; }).join(" · ");
  document.querySelectorAll(".wa-delivery").forEach(function (el) { el.href = waLink("Hola Kam Men, quisiera consultar la zona de reparto. Mi dirección es: "); });
  $("#ta").href = C.tripadvisor;
  if (C.libroReclamaciones) $("#reclamos").innerHTML = '· <a href="' + C.libroReclamaciones + '" target="_blank" rel="noopener">Libro de reclamaciones</a>';
  $("#year").textContent = new Date().getFullYear();

  // Carta
  function renderTabs() {
    var tabs = [{ id: "todas", nombre: "Todas" }].concat(MENU);
    $("#tabs").innerHTML = tabs.map(function (t) {
      return '<button class="tab" role="tab" data-cat="' + t.id + '" aria-selected="' + (t.id === activeCat) + '">' + esc(t.nombre) + "</button>";
    }).join("");
  }
  function renderMenu() {
    var q = query.trim().toLowerCase(), html = "";
    MENU.forEach(function (cat) {
      if (activeCat !== "todas" && cat.id !== activeCat) return;
      var items = cat.items.filter(function (i) { return !q || (i.nombre + " " + i.desc).toLowerCase().indexOf(q) > -1; });
      if (!items.length) return;
      html += '<div class="cat"><h3>' + esc(cat.nombre) + (cat.ejemplo ? ' <small class="tag">ejemplo</small>' : "") + "</h3>" + items.map(function (i) {
        return '<div class="dish"><div><h4>' + esc(i.nombre) + (i.personas ? " · para " + i.personas + " personas" : "") + "</h4><p>" + esc(i.desc) + '</p></div><div><span class="price">' + money(i.precio) +
          '</span><button class="add" data-id="' + i.id + '" aria-label="Agregar ' + esc(i.nombre) + '">+</button></div></div>';
      }).join("") + "</div>";
    });
    $("#menu").innerHTML = html || "<p>No encontramos platos con esa búsqueda.</p>";
  }
  function findItem(id) {
    for (var c = 0; c < MENU.length; c++) for (var i = 0; i < MENU[c].items.length; i++) if (MENU[c].items[i].id === id) return MENU[c].items[i];
  }

  // Pedido
  function renderCart() {
    var ids = Object.keys(cart), total = 0, count = 0;
    $("#cart-items").innerHTML = ids.map(function (id) {
      var e = cart[id]; total += e.item.precio * e.qty; count += e.qty;
      return '<li><span class="nm">' + esc(e.item.nombre) + "<br><small>" + money(e.item.precio) + '</small></span><span class="qty"><button data-dec="' + id + '" aria-label="Quitar uno">−</button><span>' + e.qty + '</span><button data-inc="' + id + '" aria-label="Agregar uno">+</button></span></li>';
    }).join("");
    $("#cart-empty").hidden = ids.length > 0;
    $("#cart-total").textContent = money(total);
    $("#cart-count").textContent = count;
    var send = $("#send");
    send.setAttribute("aria-disabled", ids.length ? "false" : "true");
    send.href = ids.length ? waLink(buildMessage(total)) : "#";
  }
  function buildMessage(total) {
    var lines = ["Hola Kam Men, quisiera hacer este pedido:"];
    Object.keys(cart).forEach(function (id) {
      var e = cart[id]; lines.push("• " + e.qty + " x " + e.item.nombre + " (" + money(e.item.precio * e.qty) + ")");
    });
    lines.push("Total: " + money(total));
    var n = $("#c-name").value.trim(), note = $("#c-note").value.trim();
    if (n) lines.push("Nombre: " + n);
    if (note) lines.push("Comentarios: " + note);
    return lines.join("\n");
  }
  function change(id, d) {
    if (!cart[id]) { var it = findItem(id); if (!it) return; cart[id] = { item: it, qty: 0 }; }
    cart[id].qty += d;
    if (cart[id].qty <= 0) delete cart[id];
    renderCart();
  }
  function toggleCart(open) {
    $("#cart").classList.toggle("open", open);
    $("#cart").setAttribute("aria-hidden", String(!open));
    $("#scrim").hidden = !open;
  }

  document.addEventListener("click", function (e) {
    var t = e.target;
    if (t.dataset.cat) { activeCat = t.dataset.cat; renderTabs(); renderMenu(); }
    else if (t.classList.contains("add")) { change(t.dataset.id, 1); $("#cart-count").animate([{ transform: "scale(1.4)" }, { transform: "scale(1)" }], 200); }
    else if (t.dataset.inc) change(t.dataset.inc, 1);
    else if (t.dataset.dec) change(t.dataset.dec, -1);
  });
  $("#search").addEventListener("input", function (e) { query = e.target.value; renderMenu(); });
  $("#open-cart").addEventListener("click", function () { toggleCart(true); });
  $("#close-cart").addEventListener("click", function () { toggleCart(false); });
  $("#scrim").addEventListener("click", function () { toggleCart(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") toggleCart(false); });
  $("#c-name").addEventListener("input", renderCart);
  $("#c-note").addEventListener("input", renderCart);

  renderTabs(); renderMenu(); renderCart();
})();
