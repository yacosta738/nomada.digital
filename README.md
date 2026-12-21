# Nómada digital — landing

Landing estática en Astro para el podcast **Nómada digital** (resumen tech semanal en
español, domingos 09:00 Europe/Madrid). Solo local por ahora: nada desplegado.

## Verla en local

```bash
cd ~/workspace/nomada-digital-landing
pnpm install
pnpm run dev        # http://localhost:4321
```

## Build

```bash
pnpm run build      # genera dist/ (HTML estático, sin servidor)
pnpm run preview    # sirve dist/ para revisar el build
pnpm run typecheck  # bun --check (typechecker nativo de Bun)
```

Gestor de paquetes: **pnpm** (`pnpm-lock.yaml`). TypeScript en modo
`astro/tsconfigs/strictest`; el chequeo de tipos usa `bun --check` (typechecker nativo de Bun 1.4.3+) en lugar
de `tsc`.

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

- **Cloudflare Pages / Vercel / Netlify**: conecta el repo, build `pnpm run build`,
  salida `dist/`.
- **GitHub Pages**: publica `dist/` con la action oficial de Astro.
- **Tu homelab**: copia `dist/` a tu servidor web (nginx/Caddy) tal cual.

Feed del podcast:
https://muse.ai/podcasts/feed/1547313028458746/c47866cc-0eec-4121-8f14-51e0b91b5952

## Feed RSS propio

La landing genera su propio feed de podcast en **`/feed.xml`**
(`src/pages/feed.xml.ts`, endpoint estático de Astro) desde los datos de
`src/data/podcast.ts`: canal (título, descripción, idioma `es`, autor,
imagen, categoría iTunes Technology, explicit no) y episodios con
`pubDate`, enclosure MP3 (longitud y tipo), duración iTunes y **GUID
estable por episodio — nunca cambiar un GUID ya publicado**, o las apps
duplicarán el episodio.

La URL pública del feed se deriva de la constante `siteUrl` en
`src/data/podcast.ts` (ahora `https://nomada.digital`, pendiente de
confirmar dominio final). Si el dominio es otro, cambia solo esa
constante y reconstruye: botones Apple/Overcast/Pocket Casts y el
`atom:link` del feed se actualizan solos. El botón RSS usa la ruta
relativa `/feed.xml`.

El feed anterior de Muse sigue publicado y referenciado como
`legacyFeed` en `podcast.ts`; los suscriptores actuales no se mueven
solos al feed propio.

### Mantenimiento al publicar un episodio

1. Añade la entrada al principio de `episodes` en `src/data/podcast.ts`
   con `title`, `date` ISO con zona, `duration`, `durationSeconds`,
   `guid` nuevo y estable, `audio` (URL pública del MP3), `audioBytes`
   (tamaño exacto del archivo) y `cover`.
2. `pnpm run build` regenera `dist/feed.xml` junto con la landing.
3. Despliega `dist/` (o haz push y deja que el host construya).

El cron semanal del podcast debe, tras publicar el episodio, añadir esa
entrada a este repo y desplegar, para que el feed propio no se quede
atrás respecto al de Muse.
