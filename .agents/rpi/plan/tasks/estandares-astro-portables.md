# Tarea RPI: Estándares Astro portables

## Alcance

Alinear la landing con las convenciones portátiles aprobadas del repo Astro de referencia, sin adoptar infraestructura de monorepo ni cambiar el comportamiento del sitio.

## Criterios de aceptación

- [x] Biome `2.6.11` configura formato, lint y organización de imports según el diseño aprobado.
- [x] `format` es el único comando que escribe; `lint`, `typecheck` y `check` verifican sin arreglos automáticos.
- [x] `README.md` documenta los comandos de calidad reales y TypeScript conserva `astro/tsconfigs/strictest`.
- [x] Los archivos Astro y compatibles quedan formateados; la exención de accesibilidad se limita al reproductor existente.
- [x] `pnpm run check` y `pnpm run build` terminan correctamente; los cambios funcionales quedan fuera de alcance y el cambio previo de `.gitignore` se mantiene separado.

## Progreso

- **RPI-001 — Consolidar configuración y comandos:** completado; versión, scripts, lockfile, documentación y `strictest` revisados.
- **RPI-002 — Aplicar formato y exención localizada:** completado; el formato está aplicado y la exención está limitada al audio actual.
- **RPI-003 — Verificar y revisar diff:** completado; chequeos y build pasan, y el diff se revisó frente al alcance aprobado.

## Evidencia

- `pnpm exec biome --version`: `2.6.11`.
- `git diff --check`: terminó sin errores.
- `pnpm run lint`: detecta únicamente `a11y/useMediaCaption` en el audio de `src/pages/index.astro`; pendiente resolver con la exención aprobada.
- `pnpm run format`: formateó 16 archivos y reportó 2 ajustes.
- `pnpm exec biome ci src/pages/index.astro src/pages/feed.xml.ts src/data/podcast.ts src/layouts/Base.astro src/styles/global.css`: verificó los cinco archivos sin errores ni arreglos.
- `pnpm run check`: Biome comprobó 16 archivos; `astro check` reportó 0 errores, 0 warnings y 0 hints.
- `pnpm run build`: generó correctamente `/feed.xml` y `/index.html`.
- La revisión de `git diff --ignore-all-space` en `src/` muestra cambios de formato, estilo de comillas, orden de imports y la exención; no muestra cambios de datos o lógica.
- `git status --short`: confirma los cambios del alcance y la modificación previa de `.gitignore` para `tmp/`, que quedó intacta y separada.

## Siguiente paso

Sin pasos pendientes.

## Nota de memoria

No hay herramienta Engram disponible en esta sesión; este documento queda como registro local.
