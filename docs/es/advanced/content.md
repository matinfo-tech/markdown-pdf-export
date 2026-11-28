# Contenido {#content}

Para quien escribe matemáticas o diagramas, quiere un índice o se pregunta cómo se tratan los emoji y los saltos de línea.

Cada función descrita a continuación se activa en su [archivo de ajustes](/es/advanced/settings-file), en el
[front matter](/es/advanced/per-document) de un documento bajo `pdf:`, o para una sola exportación con una opción de la línea de comandos.

## Matemáticas {#maths}

```json
{ "math": true }
```

O `math: true` bajo `pdf:` en el front matter, o `--math` para una sola exportación. Después escriba LaTeX entre
signos de dólar:

```markdown
The area of a circle is $A = \pi r^2$.

$$
\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}
$$
```

`$...$` son matemáticas en línea, `$$...$$` es un bloque centrado. Las fórmulas se dibujan con
[KaTeX](https://katex.org/docs/supported); sus fuentes se incrustan en el PDF.

`math_options` define atajos (`macros`) y lo que ocurre ante un error de LaTeX. De forma predeterminada, el
error se imprime en rojo y la exportación continúa; `throw_on_error` la detiene en su lugar.

```json
{
  "math": true,
  "math_options": {
    "macros": { "\\RR": "\\mathbb{R}", "\\eps": "\\varepsilon" },
    "throw_on_error": false,
    "error_color": "#cc0000"
  }
}
```

En JSON, cada barra invertida se escribe dos veces.

## Índice {#table-of-contents}

```json
{
  "toc": true,
  "toc_options": { "level": [2, 3], "list_type": "ol" }
}
```

Después ponga `[[toc]]` en una línea propia donde deba ir la lista:

```markdown
# Annual report

[[toc]]

## Introduction
## Results
### By region
```

El índice enlaza con cada título y va seguido de un salto de página. `toc_options` es
opcional: lo predeterminado son los niveles 1 a 3 como lista con viñetas (`"ul"`); `"ol"` numera las entradas.

## Enlaces a los títulos {#links-to-headings}

Cada título recibe un id, así que puede enlazar con él dentro del PDF:

```markdown
See [the results](#results) and [regional figures](#by-region).
```

El id es el texto del título en minúsculas, sin signos de puntuación y con los espacios sustituidos por guiones:
`## Q3: Next steps` se convierte en `#q3-next-steps`. Las letras acentuadas se conservan. Los títulos repetidos reciben
`-1`, `-2`: `#notes`, `#notes-1`, `#notes-2`.

Para desactivar los ids, defina `"heading_anchors": false` (o use `--no-heading-anchors`). El
índice (`toc`) los necesita y los vuelve a activar.

## Emoji {#emoji}

Los códigos cortos de emoji están activados de forma predeterminada: `:tada:` imprime el emoji del cañón de confeti, dibujado con la fuente de emoji
del ordenador. Los emoji escritos directamente también funcionan. Defina `"emoji": false` para imprimir los códigos cortos como
texto normal.

## Diagramas {#diagrams}

Un bloque de código marcado `mermaid` se dibuja como diagrama [Mermaid](https://mermaid.js.org/intro/):
diagramas de flujo, diagramas de secuencia, diagramas de Gantt, diagramas de clases y de estados, gráficos circulares y los demás.

````markdown
```mermaid
flowchart LR
  A[Draft] --> B{Reviewed?}
  B -->|yes| C[Publish]
  B -->|no| A
```
````

Los diagramas están activados de forma predeterminada y se dibujan sin conexión, como gráficos vectoriales que siguen nítidos al ampliarlos. Un
diagrama más ancho que la página se reduce para que quepa, y un diagrama nunca se divide entre dos páginas.

Si un diagrama tiene un error, se imprime como bloque de código en su lugar y la exportación continúa. La
línea de comandos muestra el error; los asistentes lo reciben en `diagram_errors`. Para imprimir todos los bloques `mermaid`
como código, defina `"mermaid": false` (o use `--no-mermaid`).

## Listas de tareas, notas al pie y avisos {#task-lists-footnotes-and-alerts}

Siguen la sintaxis de GitHub y están siempre activadas.

```markdown
- [x] Draft written
- [ ] Reviewed

The figures are provisional.[^1]

[^1]: Final numbers come out in March.

> [!WARNING]
> Back up your data before upgrading.
```

- Las **listas de tareas** se imprimen como casillas marcadas o vacías.
- Las **notas al pie** se numeran por orden de uso y se reúnen al final del documento, con un enlace
  de vuelta al lugar donde se citó cada una.
- Los **avisos** son `[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]` y `[!CAUTION]`. La marca debe
  estar sola en la primera línea de la cita, como en GitHub; cualquier otra cosa sigue siendo una cita normal.

## Saltos de línea {#line-breaks}

De forma predeterminada, Markdown une las líneas de un párrafo. Para terminar una línea, acábela con dos espacios o una
barra invertida. Para que cada línea nueva sea un salto de línea, como en un mensaje de chat, defina `"breaks": true`.

## Otros detalles de Markdown {#other-markdown-details}

- El HTML dentro del Markdown se conserva, así que `<div>`, `<br>` o `<sup>` funcionan, salvo las pocas etiquetas
  indicadas en [HTML sin procesar y seguridad](#raw-html-and-safety). Úselo donde Markdown no tiene sintaxis:
  `H<sub>2</sub>O`, `x<sup>2</sup>`, `<mark>highlighted</mark>`, o
  `<img src="chart.png" width="300">` para una imagen de un tamaño fijo.
- Las direcciones web sueltas se convierten en enlaces.
- Las comillas rectas se convierten en comillas tipográficas, y `--` y `...` se convierten en rayas y puntos suspensivos.
- Las imágenes del documento son relativas al archivo Markdown.
- Los bloques de código se colorean cuando indican un lenguaje; vea [Estilos, fuentes y código](/es/advanced/styling#code-colours).

## HTML sin procesar y seguridad {#raw-html-and-safety}

Un archivo Markdown no siempre lo escribe usted: puede venir de un proyecto clonado, de una descarga o de un
asistente. Para que un documento no pueda ejecutar código ni leer archivos mientras se imprime, el HTML sin procesar se
filtra de forma predeterminada (`"sanitize": "safe"`):

- `<script>`, `<iframe>`, `<object>`, `<applet>`, `<frameset>`, `<noembed>` y `<noframes>` se
  eliminan junto con su contenido.
- `<embed>`, `<frame>`, `<meta>`, `<base>`, `<link>`, `<form>`, `<title>`, `<textarea>`, `<xmp>` y
  `<plaintext>` se muestran como texto.
- Los manejadores de eventos como `onclick` u `onerror` no hacen nada, y los enlaces `javascript:`, `vbscript:` y
  `data:` (salvo `data:image/...`) se convierten en `#`.
- La página se imprime con JavaScript desactivado y una Content Security Policy que bloquea
  scripts, marcos y complementos.

Todo lo demás se conserva: `<div>`, `<span>`, `<img>`, `<sup>`, `<br>`, los saltos de página, `style=""` en línea
y los bloques `<style>`. Los bloques de código nunca se modifican. Cuando se elimina algo, la línea de comandos
lo indica, y la herramienta del asistente lo muestra en `removed_html`.

Para documentos de confianza que necesitan el comportamiento anterior, desactive el filtro en un archivo de ajustes
(sus ajustes de usuario o el `.markdown-pdf.json` del proyecto):

```json
{ "sanitize": "none" }
```

o para una sola exportación desde la línea de comandos: `--sanitize none`. Ni el front matter ni la herramienta del asistente
pueden desactivarlo, así que un documento o una petición no pueden desbloquearse a sí mismos.
