# Rustium — sitio web

Sitio estático del launcher Rustium. Se parece al launcher (plum, rosa, esquinas
redondeadas), está en los cinco idiomas que trae el launcher (EN, ES, PT, FR, DE)
y no guarda la versión: lee la última release de GitHub desde el navegador.

## Ejecutarlo

```sh
bun install
bun run dev        # http://127.0.0.1:5173
bun run build      # dist/ (HTML, JS, CSS, capturas y .nojekyll)
bun run typecheck
```

## Editarlo

- `src/i18n/es.ts` es el diccionario de referencia: el resto de idiomas
  (`en.ts`, `pt.ts`, `fr.ts`, `de.ts`) debe tener las mismas claves y TypeScript
  avisa si falta alguna. El idioma se detecta del navegador, se puede cambiar con
  los botones EN/ES/PT/FR/DE y se recuerda en `localStorage`.
- `src/content.ts` guarda lo que no se traduce: URL del repositorio, release de
  respaldo y rutas de las capturas.
- `src/lib/release.ts` consulta `releases/latest` de la API de GitHub. Una
  respuesta correcta se reutiliza diez minutos (`sessionStorage`); si GitHub
  falla no se guarda nada y se vuelve a intentar en la siguiente carga, así que
  una copia vieja nunca se queda pegada a la página. Cuando no hay respuesta, el
  respaldo va en este orden: la última versión real que vio este navegador
  (`localStorage`), la foto de la release que `scripts/postbuild.mjs` escribe en
  `dist/release-fallback.json` en cada build, y solo al final el número fijo de
  `src/content.ts`. El respaldo nunca se queda en una versión vieja: se renueva
  con cada deploy y con cada visita que sí llega a GitHub.
- `src/sections/*` son las secciones. `src/App.tsx` las ordena.
- `src/styles.css` tiene los tokens: colores y radios del launcher.

## Publicarlo en GitHub Pages

`.github/workflows/deploy.yml` ya construye el sitio y lo publica en cada push.
Solo hace falta:

1. Subir este directorio a un repositorio de GitHub (rama `main` o `master`).
2. En el repositorio: **Settings → Pages → Build and deployment → Source:
   GitHub Actions**.
3. Hacer push (o lanzar el workflow a mano desde **Actions**).

El build usa rutas relativas (`base: './'`), así que funciona tanto en
`usuario.github.io/repositorio/` como en un dominio propio, sin cambiar nada.
