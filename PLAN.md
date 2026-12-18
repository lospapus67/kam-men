# Plan: Web personalizada para Chifa Kam Men

## 1. Lo que se investigó

**Datos del negocio (sin confirmar, hay que validarlos con el dueño)**
- Chifa cantonés en Miraflores, Lima. Dirección: Av. República de Panamá 6271. Dicen operar desde 1983 (Peru Retail, lista Premios Summum 2022).
- Teléfono en directorios: +51 974 635 013.
- Valoraciones: Tripadvisor 4.1/5 (79 reseñas); ChinoBarrio 4.3/5 (~1,736). Platos elogiados: sopa de dim sum, arroces con res, pollo con canela. Críticas: local concurrido y ruidoso.
- Horario inconsistente entre fuentes (Tripadvisor: 12:00–22:00, domingos 12:00–17:00). Confirmar.
- Una fuente menciona el sitio chifakammen.com y otra una sucursal en San Juan de Miraflores; ambos datos sin verificar.
- Presencia actual: Tripadvisor, Facebook, directorios. No se encontró una carta pública actualizada.

**Buenas prácticas del rubro (fuentes de proveedores, tomarlas con cautela)**
- Carta en texto en la web (no solo PDF/imagen): la lee Google y se ve bien en celular.
- Un solo enlace para QR de mesas, Instagram, Google y WhatsApp.
- Pedido armado en la web que llega por WhatsApp con el detalle (más simple que pasarela de pago).
- Móvil primero; carta, teléfono, mapa y horario visibles sin buscar.
- Referencia de precio en Perú: ~S/ 1,250–1,950 + IGV por webs de este tipo.

## 2. Objetivo
Que quien busque "chifa en Miraflores" encuentre la carta, vea fotos, sepa cómo llegar y pida o reserve por WhatsApp en menos de 3 toques.

## 3. Alcance (MVP)
1. Inicio: hero con foto del plato estrella, botones "Ver carta", "Pedir por WhatsApp", "Cómo llegar".
2. Carta: categorías (sopas, arroces/chaufas, tallarines, aeropuertos, platos a la carta, dim sum, bebidas), precios, fotos, búsqueda/filtros.
3. Pedido por WhatsApp: carrito simple que genera mensaje prellenado.
4. Nosotros: historia desde 1983, cocina cantonesa.
5. Ubicación y contacto: mapa, horarios, teléfono, redes.
6. Reseñas/testimonios (con permiso/enlace a fuentes).
7. SEO local: schema.org Restaurant, Google Business Profile enlazado, metadatos.

Fuera del MVP: pagos en línea, reservas con calendario, panel de administración, delivery propio.

## 4. Diseño
- Identidad: rojo lacado + dorado + negro cálido, tipografía con carácter (serif display + sans legible), motivos cantoneses sutiles (linternas, sellos), sin look de plantilla.
- Fotografía real del local y platos (clave; si no hay, sesión de fotos).
- Accesible (contraste, tamaños táctiles) y rápido (< 2 s en 4G, imágenes WebP).

## 5. Stack recomendado
- Sitio estático (Astro o HTML/CSS/JS + Tailwind), carta en un archivo JSON/Markdown fácil de editar.
- Hosting gratuito/barato (Vercel, Cloudflare Pages o Render estático) + dominio propio (.pe o .com).
- Opcional fase 2: CMS ligero (Decap/Sanity) para que el dueño edite precios sin código.

## 6. Fases
| Fase | Contenido | Tiempo aprox. |
|---|---|---|
| 0. Descubrimiento | Confirmar datos, carta, fotos, logo, dominio | 2–3 días |
| 1. Diseño | Moodboard + maqueta móvil/escritorio, aprobación | 3–5 días |
| 2. Desarrollo | Páginas, carta, pedido WhatsApp, SEO | 5–7 días |
| 3. Contenido y pruebas | Carga de carta, fotos, pruebas en celulares | 2–3 días |
| 4. Lanzamiento | Dominio, Google Business, QR para mesas | 1–2 días |
| 5. Mantenimiento | Actualizar carta/precios, métricas | continuo |

## 7. Riesgos
- Datos desactualizados (horario, teléfono, sucursales) → validar antes de publicar.
- Falta de fotos propias → afecta mucho la conversión.
- Uso de nombre/fotos de terceros sin permiso → solo material del negocio o con autorización.

## 8. Insumos que necesitamos del chifa
Carta con precios actuales, fotos y logo, horarios y teléfono/WhatsApp oficial, dirección(es) exacta(s), redes sociales, historia del local, dominio existente (si hay), y preferencias de estilo.
