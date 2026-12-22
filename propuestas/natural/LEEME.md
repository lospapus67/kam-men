# Propuesta "Natural"

Rediseño con fotos reales, rótulos con pulso de mano, papel, tinta y una comanda escrita a lapicero. Todavía **no** está publicado: el sitio en vivo sigue siendo `public/`.

Para verla: `python3 -m http.server` en la raíz del repositorio y abre `/propuestas/natural/`. Usa los mismos datos que el sitio (`public/js/config.js` y `public/js/menu-data.js`).

- `herramientas/fotos.py <originales> <salida>`: color, grano y recortes a mano de las fotos. Requiere `opencv-python-headless`, `numpy` y `Pillow`.
- `herramientas/textura.py <salida>`: papel y tinta de imprenta.
- `herramientas/rotulo.py <fuente.ttf> <salida>`: títulos letra por letra. Requiere `fonttools`. La fuente Londrina Solid tiene licencia OFL.
- `js/creditos.js`: autores de las fotos. La licencia CC BY 2.0 obliga a nombrarlos mientras se usen sus fotos.

Las fotos son referenciales, no son platos de Kam Men. Lo ideal es reemplazarlas por fotos propias.
