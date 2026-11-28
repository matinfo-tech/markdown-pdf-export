# Estilos {#styling}

Para quien quiere cambiar el aspecto del cuerpo del documento: estilo de página, fuentes, colores del código, su propio CSS y saltos de página.

El cambio más rápido, en su [archivo de ajustes](/es/advanced/settings-file):

```json
{
  "look": "report",
  "font": "serif",
  "heading_font": "geometric",
  "highlight_style": "atom-one-light.css"
}
```

## Estilos de página {#page-styles}

`look` elige un estilo listo para usar para todo el documento:

| Valor | Descripción |
|---|---|
| `clean` | Predeterminado. Estilo GitHub, neutro. |
| `report` | Títulos con serifa, línea marcada bajo el título. Informes de empresa. |
| `academic` | Cuerpo con serifa, justificado, color mínimo, márgenes de 25 mm, código en blanco y negro. |
| `compact` | Denso y pequeño, márgenes de 10 mm. Más texto por página. |
| `technical` | Bloques de código enmarcados, acentos azules, colores del código Atom One light. |

Un estilo de página es una hoja de estilos más algunos ajustes. Las claves que escriba junto a él tienen prioridad, así que
`"look": "academic", "margin": {"top": "20mm"}` mantiene el estilo académico con un margen superior más pequeño.

### Color del tema {#theme-colour}

`report` y `technical` tienen un color de acento. `accent_color` lo sustituye:

```json
{
  "look": "technical",
  "accent_color": "#2e7d32"
}
```

| Estilo | Qué cambia |
|---|---|
| `technical` | la línea bajo el título, los títulos de sección, la barra junto a los bloques de código, el código en línea y las cabeceras de tabla (un tono claro) |
| `report` | la línea bajo el título, la barra junto a las citas |

El valor es `#rgb` o `#rrggbb`. Los demás estilos no tienen acento y lo ignoran. En su propio CSS,
`var(--accent)`, `var(--accent-strong)` (más oscuro) y `var(--accent-soft)` (tono claro) dan los
mismos colores.

## Fuentes {#fonts}

| Clave | Define |
|---|---|
| `font` | la fuente del texto, a partir de un nombre de preajuste |
| `heading_font` | la fuente de los títulos (h1 a h6), a partir de un nombre de preajuste |
| `font_family` | la fuente del texto, como lista de fuentes CSS |
| `heading_font_family` | la fuente de los títulos, como lista de fuentes CSS |

Los nombres de preajuste son `sans`, `serif`, `book`, `humanist`, `geometric`, `office`, `mono` y `system` (vea
[Archivo de ajustes](/es/advanced/settings-file)). Para cualquier otra fuente:

```json
{
  "font_family": "\"Source Sans 3\", \"Segoe UI\", Arial, sans-serif",
  "heading_font_family": "Georgia, serif"
}
```

La fuente debe estar instalada en el ordenador que genera el PDF. Ponga una fuente común al final como
alternativa. Una fuente que usted elija siempre tiene prioridad sobre la fuente del estilo de página.

`office` necesita Aptos o Calibri instaladas como fuentes normales. En Windows, Calibri siempre lo está; Aptos viene
con las versiones recientes de Office. En un Mac, Office guarda sus fuentes para sí mismo, así que el PDF recurre a Segoe UI o
Arial salvo que instale los archivos de la fuente. En Linux, la fuente libre Carlito tiene los mismos anchos que
Calibri.

El encabezado y el pie de página usan la fuente del texto salvo que defina `font_family` en ellos.

## Su propio CSS {#your-own-css}

```json
{
  "stylesheet_path": "pdf.css"
}
```

La ruta es relativa al archivo de ajustes. En la línea de comandos, `--stylesheet-path pdf.css` es
relativa al archivo Markdown.

Su hoja de estilos se añade después de los estilos integrados, así que sus reglas tienen prioridad:

```css
h1 { color: #0b4f8a; border-bottom: 2px solid #0b4f8a; }
table { font-size: 0.9em; }
th { background: #f0f4f8; }
blockquote { border-left-color: #0b4f8a; }
a { color: inherit; text-decoration: underline; }
```

Un estilo de página también es una hoja de estilos, y solo se usa una hoja de estilos: `stylesheet_path` sustituye la
hoja de estilos del estilo de página. Use uno u otro.

Los estilos se añaden en este orden (el último tiene prioridad):

1. La hoja de estilos integrada.
2. La hoja de estilos de las matemáticas, cuando `math` está activado.
3. El tema de colores del código.
4. Su hoja de estilos, o la hoja de estilos del estilo de página.
5. Las fuentes que haya elegido.

### Empezar desde una página en blanco {#start-from-a-blank-page}

```json
{
  "include_default_styles": false,
  "stylesheet_path": "my-print.css"
}
```

Con `include_default_styles` en `false`, la hoja de estilos integrada se deja fuera y solo se aplica su CSS
(más los colores del código). Los títulos, las tablas y los bloques de código usan entonces los valores
predeterminados simples del navegador hasta que les dé estilo.

Los colores de fondo se imprimen de forma predeterminada; defina `"print_background": false` para ahorrar tinta.

## Colores del código {#code-colours}

`highlight_style` elige el tema de colores de los bloques de código. Acepta el nombre de archivo de cualquier
tema de [highlight.js](https://highlightjs.org/examples). Algunos de ellos:

| Claros | Oscuros |
|---|---|
| `github.css` (predeterminado) | `github-dark.css` |
| `atom-one-light.css` | `atom-one-dark.css` |
| `vs.css` | `vs2015.css` |
| `xcode.css` | `monokai.css` |
| `ascetic.css` (blanco y negro) | `nord.css`, `tokyo-night-dark.css` |

El autocompletado de `$schema` los muestra todos. Los temas oscuros también oscurecen el fondo de los bloques de código.

El código solo se colorea cuando el bloque indica su lenguaje después de las comillas invertidas de apertura, por ejemplo
`python`. Defina `"highlight": false` para imprimir todo el código en un solo color.

## Saltos de página {#page-breaks}

Ponga una de estas líneas donde deba empezar una página nueva. Todas hacen lo mismo:

```markdown
<div class="page-break"></div>
<!-- page-break -->
<hr class="page-break">
```

Otros nombres aceptados para las clases y los comentarios son:
`page`, `pagebreak`, `page_break`, `new-page`, `newpage` y
`break-page`. 

Un simple `<div style="page-break-after: always"></div>` también funciona. 

Para hacer el salto
*antes* de un elemento, use `<div class="page-break-before"></div>`.

Funcionan incluso cuando `include_default_styles` está desactivado. Para tener más control, use CSS en su propia
hoja de estilos:

```css
h1 { break-before: page; }               /* each h1 starts a new page */
h2 { break-after: avoid; }               /* keep a heading with its text */
table, pre, figure { break-inside: avoid; }
```

Un índice creado con `[[toc]]` va seguido de un salto de página. Vea [Matemáticas, índice, emoji](/es/advanced/content).

Tamaño del papel, orientación y márgenes: vea [Todos los ajustes](/es/reference/settings).
