# Artemai de la Piedra S.L. · Guía de desarrollo

Lee [design.md](./design.md) antes de modificar la interfaz. Allí se especifican los colores, la tipografía, las medidas, los estados y las pruebas. Esta guía describe la arquitectura acordada y las decisiones propuestas para implementarla. La web está implementada. El registro de idiomas, rutas y empresa se encuentra en src/i18n/site.ts y las traducciones en src/i18n/messages.ts. Las subdivisiones adicionales sugeridas son para cuando crezca el contenido.

## Alcance

Cuatro páginas en español, inglés y francés. El HTML de Stitch representa Materiales. Para las demás páginas reutiliza el sistema visual y ajusta la composición cuando se reciban sus diseños. Excluye del menú Servicios y Sobre nosotros. Solo se publican proyectos con fotografía. ProjectRouter limita ClientRouter a Proyectos y sus fichas. Mantén el nombre project-photo compartido y prueba el retorno por enlace e historial. Gallery usa el campo photo para la composición de escritorio en Proyectos y conserva las tarjetas en Inicio y móvil. Cada proyecto tiene una página propia con slug localizado bajo Proyectos. Las fichas de materiales usan diálogo. En Inicio, HomeFilm carga YouTube solo al reproducir y detiene el vídeo al cerrar. ContactForm solo permite revisar la consulta localmente. Mantén el aviso hasta conectar un servicio de envío. No generes blog ni enlaces legales ficticios. Verifica textos comerciales, contactos, permisos de imágenes y datos técnicos antes de publicarlos.

## Arquitectura multilingüe propuesta

Español predeterminado. Usa prefijo de idioma en todas las páginas y barra final uniforme. La raíz `/` redirige de forma fija a `/es/` mediante el alojamiento. Verifica el destino en producción. No redirijas por IP, navegador o cookie. La URL determina el idioma incluso al recargar.

| PageId | Español | English | Français |
| --- | --- | --- | --- |
| home | Inicio · `/es/` | Home · `/en/` | Accueil · `/fr/` |
| materials | Materiales · `/es/materiales/` | Materials · `/en/materials/` | Matériaux · `/fr/materiaux/` |
| projects | Proyectos · `/es/proyectos/` | Projects · `/en/projects/` | Projets · `/fr/projets/` |
| contact | Contacto · `/es/contacto/` | Contact · `/en/contact/` | Contact · `/fr/contact/` |

### Flujo de datos

1. `src/i18n/locales.ts` registra código, nombre nativo, dirección, configuración regional de formato y lengua predeterminada. Deriva el tipo Locale y alimenta la configuración i18n de Astro desde este registro. Evita listas de idiomas paralelas.
2. `src/i18n/routes.ts` relaciona cada PageId con su slug por idioma, vacío para home. Un único helper `pathFor(pageId, locale)` resuelve enlaces, menú, CTA, selector, canonical y alternativos. No traduzcas URL sustituyendo cadenas. `src/config/navigation.ts` solo ordena identificadores.
3. `src/pages/[lang]/[...slug].astro` genera las combinaciones válidas en compilación con `getStaticPaths`. Para Inicio usa slug indefinido en el parámetro rest. Pasa locale y pageId por props a BaseLayout y a una de cuatro vistas de `src/views/`. Sustituye la portada de ejemplo al implementar el enrutado. Rutas o idiomas inexistentes deben devolver 404.
4. `src/i18n/messages/{es,en,fr}/` agrupa un módulo común y uno por página. Usa un esquema de claves compartido y comprueba la paridad en compilación. Incluye títulos, descripciones, navegación, textos alternativos, nombres accesibles, errores, filtros y mensajes dinámicos. Traduce frases completas con parámetros. Utiliza Intl.NumberFormat, Intl.PluralRules e Intl.ListFormat con la configuración regional activa.
5. `src/data/` conserva valores independientes del idioma. Un material tiene id estable, categoría, imagen, densidad en kg/m³, absorción en porcentaje con comparador separado, espesores en mm y referencias a acabados. Guarda los textos por id en los módulos traducidos. Tarjeta y ficha leen el mismo registro. Mantén nombres comerciales y razón social. Para proyectos editoriales extensos considera `src/content/projects/<locale>/` y `src/content.config.ts` con id común.
6. Resuelve textos al generar HTML. Pasa solo las cadenas y datos del idioma activo a interacciones locales. Si falta una traducción obligatoria, informa de idioma, archivo y clave y falla la validación antes de publicar. No mezcles idiomas silenciosamente.

