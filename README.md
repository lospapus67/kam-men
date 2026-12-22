# Chifa Kam Men – sitio web

Sitio estático (HTML/CSS/JS), sin dependencias. El sitio está en `public/`. Ábrelo con `python3 -m http.server -d public`.

- `public/js/config.js`: datos del negocio (teléfono/WhatsApp, dirección, horarios, redes). **Pendiente confirmar.**
- `public/js/menu-data.js`: paquetes familiares (reales). Las categorías con `ejemplo: true` son inventadas y no se muestran.
- `public/js/creditos.js`: autores de las fotos. La licencia CC BY 2.0 obliga a nombrarlos mientras se usen sus fotos.
- `public/img/`: fotos, papel, tinta y rótulos. Las fotos son referenciales, no son platos de Kam Men: lo ideal es reemplazarlas por fotos propias.
- `herramientas/`: programas que generan `public/img/` (no se publican).
  - `fotos.py <originales> <salida>`: color, grano y recortes. Requiere `opencv-python-headless`, `numpy` y `Pillow`.
  - `textura.py <salida>`: papel y tinta de imprenta.
  - `rotulo.py <fuente.ttf> <salida>`: títulos letra por letra. Requiere `fonttools`. La fuente Londrina Solid tiene licencia OFL.
- Ver `PLAN.md` (plan) y `DEPLOY.md` (despliegue en Cloudflare).

Si cambias un archivo de `css/` o `js/`, sube el número `?v=` en `index.html` para que nadie vea la versión anterior guardada.
