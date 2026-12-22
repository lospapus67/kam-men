# Chifa Kam Men – sitio web

Sitio estático (HTML/CSS/JS), sin dependencias. El sitio está en `public/`. Ábrelo con `python3 -m http.server -d public`.

- `public/js/config.js`: datos del negocio (teléfono/WhatsApp, dirección, horarios, redes). **Pendiente confirmar.**
- `public/js/menu-data.js`: paquetes familiares (reales). Las categorías con `ejemplo: true` son inventadas y no se muestran.
- `public/js/platos.js`: ilustraciones de los platos. El dibujo se elige según el nombre del plato.
- Ver `PLAN.md` (plan) y `DEPLOY.md` (despliegue en Cloudflare).

Si cambias un archivo de `css/` o `js/`, sube el número `?v=` en `index.html` para que nadie vea la versión anterior guardada.
