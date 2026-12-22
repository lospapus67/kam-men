# Despliegue en Cloudflare (plan gratuito)

El sitio es estático y vive en `public/`. Hay dos caminos; el A es el más simple y se actualiza solo con cada push.

## A. Conectar GitHub (recomendado)
1. dash.cloudflare.com → **Workers & Pages** → abrir `chifa-kam-men`.
2. **Settings** → **Builds** → **Connect** → GitHub → repositorio `kam-men`.
3. Rama de producción: `claude/gallant-shannon-dkd60k`. Build command: *(vacío)*. Deploy command: `npx wrangler deploy`.
4. Guardar. Desde ahí, cada push a esa rama publica solo en `https://chifa-kam-men.alvarocornejo2010.workers.dev`.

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
