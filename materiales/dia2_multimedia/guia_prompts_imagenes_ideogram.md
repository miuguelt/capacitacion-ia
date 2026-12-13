# Guía de Prompts Multimedia — Día 2: Imágenes, Consistencia y Video

En esta jornada los participantes aprenderán a producir piezas visuales de nivel profesional, cuidando especialmente la legibilidad tipográfica en español, la coherencia de estilo y la estructura de resultados esperados.

---

## 1. Reglas de Oro para Texto en Imágenes (Gemini o Ideogram)

Los modelos actuales, como el generador de imágenes integrado en Gemini (familia Nano Banana) o Ideogram, ya escriben texto legible. Para obtenerlo a la primera:

* Escribe entre **comillas dobles** las palabras que deben aparecer en la imagen.
* Revisa siempre tildes, eñes, cifras y textos pequeños: ahí siguen apareciendo errores.
* Si algo falla, no generes todo de nuevo: pide la corrección puntual («Cambia solo el título por "AULA DE INNOVACIÓN"»).

### Posibilidad 1: Cartel de Laboratorio Tecnológico con Texto Nítido en Español
* **Prompt Maestro:**
```text
Un afiche minimalista y moderno para un aula de tecnología educativa. En la parte superior, texto en letras grandes y legibles que dice "AULA DE INNOVACIÓN". En el centro, una ilustración vectorial limpia de un portátil abierto con hologramas de circuitos flotando suavemente. Paleta de colores: verde salvia (#2D5A4C), blanco marfil y detalles en bronce suave. Estilo ilustración editorial, limpio, sin saturación excesiva, fondo despejado, alta resolución.
```
* **Resultado Esperado Observable:** Afiche con orientación vertical (o 16:9), tipografía en español sin caracteres extraños ni letras fundidas, paleta de serenidad coherente y espacio negativo limpio para incluir logos institucionales.

### Posibilidad 2: Credencial o Carné de Participante con QR
* **Prompt Maestro:**
```text
Diseño de credencial moderna de conferencia sobre Inteligencia Artificial. En la cabecera texto tipográfico exacto que dice "CERTIFICACIÓN IA". Fondo con gradiente sutil de azul pizarra a gris perla. Espacio delimitado para fotografía, código QR nítido en la esquina inferior derecha. Estilo diseño gráfico corporativo plano, líneas precisas, tipografía geométrica sin remates.
```
* **Resultado Esperado Observable:** Carné horizontal con caja de foto proporcionada, tipografía nítida y área de código bidimensional cuadrada y sin aberraciones.

---

## 2. Cómo Mantener la Consistencia de Estilo en Series Visuales

Para que una serie de diapositivas o una historieta mantenga la misma identidad:

1. **Usa un ancla estilística fija al final de cada prompt:**
   `"Estilo ilustración editorial moderna, paleta biofílica verde salvia y lino, iluminación difusa suave, líneas definidas, proporciones 16:9, sin grano digital."`
2. **Usa una descripción constante del personaje principal:**
   `"Una instructora colombiana de 35 años, cabello castaño recogido en coleta, gafas redondas de marco carey, vestida con chaleco institucional azul oscuro..."`

---

## 3. Prompts para Animación y Video Corto (Gemini u otra herramienta autorizada: Runway, Kling)

Al animar una imagen estática previamente generada:

* **Prompt de Animación Controlada:**
```text
Cámara en movimiento lento de acercamiento (slow zoom in). La pantalla del computador portátil se ilumina suavemente con pulsos de luz cálida. Los elementos holográficos rotan con un movimiento fluido de 360 grados. Ambiente sereno, cinematográfico, velocidad suave y constante.
```
* **Resultado Esperado en Video:** Clip de 4 a 5 segundos con movimiento de cámara suave (sin saltos bruscos), deformaciones faciales nulas y transiciones limpias.

---

## 4. Contenido Sintético Responsable

Antes de publicar cualquier pieza hecha con IA:

1. **Verifica:** en Gemini puedes subir una imagen y preguntar si fue creada con IA de Google; la respuesta se basa en la marca de agua invisible SynthID. Si no aparece la marca, eso no prueba que la imagen sea real: busca la fuente original.
2. **Etiqueta:** indica qué partes se hicieron con IA («Imagen generada con IA», «Voz sintética»).
3. **Pide permiso:** no uses la voz, el rostro ni el nombre de una persona real sin su autorización por escrito. En Colombia, la Ley 2502 de 2025 agrava las penas por suplantar a alguien usando IA.
