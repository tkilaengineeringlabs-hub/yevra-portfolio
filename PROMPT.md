# Kairo: portafolio que se arma solo frente a quien lo visita

## Antes de empezar: pregunta

Antes de escribir cualquier código, haz estas preguntas, una por vez y en lenguaje simple (la persona puede no ser programadora):

1. **¿Qué quieres hacer con este sitio?**
   - **Montar la demo tal como es**, para verla funcionando y cambiarla después.
   - **Hacer mi portafolio** (dev, diseñador, freelancer, estudio, consultor) con esta estructura y este armado por los agentes.
   - **Usar solo algunas piezas** (el enjambre de cursores que arma la página, el hero con el nombre gigante y la foto recortada, las tarjetas de proyecto con filtro, el comparador "del boceto al aire", la trayectoria en acordeón) en un sitio que ya tengo.
2. Si es su portafolio: el nombre, qué hace en una frase, para quién trabaja, los números que son reales (años, proyectos, clientes), tres proyectos con nombre, categoría, año y una frase, la trayectoria (cargos y años), las herramientas que usa, el contacto y las redes, y **qué material ya tiene**: una foto suya, capturas de los proyectos y, si existe, el wireframe de uno de ellos. Avisa desde aquí, con claridad, lo que depende de material nuevo:
   - Textos, números, proyectos, trayectoria, herramientas y contacto cambian solo con texto.
   - **La foto del hero es de una persona que no existe.** Para poner la suya: una foto de perfil o de tres cuartos, con el fondo recortado (la guía explica cómo recortarlo gratis). Sin recorte, la foto no queda delante del título como en la demo.
   - **Las pantallas de los proyectos son imágenes generadas por IA, con el texto en portugués.** Lo mejor es la captura real de cada proyecto, en modo oscuro (una pantalla blanca se quema al grabarla con el celular).
   - **El comparador "Del boceto. Al aire." pide el wireframe y la pantalla final del mismo proyecto, con el mismo encuadre.** Sin wireframe, la guía muestra cómo dejar solo la pantalla final.
3. Si son piezas: cuáles, y dónde está el sitio que las va a recibir.
4. Si es la demo o su portafolio: **¿quiere el efecto de los agentes armando la página?** Explícalo en una frase: es la jugada de la demo y llama la atención, pero quien visita un portafolio por primera vez puede encontrar confusa una página que se arma sola. Sin el efecto, el sitio abre ya armado, sin los cursores y sin la barra del pie. Para quitarlo, cambia `var SEM_AGENTES = false` por `true` en el script del `<head>` del `index.html`: es solo esa línea, el resto del código queda igual.

Después, en cualquier camino, **monta primero la demo completa como se describe abajo** y comprueba que funciona: es el camino probado y queda de referencia. Solo entonces aplica la marca o extrae las piezas, siguiendo la sección "Personalizar" de la guía. Termina con una lista corta de lo que todavía es de la demo y de lo que le falta enviar a la persona.

## La demo

Construye el portafolio de **Kairo**, un ingeniero de IA y automatización ficticio que arma agentes, automatizaciones y paneles para pequeñas y medianas empresas. Lee antes la guía del proyecto de esta carpeta (`CLAUDE.md`, o `AGENTS.md` en Codex y otros agentes: arquitectura, design system, reglas del enjambre y del celular, cómo comprobar y cómo personalizar) y mira las imágenes en `arquivos/conceito/`. Son capturas del sitio terminado, ya armado, en `-desktop` (1456 × 840) y `-mobile` (390 de ancho); las secciones altas tienen una segunda captura `-2`: `01-hero`, `02-projetos`, `03-bastidor`, `04-sobre`, `05-trajetoria` y `06-contato`.

**Todo lo que usa el sitio ya viene listo en `arquivos/site/`**: el `index.html`, el `vite.config.js` (con el plugin que arma la página a partir de las secciones), el `package.json` con las versiones fijas y el `package-lock.json`, el código en `src/` (el HTML y el CSS de cada sección, los módulos del enjambre, los tokens), las imágenes en `public/` y, en `fonte/`, la foto original y el script que recorta el fondo. Usa todo eso tal como está: no generes imágenes nuevas, no reescribas los módulos, no cambies versiones de librerías y no "mejores" nada al montar la demo. La demo tiene que salir idéntica. Todo el texto del sitio en español de América Latina, tal como está en ese HTML.

