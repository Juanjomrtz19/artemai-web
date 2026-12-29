# Artemai de la Piedra S.L. · Sistema de diseño web

La piedra es el elemento visual principal. Usa fotografías amplias, fondos minerales mates, titulares con serif y datos precisos en sans serif. Mantén las alineaciones, el espacio en blanco y los bordes finos. Reserva el oro para detalles y acciones puntuales. Evita sombras de tarjeta, degradados, efectos de cristal y esquinas muy redondeadas.

**Origen.** El archivo `stitch_web_artemai_de_la_piedra/code.html` aporta la pantalla de Materiales y sus valores de diseño. El PNG `Gemini_Generated_Image_am2cb6am2cb6am2c.png` aporta la marca. Las otras tres páginas, el selector de idioma y las mejoras de accesibilidad son propuestas. [AGENTS.md](./AGENTS.md) define las rutas, los datos y la arquitectura. Los adjuntos son referencias externas al repositorio.

## Marca y fotografía

El símbolo verde representa un arco de piezas de piedra con una clave central y un motivo abierto en oro. Debajo aparece ARTEMAI con letras propias y DE LA PIEDRA S.L. alineado a la derecha. Conserva composición, color, proporciones y razón social en todos los idiomas. La tipografía de titulares no sustituye al logotipo.

El PNG muestra la marca sobre un fondo gris con sombras y mucho margen. Para la cabecera prioriza un original vectorial o transparente aprobado. Hasta disponer de él, conserva el archivo sin deformarlo ni simular transparencia con filtros. No conviertas el gris fotográfico en color de interfaz. Enlaza el logo con Inicio en el idioma actual. Usa el nombre de la empresa como alternativa y evita duplicarlo en el lector de pantalla.

Para materiales, muestra la veta y el color real con luz uniforme. Para proyectos, muestra la pieza instalada y su escala arquitectónica. Evita tintes de marca sobre la piedra. Reserva el espacio con dimensiones explícitas. Selecciona el punto de recorte por imagen y revisa móvil y escritorio. Los nombres de archivo y los textos alternativos deben identificar lo que se ve. Usa alt vacío en adornos.

## Paleta para Tailwind 4

Valores exactos de la configuración del HTML. Define una variable `--color-*` por función en `theme.css`. La interfaz utiliza los nombres semánticos. Los alias de Stitch se indican para interpretar la referencia.

| Función | Hex | Uso |
| --- | --- | --- |
| primary | `#0F3D30` | Verde Artemai. Botón principal, textos de acento sobre claro, on-secondary y bronce-ink. |
| surface-dark | `#0B2B22` | Verde oscuro o antracita. Banda de contacto, pie y velo de diálogo. |
| secondary | `#D4CE6A` | Oro Sol. Equivale a bronce y bronce-soft. Filetes, selección y CTA sobre oscuro. |
| surface | `#F9F8F6` | Blanco Macael. Fondo, tarjetas, on-primary y on-surface-dark. |
| surface-container-low | `#EFECE6` | Gris piedra. Introducciones, etiquetas y fondo de comparativa. |
| surface-container | `#E6E2DF` | Cabecera de tabla y texto secundario sobre oscuro. |
| surface-container-high | `#CAC6C4` | Superficie de mayor énfasis, uso excepcional. |
| on-surface | `#142620` | Titulares y texto principal. |
| on-surface-variant | `#3D4F48` | Párrafos secundarios y hover del botón principal. |
| outline | `#5E7068` | Contorno funcional sobre claro. |
| outline-variant | `#C4CCC8` | Divisores decorativos y límites de tarjetas. |
| error / on-error | `#BA1A1A` / `#FFFFFF` | Error explicado con texto y, si procede, icono. |

**Contraste calculado en colores sólidos.** Verde Artemai sobre blanco Macael da 11,43:1 y sobre oro 7,42:1. Texto secundario sobre gris piedra da 7,39:1. Oro y divisor claro sobre blanco Macael dan aproximadamente 1,54:1 cada uno. En fondos claros acompaña la línea dorada activa con un indicador verde perceptible y texto destacado. Para foco utiliza contorno de 2 px con separación de 2 px, verde sobre claro y oro sobre oscuro. Comprueba el color adyacente real. Exige 4,5:1 en texto normal y 3:1 en texto grande y señales funcionales. Selección de texto en oro con tinta verde.

## Tipografía

