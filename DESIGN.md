---
name: Block n’ Roll
description: Identidad de club, fotografía de pista y energía de camiseta.
colors:
  ink: "#1b171f"
  cream: "#f6f3ee"
  violet: "#7442ff"
  gold: "#ffc92c"
  lilac: "#8058d2"
  accent-hover: "#643ad7"
  surface: "#f9f7f4"
  cream-shade: "#ebe8e4"
  muted: "#5d595d"
  line: "#c1bebc"
  field-border: "#7b787a"
typography:
  brand: {fontFamily: "Feast of Flesh, sans-serif", fontWeight: 400, lineHeight: 1}
  display: {fontFamily: "Big Shoulders Display, Barlow, sans-serif", fontSize: "clamp(2.125rem, 1.8rem + 1.5vw, 3.125rem)", fontWeight: 700, lineHeight: 1.14, letterSpacing: "-.005em"}
  headline: {fontFamily: "Big Shoulders Display, Barlow, sans-serif", fontSize: "clamp(1.8125rem, 1.6rem + 1.1vw, 2.625rem)", fontWeight: 700, lineHeight: 1.14, letterSpacing: "-.005em"}
  compact-heading: {fontFamily: "Big Shoulders Display, Barlow, sans-serif", fontSize: "clamp(1.625rem, 1.44rem + .8vw, 2rem)", fontWeight: 700, lineHeight: 1.14}
  detail-heading: {fontFamily: "Big Shoulders Display, Barlow, sans-serif", fontSize: "clamp(1.375rem, 1.26rem + .4vw, 1.625rem)", fontWeight: 700, lineHeight: 1.14}
  hero-title: {fontFamily: "Big Shoulders Display, Barlow, sans-serif", fontSize: "clamp(2.375rem, 1.8rem + 2.4vw, 3.625rem)", fontWeight: 700, lineHeight: 1.1}
  body: {fontFamily: "Barlow, Arial, sans-serif", fontSize: "1.0625rem", fontWeight: 400, lineHeight: 1.55}
  label: {fontFamily: "JetBrains Mono, monospace", fontSize: ".875rem", fontWeight: 700, lineHeight: 1.45}
rounded:
  control: ".125rem"
  photo: ".4rem"
  details: ".75rem"
  form: "1rem"
  round: "50%"
spacing:
  gutter: "clamp(1.25rem, 5vw, 4rem)"
  section: "clamp(3rem, 5.5vw, 5.5rem)"
  half: ".5rem"
  one: "1rem"
  one-half: "1.5rem"
  two: "2rem"
components:
  button-primary: {backgroundColor: "{colors.violet}", textColor: "{colors.cream}", rounded: "0", padding: ".8rem 1.25rem"}
  button-primary-hover: {backgroundColor: "{colors.accent-hover}"}
  training-action: {textColor: "{colors.violet}", rounded: "0", padding: ".5rem 0"}
  download-link: {textColor: "{colors.violet}", rounded: "0", padding: ".4rem 0"}
  input: {backgroundColor: "{colors.surface}", textColor: "{colors.ink}", rounded: "{rounded.control}", padding: ".38rem .55rem", width: "100%"}
  navigation: {backgroundColor: "{colors.ink}", textColor: "{colors.cream}"}
  inquiry-option: {rounded: "0", padding: ".6rem 0"}
  inquiry-option-selected: {borderColor: "{colors.violet}"}
  contact-form: {backgroundColor: "{colors.surface}", rounded: "{rounded.form}", padding: "clamp(1rem, 3vw, 2rem)"}
  gallery-play: {backgroundColor: "{colors.violet}", textColor: "{colors.cream}", rounded: "{rounded.round}", width: "3.75rem", height: "3.75rem"}
  fixture-women: {backgroundColor: "{colors.violet}", textColor: "{colors.cream}"}
  fixture-men: {backgroundColor: "{colors.gold}", textColor: "{colors.ink}"}
---

# Design System: Block n’ Roll

> Este documento describe la aplicación web de las [pautas vigentes de diseño e imagen de marca](docs/brand-guidelines.md).

## Overview

**Creative North Star: "Vida de club"**

