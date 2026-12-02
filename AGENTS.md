# Guía del proyecto — Kairo

(Guárdala como `CLAUDE.md` en la raíz del proyecto si usas Claude Code, o como `AGENTS.md` si usas Codex, Cursor u otro agente. El contenido es el mismo.)

Portafolio de Kairo, un ingeniero de IA y automatización ficticio. Vite sin framework, GSAP, Anton, Caveat y Manrope por Fontsource. **El sitio se arma frente a quien lo visita:** un enjambre de cursores de colores, como colegas en un editor multijugador, dibuja cada bloque (caja azul con la medida → esbozo gris → contenido), copia ítems de lista, arrastra elementos hasta que encajan y prueba los componentes. El contenido es HTML de verdad desde el principio (bueno para el SEO y para cambiar texto sin tocar el motion): el enjambre solo lee los atributos. El estándar es el de un sitio de premiación: si una animación parece "ok", todavía no está lista.

## Arquitectura
- **Una sección por archivo.** El `index.html` solo tiene las marcas `<!-- @secao nombre -->`; el plugin `secoes` del `vite.config.js` cambia cada una por el contenido de `src/sections/<nombre>.html`, en el dev y en el build. Secciones: `icones` (el sprite: logos de las herramientas `i-*`, de Simple Icons, licencia CC0, e íconos de interfaz `u-*`, usados con `<use href="#...">`), `nav`, `hero`, `projetos` (incluye la franja de las herramientas y el detrás de cámaras con el comparador), `sobre`, `trajetoria`, `contato` y `barra`. El CSS de cada una se importa en `src/main.js`.
- **Dos escalas** (`src/styles/tokens.css`):
  - el hero está en la escala de escena, `--u`: 1 px en un cuadro de 1440 × 900, que cabe entero en la primera pantalla (en pantalla ancha y baja no encoge por debajo del 80% de lo que pide el ancho);
  - las otras secciones están en la escala de sitio, `--su`: 1 px a partir de 1280 de ancho, que solo encoge por debajo de eso (en el celular, la base es 390). Contenedor de 1280. Los tamaños salen de los tokens (`--s-h2` 64, `--s-h2-grot` 48, `--s-fecho` 80, `--s-corpo` 18...), nunca de px sueltos.
- **El enjambre** (`src/motion/`), guiado solo por atributos en el HTML:
  - `data-camada` marca cada bloque que los agentes arman: `quadro` (un fondo entero; se enciende después del título), `titulo` (se enciende letra por letra, como neón), `texto` (escrito letra por letra), `bloco` (caja que aparece; si tiene capas dentro, solo su fondo y su borde) y `foto` (entra en blanco y negro y gana color).
  - `data-montagem` agrupa las capas en un armado, que empieza cuando su borde superior pasa del 62% de la pantalla; `data-parte` divide el hero en tres armados en el celular; `data-reforco="N"` trae N agentes nuevos cuando empieza la sección.
  - `data-duplica` en una lista: el primer hijo nace desde cero; cada uno de los otros sale de una copia arrastrada de un ítem listo, y el contenido se cambia. `data-ajusta="dx,dy"`: el elemento nace desplazado (la mitad en el celular) y un agente lo arrastra de regreso, con la línea guía. Solo en capas sin capas dentro.
  - `data-teste="1,0"` en un grupo de botones: después de armado, un agente hace clic en el botón 1 y vuelve al 0; `data-teste="arraste"` en el comparador: el agente arrastra la manija. `data-tocado` (se pone cuando la persona lo toca) cancela la prueba.
  - `data-fecho` en la última sección y `data-alvo` dentro de ella: con ella en pantalla (o con la página entera armada), los agentes forman la fila que da vueltas.
  - Módulos: `enxame.js` (la fila de tareas, la vida de cada agente, apertura, duplicar, ajustar, pruebas, Tour, fila del final), `agentes.js` (los cursores, los colores, el movimiento en curva), `caixas.js` (la selección con la medida y el esbozo), `digita.js` (texto letra por letra en `<x-l>`, que ninguna regla de `span` afecta), `barra.js` (la barra de abajo), `interface.js` (filtro y búsqueda, franja de las herramientas, comparador, acordeón, formulario, replay), `nav.js` (el punto de la sección en pantalla, el hover apagado mientras se desplaza).
  - El `<script>` del `index.html` decide `monta` o `pronto` (`?pronto`, movimiento reducido, o el motion no cargó en 5 s) y lee el `?reel`. `src/estilo.js` y el `<style>` del `index.html` ocultan el body hasta que llega el CSS en el dev.