Cormorant Garamond para display y headline, con reserva serif. Plus Jakarta Sans para title, body y label, con reserva sans-serif. El HTML solicita pesos 400, 500, 600 y 700, además de cursiva 400 de Cormorant. Carga solo los realmente usados, preferiblemente WOFF2 locales con cobertura de acentos, ç, œ y ñ, y `font-display: swap`. Los iconos de referencia son Material Symbols Outlined. Usa trazos equivalentes, ocultos a tecnologías de asistencia cuando acompañan texto.

Las medidas son tamaño/interlínea en px a base de 16. Implementa tamaños en rem. El segundo par se aplica desde md. La última columna expresa espaciado entre letras en px.

| Estilo | Móvil | Desde md | Peso | Espaciado móvil → md |
| --- | --- | --- | --- | --- |
| display-lg | 32/38 | 64/70 | 500 | −0,5 → −1,2 |
| display-md | 30/36 | 48/54 | 500 | −0,4 → −0,8 |
| headline-lg | 28/34 | 36/44 | 600 | −0,2 → −0,4 |
| headline-md | 28/34 | 28/34 | 600 | −0,2 |
| headline-sm | 20/28 | 20/28 | 600 | −0,1 |
| title-lg | 18/26 | 18/26 | 600 | 0 |
| body-lg | 17/28 | 17/28 | 400 | 0 |
| body-md | 15/24 | 15/24 | 400 | 0 |
| body-sm | 13/20 | 13/20 | 400 | 0,1 |
| label-lg | 14/20 | 14/20 | 600 | 0,4 |
| label-md | 12/16 | 12/16 | 600 | 1,2 |
| label-sm | 12/16 | 12/16 | 500 | 1,2 |

Reserva display-lg para la portada si lo requiere. Materiales usa display-md en el H1, headline-lg en títulos de sección, headline-md en nombres y body-lg en la introducción. Usa mayúsculas mediante CSS en antetítulos y cabeceras breves. Mantén cifras tabulares en teléfonos y valores técnicos. Evita saltos de línea manuales y truncados al traducir.

## Composición mobile first

- Diseña primero a 320–390 px con una columna, orden de lectura natural y clases sin prefijo. Amplía con sm 640, md 768 y lg 1024 px. Respeta zoom y escalado del texto. No copies el mínimo de altura de 1024 px de la exportación.
- Container centrado de hasta 1280 px incluyendo márgenes interiores de 24 px por lado y 48 desde md. Los fondos de sección ocupan todo el ancho. Alinea cabecera, H1, rejilla y pie al mismo eje.
- Escala gutter xs/sm/md/lg/xl/2xl de 4/8/16/24/32/48 px. Secciones principales con 64 px arriba y abajo, 96 desde md. Introducción del catálogo y banda de contacto usan 64 y luego 48. Separación de bloques 32, entre tarjetas 24 y entre controles 16.
- Bordes de 1 px, radios none/sm/base/md/lg/full de 0/2/4/6/8/9999 px. Predomina sm de 2 px en botones, tarjetas, tabla, etiquetas y diálogo. Declara el valor en el tema sin depender del radio predeterminado de Tailwind.
- Transiciones de estado 150 ms ease-out, entrada 300 ms cubic-bezier(0.2,0,0,1), salida 200 ms cubic-bezier(0.3,0,1,1), sin retardo. Con movimiento reducido suprime desplazamientos, scroll suave y animaciones prescindibles.

## Componentes comunes