La idea de la página: **el sitio se construye frente a quien lo visita.** Al abrir, la pantalla está vacía, con el símbolo al centro; dieciocho cursores de colores, como colegas en un editor multijugador, llegan por los bordes, rodean el símbolo y se dispersan. Cada uno toma un bloque: arrastra la caja de selección azul con la medida en vivo, deja el esbozo gris, vuelve y aplica el contenido (escribe el texto, enciende el título como neón, revela la foto en blanco y negro y después en color). Algunos ítems salen de una copia arrastrada de otro ya listo, y algunos nacen fuera de lugar y se arrastran hasta encajar, con la línea guía rosa. La barra fija abajo cuenta los agentes y las capas, hace un Tour sola por la página y arma todo de nuevo. Ya armada la página, los cursores forman una fila que da vueltas sueltas por la pantalla.

Nivel de acabado: sitio de premiación. Nada parpadea, nada queda cortado, y quien se desplaza a mitad del armado ve todo cerrarse al instante.

---

## Parte 1 — El sitio

### Marca y tono
- Público del sitio: dueño de empresa y líder de producto que busca a alguien que automatice la operación con IA.
- Tono directo y seguro, sin jerga inventada: frases cortas con el resultado ("Construyo agentes que atienden, venden y cobran solos").
- Tokens (`src/styles/tokens.css`):
  - página `#0b0909` con un grano fino fijo encima;
  - rojo puro en bloque `#e8261c` (botón, punto final cuadrado, play, manija) y `#ff4a3d` en los números y en las palabras en rojo;
  - PORTAFOLIO en un degradado de `#c9241b` a `#4d0e0b`; tarjeta roja de Sobre mí de `#8e1a14` a `#4e0e0b`;
  - texto `#f3eeec`, grises `#b3abaa` y `#807877`, líneas blancas al 9% y al 16%;
  - herramienta de los agentes: selección `#3ea2ff`, etiqueta de medida `#1b8cf2`, línea guía `#ff3e9a`.
- Tipografías (Fontsource, libres): **Anton** (PORTAFOLIO, el nombre, los títulos condensados, los números), **Caveat** variable en 600 ("Hola, soy" y la firma) y **Manrope** variable (texto, rótulos en mayúsculas y los títulos grotescos en 800 con tracking −0.06em).
- Símbolo: un cuadrado negro de esquinas redondeadas con dos bloques rojos en espejo que forman una "Y" con el hueco al centro.

### 01 — Hero (objetivo: `conceito/01-hero`)
- **Nav** de borde a borde con línea abajo: el símbolo y "KAIRO." a la izquierda; Proyectos · Sobre mí · Trayectoria · Contacto al centro (el de la sección en pantalla gana un punto rojo); "Hablemos ↗" a la derecha.
- Arriba, "Ingeniero de IA" en rojo sobre "Automatización · Sistemas"; a la derecha, "● Disponible para nuevos proyectos".
- **PORTAFOLIO** lleno, en el degradado rojo, en todo el ancho entre los márgenes. **La foto recortada** de Kairo de perfil, con luz roja y azul, queda delante del título y se pierde en el negro abajo.
- A la izquierda: "Hola, soy" manuscrito e inclinado, **KAIRO.** gigante en blanco con el punto rojo cuadrado, "Ingeniero de IA & automatización" en rojo, el párrafo, el botón rojo "Ver proyectos ↓" y "Remoto · trabajo con toda Latinoamérica" con el ícono de ubicación.
- A la derecha: el asterisco en un anillo rojo con "Cada tarea repetida. Un agente." y tres números con línea entre ellos (9+ años escribiendo código; 120 proyectos entregados, calificación 4.9 de 5; 26 agentes al aire ahora ↗).
- Abajo, una línea y dos textos: "▶ Ver un caso desde adentro · Agente / WhatsApp" a la izquierda y "Proyectos seleccionados / 2017–2026" a la derecha. El centro queda para la barra de los agentes.

