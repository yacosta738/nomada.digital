# Nómada digital — landing

Landing estática en Astro para el podcast **Nómada digital** (resumen tech semanal en
español, domingos 09:00 Europe/Madrid). Publicada en [nd.yunielacosta.com](https://nd.yunielacosta.com).

## Verla en local

```bash
git clone https://github.com/yacosta738/nomada.digital.git
cd nomada.digital
pnpm install
pnpm run dev        # http://localhost:4321
```

## Build

```bash
pnpm run build      # genera dist/ (HTML estático, sin servidor)
pnpm run preview    # sirve dist/ para revisar el build
pnpm run typecheck  # astro check (diagnósticos TypeScript y Astro)
```

Gestor de paquetes: **pnpm** (`pnpm-lock.yaml`). TypeScript en modo
`astro/tsconfigs/strictest`; `astro check` verifica TypeScript y los componentes Astro.

## Formato y lint

- `pnpm run format`: aplica el formato de Biome a los archivos compatibles.
- `pnpm run lint`: ejecuta el lint de Biome.
- `pnpm run check`: verifica formato, lint, imports y diagnósticos Astro sin arreglos automáticos.

## Contenido

Todo el contenido vive en `src/data/podcast.ts`: nombre, descripción, presentadores,
enlaces de suscripción (Apple Podcasts, Overcast, Pocket Casts, RSS) y episodios.
Para añadir un episodio, agrega una entrada al principio de `episodes` con título,
fecha, duración, resumen, URL del audio y portada en `public/`. El reproductor del
«Último episodio» toma siempre el primero de la lista.

Artwork and episode templates live in [the brand guidelines](docs/brand.md).
Use the versioned WebP assets under `public/brand/` on the landing and their
1600 × 1600 RGB JPEG counterparts for `itunes:image`. The legacy cover URLs
remain available to existing clients.

## SEO

- Meta título/descripción y Open Graph en `src/layouts/Base.astro`.
- Schema.org `PodcastSeries` con episodios (`PodcastEpisode`) en JSON-LD.
- `<link rel="alternate" type="application/rss+xml">` apuntando al feed.
- El dominio está definido en `astro.config.mjs`; `@astrojs/sitemap` genera `sitemap-index.xml` y sus segmentos desde las páginas públicas. `robots.txt` enlaza el índice y `sitemap.xml` conserva la URL anterior como alias generado.

## Validación y despliegue

Cada pull request ejecuta `pnpm install --frozen-lockfile`, `pnpm run check`
y `pnpm run build` en GitHub Actions. El workflow de GitHub Pages vuelve a
validar y publica `dist/` únicamente tras integrar cambios en `main` (o mediante
una ejecución manual autorizada). No despliega desde pull requests.

La rama `main` exige pull requests y conversaciones resueltas; la automatización
que publique nuevos episodios debe abrir una rama y una pull request en lugar
de escribir directamente sobre `main`.

## Feed RSS propio

La landing genera su propio feed de podcast en **`/feed.xml`**
(`src/pages/feed.xml.ts`, endpoint estático de Astro) desde los datos de
`src/data/podcast.ts`: canal (título, descripción, idioma `es`, autor,
imagen, categoría iTunes Technology, explicit no) y episodios con
`pubDate`, enclosure MP3 (longitud y tipo), duración iTunes y **GUID
estable por episodio — nunca cambiar un GUID ya publicado**, o las apps
duplicarán el episodio.

La URL pública del feed se deriva de `siteUrl` en `src/data/podcast.ts`
(`https://nd.yunielacosta.com`). Los botones Apple/Overcast/Pocket Casts y
el `atom:link` se actualizan a partir de esa constante. El botón RSS usa
la ruta relativa `/feed.xml`. Si cambia el dominio, mantén también
`astro.config.mjs` y `public/robots.txt` coherentes. El sitemap y su verificador derivan el dominio de la configuración de Astro; no hay un sitemap manual que editar.

Las dos primeras ediciones corregidas llevan un aviso audible de IA. Muse genera
los archivos, pero sus enlaces de descarga revisados son temporales; las copias
definitivas se sirven por HTTPS desde `public/episodes/`. Los GUID y los enlaces
históricos se conservan; no se crean entradas duplicadas. Para nuevos episodios
usa únicamente enclosures permanentes que acepten peticiones HEAD y Range.

El feed anterior de Muse sigue publicado y referenciado como
`legacyFeed` en `podcast.ts`; los suscriptores actuales no se mueven
solos al feed propio.

### Mantenimiento al publicar un episodio

1. Añade la entrada al principio de `episodes` en `src/data/podcast.ts`
   con `title`, `date` ISO con zona, `duration`, `durationSeconds`,
   `guid` nuevo y estable, `audio` (URL pública del MP3), `audioBytes`
   (tamaño exacto del archivo), `cover` (WebP para la landing) y
   `feedCover` (JPEG/PNG 1400–3000 px para Apple Podcasts).
2. Si el episodio utiliza voces generadas por IA, incluye al comienzo de la
   descripción del episodio una declaración clara y añade también un aviso
   audible al comienzo del MP3 antes de publicarlo. Verifica esta declaración
   en el archivo real del enclosure (no solo el reproductor web) y actualiza
   `audioBytes` y `durationSeconds` a partir del MP3 final. No cambies los GUID
   de episodios ya publicados. [Apple Podcasts, directrices §1.11](https://podcasters.apple.com/es-es/support/891-content-and-subscription-guidelines).
3. `pnpm run build` regenera `dist/feed.xml` junto con la landing.
4. Abre una pull request y deja pasar la validación. Al integrar en `main`,
   GitHub Pages volverá a generar y publicar la landing.

El cron semanal del podcast debe, tras publicar el episodio, añadir esa
entrada mediante una pull request, para que el feed propio no se quede
atrás respecto al de Muse.