- **Imágenes** en `public/img/` (WebP): `kairo-perfil.webp` (el retrato recortado, con alfa, 900 × 1140), `proj-balcao`, `proj-cobranca`, `proj-custo` (las pantallas de los proyectos, 1280 × 800, modo oscuro) y `wire-balcao` (el wireframe de la primera, con el mismo encuadre). `public/favicon.svg` es el símbolo.

## Design system
- Tokens en `src/styles/tokens.css`, nunca colores sueltos en el CSS de las secciones: `--pagina #0b0909`; `--vermelho #e8261c` (bloques) y `--vermelho-texto #ff4a3d` (números y palabras); `--titulo-topo` y `--titulo-pe` (el degradado de PORTAFOLIO); `--card-topo` y `--card-pe`; `--texto`, `--texto-2`, `--texto-3`; `--branco` (letra sobre rojo); `--fio`, `--fio-forte`; la herramienta de los agentes (`--sel`, `--sel-etiqueta`, `--marcador`, `--marcador-grande`, `--marcador-quadro`).
- **Tipografías:** Anton (PORTAFOLIO, el nombre, `.titulo-cond`, los números), Caveat variable 600 (el saludo y la firma) y Manrope variable (el resto; `.titulo-grot` en 800, tracking −0.06em). Solo por Fontsource, importadas en `src/main.js`.
- **Piezas comunes** (`src/styles/secao.css`): `.secao__rotulo` ("01 / ..."), `.titulo-cond` y `.titulo-grot`, `.vermelho`, `.pq` (el punto final cuadrado rojo), `.link-seta`, `.abas`/`.aba`, `.tags`, `.anel` (ícono en un anillo rojo). Hover y foco en el lenguaje de los agentes: `.sel` dibuja la selección del editor alrededor de lo que se puede hacer clic.

## Reglas de motion
- El enjambre usa solo GSAP (`gsap.globalTimeline.timeScale` es la velocidad 1×/2×/4× de la barra). Nada queda atado al scroll, sin pin.
- Toda pieza nueva que deba armarse lleva `data-camada` del tipo correcto; una lista nueva que se repite lleva `data-duplica`. Una pieza sin `data-camada` aparece desde el principio (por eso las líneas de las filas de números y del pie del hero tienen regla propia en `enxame.css`).
- Un elemento que se transforma en el ajuste (`data-ajusta`) no puede ser `inline`: usa `inline-block` o bloque.
- Texto dentro de un botón o enlace `flex` con `gap`: envuelve el texto en un `<span>`; si no, cada letra escrita se vuelve un ítem y sale espaciada.
- Una pantalla blanca se quema cuando alguien graba el sitio con el celular: pantallas de proyecto en modo oscuro.
- `prefers-reduced-motion`: la página abre armada, sin agentes y sin barra.
- El título PORTAFOLIO cabe entre los márgenes con el divisor 4.4 del `font` de `.hero__titulo` en `hero.css` (en computadora y en el celular). Si cambias la palabra, ajusta ese divisor para que la palabra nueva llene el ancho sin cortarse.

## Celular (reglas que nunca se rompen)
El corte está en 760 px. Ocho cursores; el hero se vuelve columna en tres armados (`data-parte`); las tarjetas de los proyectos se vuelven un riel lateral con encaje; la franja de las herramientas se encoge. Al personalizar, estas reglas siguen valiendo:
1. **Nada se desplaza hacia el lado**, en ninguna altura y en ningún momento del armado. `main { overflow-x: clip }` contiene los desplazamientos de los agentes; un riel lateral a propósito queda dentro de su propio contenedor con `overflow-x: auto`.
2. **El script nunca pelea con el dedo.** Scroll nativo; el Tour se detiene con cualquier toque.
3. **Imágenes ligeras:** WebP, pantallas de 1280 de ancho, retrato de 900.
4. Títulos en máximo dos líneas, objetivos táctiles de 44 px, campos con tipografía de 16 px.