| Componente | Contrato y comportamiento |
| --- | --- |
| BaseLayout | Recibe locale, pageId y SEO. Proporciona enlace para saltar a main, cabecera, contenido y pie. Ajusta scroll-padding a la cabecera para no ocultar foco ni anclas. |
| Header y Navigation | Fondo surface, sticky arriba, z 50, borde inferior, altura de referencia 80 px y logo de 48 px con ancho automático. Menú horizontal desde lg con separación 24. Si no cabe traducido, conserva el menú compacto. Marca la página con aria-current y subrayado de 2 px. CTA de presupuesto desde sm y dentro del menú en móvil pequeño. |
| Menú móvil | Botón con nombre localizado, aria-expanded y aria-controls. Abrir en flujo bajo la cabecera, permitir Tab y cierre con Escape, devolver foco al botón. Si falla JS, deja enlaces accesibles mediante un desplegable nativo o navegación visible. |
| LanguageSwitcher | Enlaces reales Español, English y Français con lang y hreflang, generados por PageId. Señala la opción activa. Muestra las banderas SVG de public/flags junto a un chevrón fino sin código de idioma en el selector cerrado y al nombre de cada idioma en móvil y escritorio. Mantén alt vacío para evitar duplicar la etiqueta. Conserva la página equivalente y el filtro si es válido. |
| Eyebrow y PageIntro | Filete oro 32 × 1 px, hueco 8 y label-md verde. Columna de texto hasta 768 px, separación 16, H1 equilibrado y párrafo hasta 65ch. Acción debajo y desde lg a la derecha, alineada abajo. |
| Button | Enlace para destinos y botón para acciones. label-lg, radio 2, relleno horizontal 24 y vertical 10–14 px. Variante principal verde con texto claro, secundaria oro con verde, contorno oro sobre oscuro, discreta con icono y texto. Hover principal verde grisáceo, secundaria con subrayado visible porque los dos oros del HTML son idénticos. Foco visible y estado deshabilitado semántico cuando proceda. |
| Badge | Dato breve sin interacción, label-sm, fondo gris piedra, borde fino, relleno 10 × 4 px. Permite varias líneas. |
| ContactBand | Fondo verde oscuro, antetítulo oro, H2 claro, explicación y acciones de presupuesto y teléfono. Columna hasta lg y fila después. Permite envolver o apilar botones. Usa tel con prefijo internacional verificado. |
| Footer | Verde oscuro, relleno vertical 48, separación 32. Una columna y desde md distribución 5/4/3 sobre 12 para empresa, cuatro enlaces y contacto. Franja inferior separada con copyright y enlaces legales solo si existen sus destinos. |

## Materiales · pantalla de referencia

Orden de lectura del catálogo entre Header y Footer.

1. **PageIntro.** Sobre gris piedra, antetítulo de catálogo y procedencia, H1 «Piedra natural, mármol de Macael y superficies compactas», explicación y acción dorada para solicitar muestras en Contacto.
2. **CatalogFilters.** Grupo de botones con aria-pressed de selección única, línea activa y contador localizado con role=status. El HTML usa pestañas sin paneles asociados. Para este filtrado usa botones. Filtros en varias líneas y contador debajo hasta sm. Calcula totales desde los datos, incluye estado vacío y acción para restablecer. Sin JS muestra todas las referencias.
3. **MaterialGrid.** Fondo surface, 1/2/3 columnas en base/md/lg y tarjetas de igual altura por fila. La muestra contiene seis referencias. Macael agrupa Blanco Macael y Gris Macael. Natural agrupa Caliza Capri & Crema y Granito Negro & Pizarra. Artificial agrupa Cuarzo Tecnológico y Porcelánico Gran Formato. Mantén los ids de filtro all, macael, natural y artificial independientes de las etiquetas.
4. **MaterialCard.** Article con imagen de 240 px de alto a todo el ancho, object-cover y borde inferior. Cuerpo de 24 px con origen, H2, descripción body-sm y etiquetas de espesores y acabados. Pie gris piedra de 24 px horizontales y 16 verticales alineado abajo. Botón «Ver ficha técnica» con flecha y enlace de presupuesto. Añade el nombre del material al nombre accesible de acciones repetidas. Apila si no caben.
5. **FinishesTable.** Sección gris piedra con título y contexto. Tabla clara de ancho mínimo 640 px, desplazamiento horizontal limitado a su contenedor accesible por teclado. Caption, encabezados de columna y fila con scope. Cabecera en surface-container, celdas con relleno 24 × 16 px. Primera columna serif 18/26, resto body-sm. Compara acabado, aspecto y tacto, antideslizamiento y aplicación. Filas del ejemplo Pulido, Apomazado, Envejecido, Abujardado y Flameado.
6. **ContactBand.** Orienta a muestras, planos y presupuesto. No publiques plazos de respuesta, prestaciones, clases de deslizamiento ni cifras técnicas sin validación de la empresa.

**SpecDialog.** La ficha se abre desde cada tarjeta. Renderiza la información en HTML accesible desde el inicio, por ejemplo con details como alternativa sin JS. Mejora progresivamente con dialog modal etiquetado. Fondo verde oscuro al 75 %, panel surface de hasta 576 px con relleno 32, reducible a 16 en móvil. Limita la altura al espacio visible y permite scroll interior. Incluye origen, título, descripción y lista de definición de densidad, absorción, espesores y acabados en una o dos columnas. Cierre superior, botón Cerrar y enlace a presupuesto. Mueve el foco al contenido inicial, mantenlo dentro mientras esté abierto, permite Escape y restaura el foco al activador. Al cerrar conserva filtro y posición.

## Extensión propuesta a las demás páginas

