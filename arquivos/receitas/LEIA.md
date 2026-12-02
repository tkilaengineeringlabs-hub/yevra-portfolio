# Recetas de las imágenes de Kairo

Todas las imágenes de la demo se generaron con IA a partir de estos prompts. Sirven para rehacer una imagen con el
mismo estilo o adaptarla a tu marca. Sirve cualquier generador de imágenes que acepte una imagen de referencia (ChatGPT,
Gemini, Midjourney, Ideogram...). Costo: el de una imagen por receta, por lo general dentro del plan del generador.

## Orden
1. **Retrato** (`retrato.prompt.txt`): el retrato de perfil del hero, con luz roja y azul sobre fondo negro liso.
   El prompt habla de "the same man as in the reference photo": adjunta una foto tuya de frente como referencia, o usa
   una foto real tuya tomada con la misma luz. Después, recorta el fondo (`fonte/recorta.swift` en Mac, o cualquier
   removedor de fondo) y guárdala como WebP con transparencia, 900 px de ancho, en `public/img/kairo-perfil.webp`.
2. **Pantallas de los proyectos** (`tela-projeto-*.prompt.txt`): tres capturas de producto en modo oscuro, 16:10. Modo
   oscuro a propósito: una pantalla blanca se quema cuando alguien graba el sitio con el celular. Lo mejor, cuando
   existe, es la captura real de tu proyecto (también 16:10, modo oscuro). Guárdalas en `public/img/proj-*.webp`,
   1280 × 800.
3. **Wireframe** (`wireframe.prompt.txt`): el boceto del primer proyecto, para el comparador "Del boceto. Al aire.".
   Adjunta la pantalla final como referencia: el wireframe tiene que tener exactamente el mismo encuadre; si no, la
   manija del comparador muestra las dos mitades desalineadas. Si tienes el wireframe real (Figma, papel), úsalo.

## Sin generar nada
- Sin retrato nuevo: mantén el de la demo mientras no tengas el tuyo (es una persona que no existe; cámbialo antes de
  publicar).
- Sin pantallas nuevas: toma capturas de las páginas de tus proyectos en 1600 × 1000 en modo oscuro.
- Sin wireframe: la guía explica cómo quitar el comparador y dejar solo la pantalla final.