## Cómo comprobar
1. `npm run dev` (puerto 5300); revisar a 1456 × 840 y a 390 × 844, en Chrome y en Safari. Para el celular de verdad, `npm run dev -- --host`.
2. Con `?pronto`: cada sección igual a la captura de `arquivos/conceito/` (o al nuevo diseño, después de personalizar).
3. Sin `?pronto`: la apertura con el símbolo y los cursores, el hero armado en ~7 s, la foto y los títulos encajando con la línea guía, los números saliendo de copias.
4. **Tour** en la barra: se desplaza sola, se detiene en cada sección, espera cada armado y termina con "Armada por N agentes en N s" y la fila dando vueltas. Velocidad 2× y 4×; "armar de nuevo" vuelve al principio.
5. Desplazarse rápido a mitad del armado: todo se cierra al instante, ningún cursor sube por lo que ya pasó.
6. Filtro y búsqueda de los proyectos, franja de las herramientas (pausa, flechas, ver todas), comparador (arrastrar y flechas), acordeón, formulario, el play de la tarjeta de replay.
7. Celular: nada se desplaza hacia el lado en ninguna altura, el riel de las tarjetas encaja. Movimiento reducido; Tab con foco visible; consola sin errores; `npm run build` pasa.

## Personalizar

El sitio llega como la demo de Kairo, una persona inventada. Esta sección vale siempre que la persona pida un cambio, hoy o dentro de meses: cambiar el nombre, un texto, un proyecto, la foto, o llevar una pieza a otro sitio.

### Antes de tocar
- Si todavía no sabes el objetivo, pregunta cuál de estos es (una pregunta por vez, en lenguaje simple):
  1. **Ver la demo funcionando** tal como está, para cambiarla después.
  2. **Mi portafolio**, con esta estructura y este armado.
  3. **Solo algunas piezas** (el enjambre, el hero, las tarjetas, el comparador, la trayectoria) para un sitio que ya existe.
- Para el camino 2, pregunta lo que todavía no sabes: nombre, qué hace en una frase, para quién, los números reales, tres proyectos (nombre, categoría, año, una frase, enlace), la trayectoria, las herramientas, el contacto y las redes, y **qué material ya tiene** (foto, capturas de los proyectos, un wireframe). No pidas todo de una vez.
- Para el camino 3, pregunta qué piezas y dónde está el sitio de destino. Lee el código del destino antes. El enjambre funciona en cualquier HTML: copia `src/motion/` (menos `interface.js`, que es de esta página), `src/styles/enxame.css` y los tokens de la herramienta, marca los bloques con `data-camada` y los armados con `data-montagem`, y llama `enxame(barra())` como en `src/main.js`. En React o Next, ejecuta el enjambre en un `useEffect` después de que el contenido esté en la página.
- Di con claridad, sin rodeos: **la foto es de una persona que no existe**, **las pantallas de los proyectos son imágenes generadas (con el texto en portugués)** y **el wireframe solo sirve para el primer proyecto de la demo**.

### Qué cambia y dónde
| qué | dónde | ¿necesita material nuevo? |
|---|---|---|
| Nombre, `<title>` y `description` | `index.html`; "KAIRO" en `nav.html`, `hero.html` (el `h1`), `contato.html` (pie de página y tarjeta de replay) | no |
| Símbolo y favicon | el `<path>` en `nav.html` **y** en el `innerHTML` del logo de la apertura en `src/motion/enxame.js` (función `intro`); `public/favicon.svg` | el SVG de la marca, si existe |
| PORTAFOLIO, rol, estado, saludo, cargo, texto, botón, ubicación | `src/sections/hero.html` (si la palabra de PORTAFOLIO cambia de largo, el divisor en `hero.css`) | no |
| Números del hero | `hero.html` (`.hero__numeros`) | no, pero solo números reales |
| Foto del hero | `public/img/kairo-perfil.webp` (con alfa) y los `width`/`height` del `<img>` en `hero.html` | sí: la foto de la persona, recortada (abajo) |
| Proyectos | `src/sections/projetos.html`: imagen, `alt`, etiqueta, número, nombre, categoría/año, `data-tipo` (la pestaña que lo muestra) y `data-busca` (palabras de la búsqueda); las pestañas en `.filtro` | sí: las capturas de los proyectos (abajo) |
| Herramientas | los `<li>` de la `.ferramentas__trilho` en `projetos.html`, el "Ver todas (N)" y el texto en `src/motion/interface.js`; logos nuevos como `<symbol id="i-...">` en `icones.html` (Simple Icons, CC0) | no |
| Comparador (detrás de cámaras) | la segunda `<section>` de `projetos.html`; imágenes `proj-balcao.webp` y `wire-balcao.webp` | sí: el wireframe y la pantalla final del mismo proyecto (abajo) |
| Sobre mí | `src/sections/sobre.html` (bio, formación, etiquetas, íconos, pasos, frase y firma de la tarjeta) | no |
| Trayectoria | `src/sections/trajetoria.html` (cada ítem: año, cargo, empresa y el texto en el `sanfona__corpo`; los hitos) | no |
| Contacto, canales, formulario, pie de página | `src/sections/contato.html`; el correo del formulario también en `src/motion/interface.js` (`formulario`) | no |
| Colores y tipografías | `src/styles/tokens.css`; tipografías en `src/main.js`, en el `package.json` y en los `document.fonts.load` de la función `carregado` en `enxame.js` | no |
| Sin el efecto de los agentes | `var SEM_AGENTES = true` en el script del `<head>` del `index.html` (el sitio abre armado, sin cursores y sin la barra, y la tarjeta del replay en el contacto pasa a hablar del sitio a la medida) | no |
| Quitar una sección | la marca en el `index.html`, el import del CSS en `src/main.js` y su enlace en la nav | no |

