# Artemai

Instala con `npm ci`, inicia con `npm run dev` y abre `/es/`. Usa `npm run check` y `npm run build` para validar.

Consulta [AGENTS.md](AGENTS.md) y [design.md](design.md). Las vistas están en src/views. Los datos de proyectos y materiales están en src/data. Media.astro es el marcador de posición para las fotografías.

Antes de publicar confirma los datos comerciales, revisa las fichas históricas de [Artemai](docs/archivo.md) y revisa sus etiquetas, el noindex de BaseLayout y el filtro del sitemap en astro.config.mjs. Configura SITE_URL en el entorno de compilación con el origen HTTPS definitivo. Sin esa variable se genera una vista previa no indexable. Configura también la redirección permanente de / a /es/ en el alojamiento.

