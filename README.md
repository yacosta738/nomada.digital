# Nómada digital — landing

Landing estática en Astro para el podcast **Nómada digital** (resumen tech semanal en
español, domingos 09:00 Europe/Madrid). Solo local por ahora: nada desplegado.

## Verla en local

```bash
cd ~/workspace/nomada-digital-landing
npm install
npm run dev        # http://localhost:4321
```

## Build

```bash
npm run build      # genera dist/ (HTML estático, sin servidor)
npm run preview    # sirve dist/ para revisar el build
```

## Contenido

Todo el contenido vive en `src/data/podcast.ts`: nombre, descripción, presentadores,
enlaces de suscripción (Apple Podcasts, Overcast, Pocket Casts, RSS) y episodios.
Para añadir un episodio, agrega una entrada al principio de `episodes` con título,
fecha, duración, resumen, URL del audio y portada en `public/`. El reproductor del
«Último episodio» toma siempre el primero de la lista.

Portadas en `public/`: `cover.webp` (serie) y `cover-ep1.webp` (episodio 1).

## SEO

- Meta título/descripción y Open Graph en `src/layouts/Base.astro`.
- Schema.org `PodcastSeries` con episodios (`PodcastEpisode`) en JSON-LD.
- `<link rel="alternate" type="application/rss+xml">` apuntando al feed.
- Al decidir dominio: añade `site: 'https://tu-dominio'` en `astro.config.mjs` para
  canonical/OG absolutos y genera `sitemap.xml` + `robots.txt`.

## Desplegar (cuando decidas)

Es HTML estático: cualquier host sirve. Opciones rápidas:

- **Cloudflare Pages / Vercel / Netlify**: conecta el repo, build `npm run build`,
  salida `dist/`.
- **GitHub Pages**: publica `dist/` con la action oficial de Astro.
- **Tu homelab**: copia `dist/` a tu servidor web (nginx/Caddy) tal cual.

Feed del podcast:
https://muse.ai/podcasts/feed/1547313028458746/c47866cc-0eec-4121-8f14-51e0b91b5952