### Material de la persona
Para cada pieza visual, ofrece estos caminos, del más simple al más trabajoso, y deja que la persona elija:

**La foto del hero** (es la que queda delante de PORTAFOLIO)
1. **Una foto suya, recortada** (lo mejor): de perfil o de tres cuartos, mirando a la izquierda, cabeza y hombros, fondo liso. En Mac, `swift fonte/recorta.swift fonte/foto.png fonte/foto-recorte.png` recorta el fondo gratis (macOS 14 o más reciente); fuera de Mac, cualquier removedor de fondo. Convierte a WebP con alfa, 900 px de ancho (`cwebp -resize 900 0 fonte/foto-recorte.png -o public/img/kairo-perfil.webp`, o el convertidor que tengas), y ajusta los `width`/`height` del `<img>` a la nueva proporción.
2. **Generar con el mismo estilo** con `arquivos/receitas/retrato.prompt.txt`, adjuntando una foto suya de frente como referencia, y recortar como arriba.
3. **Todavía sin foto:** mantener la de la demo y dejarla como pendiente. Una persona que no existe no se queda en un portafolio publicado.

**Las pantallas de los proyectos**
1. **La captura real** de cada proyecto, en modo oscuro, 16:10 (tómala en 1600 × 1000 y guárdala como WebP 1280 × 800). Si el proyecto solo existe en claro, avisa que se quema al grabarlo con el celular y prefiere un tramo oscuro de él.
2. **Generar** con las recetas `tela-projeto-*.prompt.txt`, cambiando el producto y los textos (ya vienen con los textos de la demo en español).
3. Más o menos de tres proyectos: la cuadrícula es de tres columnas; con dos, cambia el `grid-template-columns` en `projetos.css`; con seis, se parte en dos filas sola. La primera tarjeta nace desde cero y las otras son copias (`data-duplica`).

**El comparador "Del boceto. Al aire."**
1. **El wireframe real y la pantalla final** del mismo proyecto, con el mismo encuadre (superpón las dos y comprueba que las cajas coinciden), en modo oscuro.
2. **Generar el wireframe** a partir de la pantalla final con `arquivos/receitas/wireframe.prompt.txt`, adjuntando la pantalla como referencia.
3. **Sin wireframe:** quita la segunda `<section>` de `projetos.html` y el enlace "Ver un caso desde adentro" del pie del hero (`hero.html`).

### Reglas al cambiar
- Toda pieza nueva lleva `data-camada`; una lista repetida, `data-duplica`; nada de copiar un bloque sin los atributos (aparece antes del armado).
- Nada de número, calificación, cliente, proyecto o testimonio inventado como si fuera de la persona: lo que no informó queda `[completar]` y entra en la lista del final. "120 proyectos", "calificación 4.9" y "26 agentes al aire" solo se quedan si son reales.
- Nada de ciudad si la persona no quiere; "Remoto" es una salida honesta.
- Después de cada cambio, vuelve a correr el "Cómo comprobar" (con y sin `?pronto`, y el Tour) y, al final, lista para la persona lo que todavía es de la demo (foto, pantallas, wireframe, números, textos) y lo que le falta enviar.
