# Despliegue en Cloudflare (plan gratuito)

El sitio es estático y vive en `public/`. Hay dos caminos; el A es el más simple y se actualiza solo con cada push.

## A. Conectar GitHub (recomendado)
1. dash.cloudflare.com → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Elegir el repositorio `kam-men` y la rama a publicar (ej. `main`).
3. Framework preset: **None**. Build command: *(vacío)*. Build output directory: `public`.
4. **Save and Deploy**. Quedará en `https://<proyecto>.pages.dev`.
5. Dominio propio: proyecto → **Custom domains** → agregar el dominio y seguir las instrucciones DNS.

## B. Desde la terminal (sin Git)
```bash
npm i -g wrangler
wrangler login
wrangler deploy        # usa wrangler.jsonc, sube ./public
```
URL resultante: `https://chifa-kam-men.<tu-subdominio>.workers.dev`.

## Antes de publicar
- Reemplazar datos de ejemplo en `public/js/config.js` y `public/js/menu-data.js`.
- Confirmar que el número de WhatsApp recibe mensajes.
- Probar el mapa y el pedido desde un celular.