### 02 — Proyectos (objetivo: `conceito/02-projetos`)
- "01 / Proyectos seleccionados", **"Trabajo que funciona solo."** y "Todos los proyectos →".
- Pestañas Todos · Agentes · Automatización · Datos con subrayado rojo (apagan los de fuera sin mover el layout) y una búsqueda por nombre o categoría (quita de la cuadrícula los que no coinciden, con "Borrar la búsqueda").
- Tres tarjetas: la pantalla del proyecto con la etiqueta en la esquina, el número rojo grande, el nombre, la categoría y el año y la flecha ↗. Mostrador Ágil (agentes, 2025), Cobranza Amable (automatización, 2024), Medidor (datos, 2026). Pantallas en modo oscuro.
- "Hecho con / Las herramientas de siempre.": doce logos (Python, TypeScript, Postgres, n8n, Claude, Docker, Supabase, FastAPI, Redis, LangChain, Node.js, WhatsApp API) en una franja que corre despacio, con pausa, flechas y "Ver todas (12) +", que se vuelve cuadrícula con los nombres.

### 03 — Detrás de cámaras (objetivo: `conceito/03-bastidor`)
- "Detrás de cámaras", **"Del boceto. Al aire."** (la segunda línea en rojo), el párrafo y la ficha del proyecto.
- El comparador: el wireframe oscuro a la izquierda y la pantalla final a la derecha, divididos por una manija roja redonda que se arrastra (mouse, toque o flechas del teclado), con las etiquetas "Boceto" y "Al aire".

### 04 — Sobre mí (objetivo: `conceito/04-sobre`)
- "02 / Detrás del código", **"Más que código. Sistemas que trabajan."** y la bio al lado.
- Tres columnas con línea entre ellas: formación y servicios (dos ítems con el año en rojo, las etiquetas y seis íconos de herramientas); "Del diagnóstico al aire" en cinco pasos numerados unidos por una línea roja; y la tarjeta roja con comillas, "Un buen agente es el que olvidas que está funcionando.", la firma manuscrita y "Automaticemos lo que se repite."

### 05 — Trayectoria (objetivo: `conceito/05-trajetoria`)
- "03 / Trayectoria", **"Siempre construyendo. Siempre al aire."** y "Experiencia & hitos".
- La experiencia en acordeón (una abierta a la vez; el año queda en rojo en la abierta; + se vuelve −) y, al lado, "Algunos hitos", **"Al aire. En uso."** y los tres proyectos con flecha.

### 06 — Contacto (objetivo: `conceito/06-contato`)
- "04 / Tu próximo proyecto", **"Cuéntame qué se repite."**, el diagnóstico en un día hábil y "Empezar una conversación" con la flecha en un anillo.
- Los canales en filas con ícono en un anillo rojo: correo, WhatsApp, agenda, GitHub, LinkedIn, dónde.
- Una tarjeta oscura inclinada, "Kairo Sistemas · Replay · **Armada en vivo.**", cuyo play rojo arma la página de nuevo.
- "Cuéntame de tu proyecto" abre un formulario (nombre, correo, qué se repite) que arma el correo. Pie de página con el nombre, la frase y cuatro íconos.

### El enjambre (la jugada de la página)
- **Apertura (~7 s):** la página vacía con el símbolo al centro; los cursores entran por los bordes y rodean el símbolo mientras la barra dice "Escaneando la página…" (es el tiempo en que cargan las tipografías y la foto). Después se dispersan y dibujan el esqueleto del hero, caja por caja; el título se enciende letra por letra; el resto entra escrito, los bloques aparecen y la foto entra en blanco y negro y gana color.
- **Cada sección** se arma cuando su borde superior pasa del 62% de la pantalla, y llegan agentes nuevos por los bordes (de 18 hasta unos 29).
- **Duplicar:** en las listas repetidas (números del hero, tarjetas, etiquetas, pasos, hitos, canales) solo el primer ítem nace desde cero; los otros salen de una copia que un agente arrastra, con el cursor de copiar, hasta su lugar, y el contenido se cambia.
- **Ajustar:** la foto del hero, el título de Proyectos, el comparador, la firma, el título de Trayectoria y la primera línea de Contacto nacen desplazados; un agente los arrastra de regreso y encajan con la línea guía rosa.
- **Pruebas:** con la sección lista, un agente prueba el filtro de los proyectos, arrastra la manija del comparador y abre la segunda experiencia de la trayectoria, y después vuelve. Lo que la persona ya tocó ya no se prueba.
- **Se desplazó a la mitad:** el armado del hero se acelera 5×; lo que sale de la pantalla se cierra al instante; ningún agente vuelve hacia arriba por un pedazo que nadie está viendo.
- **Final:** con el contacto en pantalla, o con la página entera armada, los agentes quietos forman una fila que da vueltas sueltas, en S, ochos y arcos amplios, por encima del texto. La barra muestra "Armada por N agentes en N s".
- **La barra (fija abajo):** los avatares, el número de agentes, las capas con la barra de progreso, **Tour** (se desplaza sola, deteniéndose con cada sección centrada y esperando cada armado), velocidad 1× / 2× / 4× y "armar de nuevo".
- `?pronto` en la URL abre la página ya armada; con movimiento reducido, abre armada y sin agentes. `?reel` (o `?reel=0.75`) baja solo el blanco de las letras y oculta la barra de desplazamiento, para grabar la pantalla con el celular.