La fotografía de pista y los materiales del club dan forma a la web. Los fondos tinta y crema alternan con diagonales violetas y retratos inclinados. Los titulares condensados dejan espacio a la fotografía y a la información práctica.

Big Shoulders Display ordena la jerarquía, JetBrains Mono agrupa datos de entrenamiento y liga, y Barlow sostiene la lectura y el contacto.

**Key Characteristics:**
- Fotografía real a sangre y titulares en mayúsculas a escala moderada.
- Tinta y crema para fondos y texto, con violeta como acento principal.
- Diagonales, retratos inclinados y profundidad suave.
- Información de entrenamiento y formularios con estructura legible.

## Colors

Tinta y crema proporcionan el contraste principal. Los fondos de tarjetas, campos, separadores y texto secundario se derivan de ambos. El lila aparece puntualmente en el fondo de un retrato.

El violeta identifica acciones, enlaces sobre claro y selecciones. Las superficies violetas llevan texto crema. La etiqueta de temporada de la portada usa dorado con texto tinta como acento puntual. En la liga, los equipos femeninos usan violeta con texto crema y los masculinos dorado con texto tinta. El nombre del equipo o de la categoría sigue visible. Las categorías sin identificación explícita usan una superficie neutra.

## Typography

Cada página tiene un titular principal y cada sección su propio titular. Big Shoulders Display Bold se usa en mayúsculas en toda la jerarquía, con tamaños menores para subsecciones y tarjetas. JetBrains Mono Bold identifica fechas, horarios, cifras, etiquetas y categorías. Barlow se usa en párrafos y controles. Feast of Flesh se reserva para el logotipo escrito y las firmas del club.

La portada usa una sola escala fluida de 38 a 58 px. Los títulos interiores van de 34 a 50 px, las secciones de portada de 29 a 42 px y las de liga y textos legales de 26 a 32 px. Los subtítulos de formulario, entrenamientos y fichas de partido comparten una escala de 22 a 26 px. El cuerpo mantiene 17 px por defecto. En la liga, el día se distingue del resto de la fecha a 26–30 px y la categoría y la hora se leen a 14 px.

Las fuentes se sirven localmente con `font-display: swap`. Las familias Bold cubren los caracteres usados en español, catalán e inglés. Las reservas locales de Arial, Arial Narrow y Roboto ajustan el ancho y las métricas de los titulares mientras se carga la fuente. Las licencias y el método de cálculo están en [la documentación de fuentes](public/fonts/README.md).

## Layout

El contenedor compartido mide `min(100% - 2 * var(--gutter), 79rem)`. Márgenes laterales y distancia entre secciones usan los tokens fluidos `gutter` y `section`. Se alternan fotografías y fondos a todo el ancho con contenido centrado.

La portada superpone el titular sobre la fotografía en escritorio. En móvil la imagen ocupa su propio bloque y el texto se solapa sobre su borde inferior. Club usa dos columnas en proporción .85fr/1.15fr y tres retratos desfasados. Hasta 1000px el texto y los entrenadores se apilan. Hasta 760px los retratos se distribuyen en dos columnas con el tercero centrado debajo. En la cuadrícula de doce columnas de la galería cada vídeo ocupa cuatro y cada foto tres. El segundo vídeo se desplaza 4rem. Las fotos mantienen proporción 4:5 y los vídeos 16:11. Entrenamientos organiza descripción, precio y acción en filas. Contacto distribuye información y formulario en proporción .8fr/1.2fr.

El club se apila a 1000px y el menú compacto se activa a 980px. A 900px se ajustan portada y entrenamientos, a 850px se apila contacto y a 760px se reducen entrenadores y galería a dos columnas. A 720px se apilan cabeceras, portada y detalles de entrenamiento. La cabecera y el pie se compactan a 540px, el formulario pasa a una columna a 520px y las opciones de consulta se apilan a 360px. A partir de 1600px cambia el encuadre de la portada.

La tabla de disponibilidad reserva el 31% a las horas. A 520px o menos, esa columna ocupa el 32% y la tabla gana 1rem de ancho con márgenes de -.5rem. Las celdas mantienen una altura mínima de 2.75rem. La altura de la cabecera se refleja en `scroll-padding-top` y los destinos interactivos añaden `scroll-margin-top: .75rem`.

