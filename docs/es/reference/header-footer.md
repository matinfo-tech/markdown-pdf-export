# Referencia del encabezado y pie de página {#header-and-footer-reference}

Para quien necesita todas las claves del formato del encabezado y del pie de página, incluida la forma estructurada y cada tipo de elemento.

La guía con ejemplos es [Encabezado y pie de página](/es/advanced/header-footer).

## Forma {#shape}

`header` y `footer` aceptan el mismo objeto. Tiene tres tipos de claves:

```json
{
  "header": {
    "height": "18mm",
    "padding": "0 15mm",
    "border_bottom": "1px solid #ddd",

    "left": { "type": "image", "src": "@/logo.svg", "height": "12mm" },
    "center": { "type": "title" },

    "right_text": "{date:d MMMM yyyy}"
  }
}
```

- Las claves de área dan estilo a todo el encabezado o a todo el pie de página.
- Las claves de zona (`left`, `center`, `right`) contienen elementos.
- Las claves planas (`left_text`, `right_image`, ...) son una forma corta de llenar una zona con un solo elemento.

El mismo objeto funciona en un archivo de ajustes, en el front matter bajo `pdf:`, en las opciones de la línea de comandos `--header` y
`--footer`, y en los argumentos `header` y `footer` de la herramienta del asistente.

## Claves de área {#area-keys}

| Clave | Valor | Predeterminado |
|---|---|---|
| `height` | Longitud CSS, por ejemplo `"15mm"` | se ajusta al contenido |
| `padding` | Relleno CSS, por ejemplo `"0 15mm"` | `"0 10mm"` |
| `font_family` | Lista de fuentes CSS | la fuente del documento (`font_family`); si no, la fuente del sistema |
| `font_size` | Tamaño CSS, por ejemplo `"9px"` | `"10px"` |
| `font_weight` | `"normal"`, `"bold"`, `600`, ... | |
| `font_style` | `"normal"`, `"italic"`, `"oblique"` | |
| `color` | Color CSS | |
| `background` | Fondo CSS | |
| `border_bottom` | Borde CSS, solo en el encabezado | |
| `border_top` | Borde CSS, solo en el pie de página | |
| `style` | CSS adicional para el área, por ejemplo `"letter-spacing: 1px"` | |
| `left`, `center`, `right` | un elemento, una lista de elementos o `null` | vacío |

Las longitudes aceptan `mm`, `cm`, `in`, `pt` y `px`. El tamaño, el grosor, el estilo y el color de fuente definidos en el área
se aplican a todos sus elementos, salvo que el elemento defina los suyos.

## Disposición {#layout}

- `left` se alinea con el borde izquierdo, `right` con el borde derecho.
- `center` se centra en la página, sea cual sea el ancho de las demás zonas.
- Los elementos de una lista se colocan uno junto a otro, separados 4px, centrados verticalmente.
- Un borde se detiene en el relleno lateral, como el texto. Un fondo ocupa todo el ancho.

## Claves planas {#flat-keys}

| Clave | Equivale a |
|---|---|
| `left_text` | `"left": { "type": "text", "content": ... }` |
| `left_image` | `"left": { "type": "image", "src": ... }` |
| `left_image_height` | la `height` de esa imagen |
| `center_text`, `center_image`, `center_image_height` | lo mismo para `center` |
| `right_text`, `right_image`, `right_image_height` | lo mismo para `right` |

Reglas:

- Una clave plana se ignora cuando la misma zona también se define con `left`, `center` o `right`.
- Una zona recibe un solo elemento de las claves planas. Con `left_text` y `left_image` definidas a la vez, se
  muestra el texto y no la imagen.

## Tipos de elemento {#element-types}

Cada elemento tiene un `type`. Las claves marcadas «estilo» son `font_size`, `color` y `style` (CSS adicional).

### text {#text}

| Clave | Valor |
|---|---|
| `content` | Obligatorio. Texto con [marcadores](/es/reference/placeholders). |
| `font_weight` | `"bold"`, `600`, ... |
| `font_style` | `"normal"`, `"italic"`, `"oblique"` |
| estilo | `font_size`, `color`, `style` |

### image {#image}