### Incorporar un idioma

Añade la entrada al registro, los cuatro slugs y los módulos traducidos. Revisa formatos, caracteres de las fuentes, dirección y longitud de textos. Genera las rutas y comprueba que navegación, selector, sitemap y alternativos incorporan el nuevo idioma sin condicionales en los componentes. Prueba ida y vuelta entre dos versiones de Materiales. Cada idioma añade cuatro URL y una por proyecto. Los proyectos de src/data/projects.ts proceden del archivo histórico (docs/archivo.md) y están excluidos del sitemap y con noindex.

## Organización por responsabilidad

Crea las carpetas al incorporar su primer archivo.

| Ubicación | Responsabilidad |
| --- | --- |
| `public/` | Recursos servidos directamente, fuentes locales, vídeos, favicon y robots.txt. |
| `src/assets/{images,icons,logos}/` | Recursos importados y optimizados. |
| `src/layouts/BaseLayout.astro` | Documento, lang, dir, SEO, estilos, enlace de salto, Header, main y Footer. |
| `src/pages/` y `src/views/` | Generación de rutas y composición de las vistas Home, Materials, Projects y Contact respectivamente. |
| `src/components/layout/` | Header, Footer, Navigation, LanguageSwitcher. |
| `src/components/ui/` | Container, Button, Eyebrow, Badge, Icon y primitivas compartidas. |
| `src/components/sections/{home,materials,projects,contact,shared}/` | Secciones completas. Mueve a shared lo que se reutilice. |
| `src/components/cards/` | MaterialCard y ProjectCard. Comparte estructura cuando coincida, conserva acciones específicas. |
| `src/config/` | site.ts para identidad, dominio y contacto verificados, navigation.ts y social.ts si procede. |
| `src/styles/` | global.css importa Tailwind, theme.css con @theme, fonts.css y animations.css según necesidad. Importa global.css una vez en BaseLayout. |
| `src/scripts/`, `src/utils/`, `src/types/` | Comportamientos, funciones y tipos compartidos. Conserva lo específico junto a su consumidor. |

## Convenciones

- Código interno en inglés. PascalCase para componentes, vistas y tipos, camelCase para variables y funciones, UPPER_SNAKE_CASE para constantes globales. Carpetas y recursos en kebab-case. Rutas traducidas según la tabla.
- Propiedades tipadas, slots para composición y componentes con responsabilidad concreta. Importaciones relativas hasta configurar y verificar `@/*` para `src/*` en tsconfig.json.
- Prioriza HTML estático y JavaScript local mínimo. Justifica dependencias. Evita copiar scripts CDN, imágenes base64, rutas de prototipo o valores de diseño repetidos.
- Actualiza ambas guías cuando cambien las decisiones. Mantén los comandos del proyecto en package.json y el arranque en README.

## Verificación antes de entregar cambios de código

- Sigue la lista de [design.md](./design.md#verificación). Comprueba primero móvil, luego escritorio, teclado, lector de pantalla y ampliación. Objetivo WCAG 2.2 AA.
- Ejecuta `npm run build`. Cuando se incorporen comprobación de tipos, Prettier y ESLint, ejecuta sus scripts. Verifica con la salida generada las 12 URL principales y todas las fichas de proyecto, sus enlaces internos, títulos, idiomas, canonical y hreflang recíprocos. Revisa que el sitemap incluya solo URL canónicas publicadas.
- Prueba sin JavaScript. Deben seguir disponibles navegación, idiomas, textos, fichas y contacto. Comprueba en el alojamiento la redirección raíz y las respuestas 404.

## Servidor y referencias

Arranca en segundo plano con `npm run dev -- --background`. Usa `npx astro dev status`, `npx astro dev logs` y `npx astro dev stop` para gestionarlo.

Consulta las guías de Astro pertinentes antes de implementar [rutas](https://docs.astro.build/en/guides/routing/), [idiomas](https://docs.astro.build/en/guides/internationalization/), [componentes](https://docs.astro.build/en/basics/astro-components/), [integraciones de interfaz](https://docs.astro.build/en/guides/framework-components/), [colecciones](https://docs.astro.build/en/guides/content-collections/) y [estilos](https://docs.astro.build/en/guides/styling/). Las fuentes de Google y W3C se enlazan en design.md.