## Elevation & Depth

La profundidad combina fotografías, degradados tinta sobre la portada, una cinta violeta ligeramente inclinada y retratos con sombra suave. Los controles y el formulario se distinguen mediante el contraste de superficies y bordes.

**The Photo Depth Rule.** El relieve acompaña a la fotografía y al material del club; los formularios conservan superficies claras y estables.

El hero entra durante 550ms con `cubic-bezier(.16, 1, .3, 1)`, opacidad .5→1 y desplazamiento vertical 10px→0. Botones y reproducción cambian de color en 160ms; el botón principal baja 1px al activarse. `prefers-reduced-motion: reduce` elimina animaciones, transiciones y desplazamiento suave, incluida la rotación del indicador de envío.

## Shapes

La acción principal usa un bloque violeta con un corte diagonal de .65rem en la esquina inferior derecha y Big Shoulders Display Bold en mayúsculas. El recorte pertenece al fondo para conservar el contorno de foco. Los campos tienen un radio de 2px y el control de reproducción es circular. La cinta de portada inclina ambos bordes violetas y da margen a las letras para que se lean completas. La firma usa Feast of Flesh de 26 a 48 px y la etiqueta dorada de temporada JetBrains Mono Bold de 16 a 19 px. Los retratos usan marcos claros de .5rem. La galería entra con un recorte diagonal cuando la franja de liga no la precede.

## Components

- **Botones y enlaces.** La acción principal violeta mide al menos 3.25rem. Enlaces, descargas y acciones de entrenamiento miden al menos 2.75rem. Al pasar por encima se oscurece el fondo violeta o se refuerza el subrayado.
- **Navegación.** Fondo tinta, enlaces crema y un enlace violeta para la liga. El menú móvil se abre debajo de la cabecera, enfoca su primer enlace y devuelve el foco al botón al cerrarlo con Escape.
- **Galería.** Las fotos y los carteles se muestran tal como se publicaron en Instagram y conservan sus enlaces originales. El diálogo amplía fotos, carteles y vídeos, admite cierre por teclado y restaura el foco. La animación y el desfase del segundo vídeo se adaptan al dispositivo y a la preferencia de movimiento reducido.
- **Entrenamientos.** Filas separadas por líneas con precios en JetBrains Mono. Las preguntas usan `details` y `summary`.
- **Formulario.** Superficie crema clara, etiquetas visibles y control nativo para opciones y disponibilidad. La selección se refuerza con violeta. Los errores se asocian al campo y el envío comunica su estado.
- **Liga.** El calendario y los resultados usan el color de equipo en la fecha. La clasificación aplica el mismo criterio en los rótulos de las tablas. El estado del encuentro y los resultados se expresan mediante texto.
- **Cinta de liga.** Alterna el mensaje en letras crema rellenas y el nombre de la liga en contorno, con Big Shoulders Display Bold inclinado de 28 a 48 px. El botón permite pausar la cinta. La versión con movimiento reducido presenta un solo mensaje estático.
- **Foco.** Contorno violeta de 3px con separación de 4px. Las superficies violetas y los controles sobre fotografía usan crema en el indicador de foco.

## Do's and Don'ts

### Do:
- **Do** usar imágenes, logotipos y tipografía de marca del club.
- **Do** usar dorado para identificar a los equipos masculinos y mantener visibles los nombres de las categorías.
- **Do** mantener foco visible, etiquetas, estados de envío y reducción de movimiento.
- **Do** comprobar el contenido en español, catalán e inglés y los anclajes bajo la cabecera fija.

### Don't:
- **Don't** convertir todos los bloques en tarjetas planas idénticas: la identidad implementada usa fotografía, diagonales y solapamientos.
- **Don't** usar Feast of Flesh para párrafos, tarifas o campos.
- **Don't** usar Feast of Flesh para contenido traducible con acentos ni quitar tildes para adaptar el texto a la fuente.
- **Don't** copiar la identidad o la composición de BSC.

La implementación vive en `src/styles/global/base.css`, `src/styles/components/` y sus componentes React.
