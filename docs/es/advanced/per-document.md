# Por documento {#per-document}

Para quienes quieren que un documento tenga un aspecto distinto de los demás, o mostrar valores del documento en su encabezado y su pie de página.

Ponga un bloque de front matter al principio del todo del archivo Markdown:

```markdown
---
title: Quarterly report
author: Jane Smith
client: Acme Corp
pdf:
  orientation: landscape
  margin:
    top: 25mm
  header:
    left_text: "{client}"
    right_text: "{date:d MMMM yyyy}"
  footer:
    center_text: "Page {page} of {pages}"
---

# Results
```

El bloque se escribe en YAML entre dos líneas `---`. No se imprime en el PDF.

## El bloque pdf: {#the-pdf-block}

Los ajustes bajo `pdf:` se aplican solo a este documento. Prevalecen sobre el archivo de ajustes y sobre las
opciones de la línea de comandos (consulte [qué ajuste prevalece](/es/advanced/settings-file#which-setting-wins)).

Estas claves funcionan en el bloque `pdf:`:

| Grupo | Claves |
|---|---|
| Página | `page_format`, `orientation`, `margin`, `scale`, `page_ranges`, `print_background` |
| Texto | `font_family`, `heading_font_family`, `include_default_styles`, `breaks`, `emoji` |
| Código | `highlight`, `highlight_style` |
| Matemáticas e índice | `math`, `math_options`, `heading_anchors`, `toc`, `toc_options` |
| Encabezado y pie de página | `header`, `footer`, `display_header_footer` |

Estas solo funcionan en un archivo de ajustes, no en el front matter: los preajustes `look`, `font`,
`heading_font` y `template`, y las rutas `stylesheet_path`, `output_directory` y
`assets_directory`. Para una fuente, use `font_family` con una lista de fuentes CSS, como
`font_family: "Georgia, serif"`. Cada clave se describe en [Todos los ajustes](/es/reference/settings).

## Encabezados y pies de página en el front matter {#headers-and-footers-in-front-matter}

Un encabezado en el front matter se combina con el encabezado de sus ajustes:

- Las claves de área como `height`, `color` o `border_bottom` sustituyen a la misma clave de los ajustes.
- Una zona (`left`, `center`, `right`) que usted define sustituye a esa zona entera. Las demás zonas se mantienen.
- `header: null` o `footer: null` lo quita para este documento.

```yaml
pdf:
  header: null
  footer:
    center_text: "Draft, page {page}"
```

Use la misma forma que su archivo de ajustes. Si el archivo de ajustes rellena una zona con la forma estructurada
(`left:`), una clave plana como `left_text:` en el front matter no la sustituye; escriba también `left:`
ahí. Cada zona contiene una sola clave plana: para cambiar texto por una imagen, use la forma estructurada. Consulte
[Encabezado y pie de página](/es/advanced/header-footer).

Las rutas de imagen en el front matter son relativas al archivo Markdown.

## Título, autor y fecha {#title-author-and-date}

| Campo | Se usa para |
|---|---|
| `title` | `{title}` y el título del PDF. Si falta, se usa el primer `# heading` y, después, el nombre del archivo. |
| `author` | `{author}`. Una lista de autores se une con comas. Sustituye al `author` de su archivo de ajustes; `author: none` no muestra ningún autor en este documento. |
| `date` | Nada en encabezados ni pies de página: `{date}` siempre muestra la fecha de la exportación. Use una variable personalizada para una fecha fija. |

## Variables personalizadas {#custom-variables}

Cualquier otro campo de primer nivel se convierte en un marcador con el mismo nombre:

```markdown
---
title: Service agreement
client: Acme Corp
project_code: ACM-2041
version: 3
release_date: 12 March 2026
pdf:
  footer:
    left_text: "{client}, {project_code}"
    right_text: "Version {version}, {release_date}"
---
```

Reglas:

- Los nombres no distinguen mayúsculas de minúsculas: `Client:` se usa como `{client}`.
- Use solo letras, dígitos y guiones bajos. `{project-code}` no se reconoce; escriba
  `project_code`.
- Use texto simple o números como valores. Las listas y los objetos anidados no se muestran bien. Ponga entre comillas las fechas
  escritas como `"2026-03-12"`, o YAML las convierte en una fecha y hora larga.
- `title`, `author`, `date` y `pdf` están reservados. No reutilice los nombres integrados `page`,
  `pages`, `time`, `datetime` ni `filename`.
- Un marcador sin campo correspondiente se imprime tal cual, llaves incluidas. Revise la ortografía cuando
  vea `{clinet}` en el PDF.

Los marcadores solo funcionan en el texto del encabezado y del pie de página, no en el cuerpo del documento. La lista completa está en
[Marcadores](/es/reference/placeholders). Hay un ejemplo completo en
[Recetas](/es/advanced/recipes#custom-variables).

## Consejos de YAML {#yaml-tips}

Ponga entre comillas un valor que empiece por `{` o `@`, o que contenga `: ` o ` #`:

```yaml
center_text: "{title}"        # right
center_text: {title}          # wrong: YAML reads this as an object
note: "Status: draft"         # right
```

Si el propio YAML no es válido, se ignora todo el front matter y la exportación se hace con sus
ajustes. Los problemas dentro del bloque `pdf:` se escriben en el registro de depuración: ejecute la exportación con
`MARKDOWN_PDF_DEBUG=1` y lea `markdown-pdf-debug.log` en su carpeta temporal.