| Clave | Valor |
|---|---|
| `src` | Obligatorio. Archivo SVG, PNG o JPG. Vea las reglas de las rutas más abajo. |
| `height` | Altura CSS, por ejemplo `"12mm"`. |
| `width` | Ancho CSS. Omítalo para conservar las proporciones. |
| `alt` | Texto alternativo. |
| `style` | CSS adicional. |

```json
{ "type": "image", "src": "@/logo.svg", "height": "12mm" }
```

### title {#title}

Imprime el título del documento (el `title` del front matter; si no, el primer `# heading`; si no, el nombre del archivo).

| Clave | Valor |
|---|---|
| `fallback` | Texto que se usa cuando el título está vacío. |
| `font_weight` | `"bold"`, `600`, ... |
| estilo | `font_size`, `color`, `style` |

### date {#date}

Imprime la fecha de la exportación.

| Clave | Valor |
|---|---|
| `format` | [Formato de fecha](/es/reference/placeholders#date-formats). `yyyy-MM-dd` de forma predeterminada. |
| estilo | `font_size`, `color`, `style` |

```json
{ "type": "date", "format": "MMMM d, yyyy" }
```

### page_number y total_pages {#page-number-and-total-pages}

| Clave | Valor |
|---|---|
| `format` | Texto alrededor del número, por ejemplo `"Page {page}"` o `"{pages} pages"`. De forma predeterminada: solo el número. |
| estilo | `font_size`, `color`, `style` |

Un elemento `text` con `"Page {page} of {pages}"` hace lo mismo que ambos juntos.

### spacer {#spacer}

Añade espacio entre los elementos de una misma zona.

| Clave | Valor |
|---|---|
| `width` | Ancho fijo, por ejemplo `"5mm"`. Omítalo para llenar el espacio libre. |

## Rutas de imagen {#image-paths}

| `src` escrito como | Se busca |
|---|---|
| relativo, en un archivo de ajustes | junto a ese archivo de ajustes |
| relativo, en el front matter o en una opción | junto al archivo Markdown |
| empezando por `~/` | desde la carpeta personal |
| absoluto | exactamente ahí |
| empezando por `@/` | dentro de `assets_directory` |

Las imágenes se incrustan en el PDF. Los archivos de más de 500 KB muestran una advertencia. Una imagen que falta muestra una advertencia
y se omite.

## Cómo se combinan las capas {#how-the-layers-combine}

1. Un `.markdown-pdf.json` de proyecto se fusiona con el archivo de usuario clave por clave.
2. Un `header` o `footer` indicado para una sola exportación (opción o argumento de la herramienta) sustituye al de los
   archivos de ajustes.
3. El front matter se combina con el resultado: las claves de área sustituyen a las mismas claves, una clave de zona sustituye
   a toda la zona, y `null` elimina el encabezado, el pie de página o una zona.

El encabezado y el pie de página se muestran en cuanto se define uno de los dos. Cuando se define un encabezado y no un pie de página,
un pie de página predeterminado imprime `{page} / {pages}` en 9px; defina `"footer": null` para quitarlo.

## Ejemplo completo {#full-example}

Archivo de ajustes:

```json
{
  "assets_directory": "assets",
  "margin": { "top": "25mm", "bottom": "20mm" },
  "header": {
    "height": "18mm",
    "padding": "0 15mm",
    "border_bottom": "1px solid #ddd",
    "left": { "type": "image", "src": "@/logo.svg", "height": "12mm" },
    "center": { "type": "title", "font_weight": "bold" },
    "right": { "type": "date", "format": "d MMMM yyyy", "color": "#888" }
  },
  "footer": {
    "height": "10mm",
    "padding": "0 15mm",
    "font_size": "8px",
    "color": "#666",
    "left": { "type": "text", "content": "{author}" },
    "right": { "type": "page_number", "format": "Page {page} of {pages}" }
  }
}
```

El mismo encabezado en el front matter:

```yaml
---
pdf:
  header:
    height: 18mm
    padding: 0 15mm
    border_bottom: "1px solid #ddd"
    left: { type: image, src: "@/logo.svg", height: 12mm }
    center: { type: title, font_weight: bold }
    right: { type: date, format: d MMMM yyyy }
---
```

Ponga entre comillas los valores que contienen `#` o empiezan por `@` o `{`: si no, YAML los interpreta de otra manera.