| Página | Composición inicial | Límite |
| --- | --- | --- |
| Inicio | Fotografía principal, vídeo sobre Negro Marquina con control dorado, historia, proyectos y ContactBand. | Abrir en diálogo 16:9 al activar. Mantener el enlace a YouTube sin JavaScript. |
| Proyectos | PageIntro y galería de ProjectCard con imagen de obra, título, material y ubicación si está confirmada. | Desde 1024 px con ratón, combinar piezas de 2×2, 1×1 y 2×1. Mostrar texto sobre negro translúcido con hover o foco. Publicar únicamente obras con fotografía. Animar solo la foto elegida entre galería y ficha durante 600 ms en ambos sentidos, sin animación con movimiento reducido. Mantener tarjetas en móvil, táctil e Inicio. Enlazar a Detail con título, categoría, material, espacio para imagen, desarrollo, retorno al listado y contacto. Mantener el proyecto al cambiar de idioma. |
| Contacto | PageIntro y datos verificados de ubicación, teléfono y correo. Enlaces directos y contexto de la solicitud si procede. | Formulario con etiquetas visibles, validación nativa y revisión en diálogo. En móvil apilar los campos y mantener el teléfono disponible. |

## SEO y rendimiento

- [Indexación móvil de Google](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing?hl=es). Sirve el mismo HTML adaptable con contenido principal, imágenes, metadatos y enlaces equivalentes. No exijas pulsar, filtrar o deslizar para descargar información indexable. Permite rastrear CSS, JS e imágenes.
- [Sitios multilingües](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites?hl=es) y [versiones localizadas](https://developers.google.com/search/docs/specialty/international/localized-versions?hl=es). Una URL por traducción con texto y navegación en ese idioma. Cada versión lleva canonical absoluto propio y el mismo grupo de alternativos absolutos recíprocos es, en y fr, incluida ella misma. Propón x-default hacia la versión española equivalente. No agrupes las tres traducciones bajo un canonical español. Genera desde el dominio definitivo y el mapa de rutas.
- [Títulos](https://developers.google.com/search/docs/appearance/title-link?hl=es) y [enlaces rastreables](https://developers.google.com/search/docs/crawling-indexing/links-crawlable?hl=es). Título único y conciso por página e idioma, por ejemplo «Catálogo de materiales | Artemai de la Piedra». Un H1 claro, subtítulos jerárquicos, descripción específica y enlaces a con href y texto significativo. Menú, pie y selector deben funcionar sin eventos JS. Excluye del sitemap redirecciones, filtros y parámetros de solicitud.
- [Imágenes en Google](https://developers.google.com/search/docs/appearance/google-images?hl=es). Usa img con src real, srcset y sizes acordes a las columnas. Optimiza con Astro, reserva dimensiones y difiere las imágenes fuera de pantalla. Evita carga diferida de la imagen principal que determine el LCP.
- [Core Web Vitals de Google](https://web.dev/articles/vitals?hl=es). Objetivos en el percentil 75 de visitas, separados para móvil y escritorio, LCP ≤ 2,5 s, INP ≤ 200 ms y CLS ≤ 0,1. Usa Lighthouse para diagnóstico antes de publicar y datos de campo cuando existan. Estos valores son objetivos pendientes de medir.

## Verificación

Objetivo [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/) y guía de Google sobre [foco de teclado](https://web.dev/learn/accessibility/focus?hl=es). La siguiente lista guía las pruebas manuales y complementa las automáticas.

- [ ] Probar 320, 390, 768, 1024 y 1440 px, zoom al 200 % y reflujo a 320 px CSS. Sin desbordamiento de página ni textos cortados en los tres idiomas. Solo la tabla necesita desplazamiento horizontal.
- [ ] Recorrer con Tab, Mayús+Tab, Enter, espacio y Escape. Revisar foco, orden, enlace de salto y cabecera fija. Objetivo táctil del proyecto de al menos 44 × 44 px en controles principales, ampliando el área de los iconos de 40 px del HTML.
- [ ] Con lector de pantalla comprobar idioma, regiones, encabezados, enlaces, estado de filtros, anuncio del contador y apertura y cierre de ficha. Verificar contraste, movimiento reducido y uso sin ratón.
- [ ] Con los seis registros de muestra comprobar 6 resultados totales y 2 por familia, además de cero y singular con datos de prueba. Verificar que todas las fichas coinciden con la tarjeta y que el presupuesto abre Contacto en el idioma actual.
- [ ] Inspeccionar el HTML estático de las 12 rutas principales y las fichas de proyecto, enlaces recíprocos, imágenes, títulos y metadatos. Navegar sin JS. Una vez desplegado, verificar sitemap, rastreo y URLs representativas en Search Console.