### Interacciones
- Hover y foco muestran la **selección del editor** (la línea azul con las cuatro manijas) alrededor de lo que se puede hacer clic; el clic encoge a 0.97; las flechas se mueven 3–4 px. El botón rojo se aclara en el hover; los anillos se llenan de rojo; en las tarjetas la pantalla crece 3.5% y la flecha sube en rojo.
- Hover apagado mientras la página se desplaza con el cursor quieto.

### Celular (390 px)
- Ocho cursores. El hero se vuelve columna (título en el ancho de la pantalla, foto, nombre, texto, botón a todo el ancho, números) en tres armados separados. Las tarjetas de los proyectos se vuelven un riel lateral con encaje. Nav solo con la marca y "Hablemos". Nada se desplaza hacia el lado y los objetivos táctiles miden 44 px.

---

## Parte 2 — Cómo construir (stack)

- **Vite sin framework**: HTML, CSS y JS puros. GSAP 3.15.0, Anton, Caveat y Manrope por Fontsource 5.3.0, Vite 8.3.5. Las versiones están fijas en el `package.json` y en el `package-lock.json`.
- **Móntalo así, en este orden:**
  1. Copia **todo** el contenido de `arquivos/site/` a la raíz del proyecto, manteniendo las carpetas (`index.html`, `vite.config.js`, `package.json`, `package-lock.json`, `.gitignore`, `src/`, `public/`, `fonte/`). Copia, no reescribas: el enjambre tiene mil líneas ajustadas una por una. No copies `arquivos/conceito/` ni `arquivos/receitas/` al sitio (son las capturas de referencia y las recetas de las imágenes).
  2. Ejecuta `npm ci` (instala exactamente las versiones del `package-lock.json`). Si `npm ci` falla, usa `npm install` sin cambiar ninguna versión.
  3. Ejecuta `npm run build` (tiene que pasar sin errores).
  4. Ejecuta `npm run dev` y abre `http://localhost:5300`. Si el puerto está ocupado, usa `npx vite --port 5301`. Para abrirlo en el celular, en la misma red Wi-Fi, `npm run dev -- --host` y la dirección de red que muestre Vite.
- El `index.html` solo tiene las marcas `<!-- @secao nombre -->`: el plugin del `vite.config.js` cambia cada una por el contenido de `src/sections/<nombre>.html`, en el dev y en el build. No pegues las secciones a mano en el `index.html`.
- **Compara con las capturas de `arquivos/conceito/`** con `?pronto` en la URL (la página ya armada), en la pantalla de 1456 × 840 y en la de 390 × 844. Después, sin `?pronto`: la apertura con el símbolo, el armado del hero en ~7 s y el Tour hasta el final. Consola sin errores, nada desplazándose hacia el lado en el celular. Si algo no coincide, el error está en la copia (archivo faltante o alterado), no en el código: compara con `arquivos/site/`.
- `fonte/` no entra en el sitio (Vite no usa la carpeta): es la foto original y el script que recorta el fondo, usados solo en la sección "Personalizar" de la guía.
- Al final: `npm run build` genera el `dist/`, que se sube a cualquier hosting estático (Vercel, Netlify, Hostinger).
