# Artemai

Instala con `npm ci`, inicia con `npm run dev` y abre `/es/`. Usa `npm run check` y `npm run build` para validar.

## Integración continua

Usa la versión de Node indicada en `.nvmrc`. Tras `npm ci`, instala el navegador con `npx playwright install chromium --only-shell`. En Linux añade `--with-deps`. Ejecuta `npm run ci` para comprobar el formato, los tipos, la compilación y el sitio compilado. El puerto local 4391 debe estar disponible.

GitHub Actions ejecuta **Artemai CI** en cada pull request, en la cola de integración y al subir cambios a `master`, `develop` o `codex/**`. Se puede ejecutar manualmente desde Actions cuando el flujo esté en la rama predeterminada. El dominio reservado `https://artemai.example` solo se usa en CI para validar los enlaces entre idiomas. No se publica ese resultado.

Las pruebas recorren las rutas en todos los idiomas. Para cada idioma se comprueban las cuatro páginas principales y una ficha de proyecto en Chromium a 390 px con axe. Los límites iniciales por página son 2 MiB de recursos en la carga inicial y 3 segundos hasta el primer contenido visible en local. Son controles de regresión, no mediciones de tráfico real.

## AWS Amplify

Al conectar el repositorio, Amplify leerá `amplify.yml`, instalará con el lockfile, ejecutará la comprobación de Astro y publicará `dist/`. La conexión con AWS se configura por separado. El flujo de GitHub no usa credenciales de AWS.

Consulta [AGENTS.md](AGENTS.md) y [design.md](design.md). Las vistas están en src/views. Los datos de proyectos y materiales están en src/data. Media.astro es el marcador de posición para las fotografías.

Antes de publicar confirma los datos comerciales, revisa las fichas históricas de [Artemai](docs/archivo.md) y revisa sus etiquetas, el noindex de BaseLayout y el filtro del sitemap en astro.config.mjs. Configura SITE_URL en el entorno de compilación con el origen HTTPS definitivo. Sin esa variable se genera una vista previa no indexable. Configura también la redirección permanente de / a /es/ en el alojamiento.

