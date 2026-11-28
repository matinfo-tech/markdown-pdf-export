# Encabezado y pie de página {#header-and-footer}

Para quienes quieren números de página, un título, una fecha o un logotipo en cada página, escritos a mano en lugar de con Studio.

El pie de página más pequeño que funciona, en su [archivo de ajustes](/es/advanced/settings-file):

```json
{
  "footer": { "center_text": "Page {page} of {pages}" }
}
```

Lo mismo para un solo documento, en su front matter:

```yaml
---
pdf:
  footer:
    center_text: "Page {page} of {pages}"
---
```

El encabezado y el pie de página aparecen en cuanto se define `header` o `footer`. No necesita
`display_header_footer`.

## Encabezado y pie de página juntos {#header-and-footer-together}

```json
{
  "margin": { "top": "25mm", "bottom": "20mm" },
  "header": {
    "height": "15mm",
    "border_bottom": "1px solid #ddd",
    "left_text": "{title}",
    "right_text": "{date:d MMMM yyyy}"
  },
  "footer": {
    "height": "10mm",
    "font_size": "8px",
    "color": "#666",
    "center_text": "Page {page} of {pages}"
  }
}
```

Si define un encabezado y ningún pie de página, obtiene un pequeño pie de página centrado `{page} / {pages}`. Para tener un
encabezado sin pie de página, defina `"footer": null`.

## Tres zonas {#three-zones}

Cada encabezado y cada pie de página tiene tres zonas: izquierda, centro y derecha. La zona central se mantiene en el medio
de la página, contengan lo que contengan las zonas izquierda y derecha.

Rellene una zona con una clave plana:

| Clave | Pone en la zona |
|---|---|
| `left_text`, `center_text`, `right_text` | Texto. Los marcadores como `{title}` se sustituyen. |
| `left_image`, `center_image`, `right_image` | Una imagen (SVG, PNG o JPG). |
| `left_image_height`, `center_image_height`, `right_image_height` | La altura de esa imagen, por ejemplo `"12mm"`. El ancho se adapta. |

Con claves planas, una zona contiene un solo elemento. Si define a la vez `left_text` y `left_image`, solo se
muestra el texto. Para un logotipo y un texto en la misma zona, o para estilos distintos por elemento, use la
[forma estructurada](#structured-form).

## Claves de área {#area-keys}

Estas claves dan estilo a todo el encabezado o a todo el pie de página:

| Clave | Ejemplo | Predeterminado |
|---|---|---|
| `height` | `"15mm"` | se ajusta al contenido |
| `padding` | `"0 15mm"` (arriba y abajo, izquierda y derecha) | `"0 10mm"` |
| `font_family` | `"Georgia, serif"` | la fuente del documento |
| `font_size` | `"9px"`, `"8pt"` | `"10px"` |
| `font_weight` | `"bold"`, `600` | |
| `font_style` | `"italic"` | |
| `color` | `"#666"` | |
| `background` | `"#f5f5f5"` | |
| `border_bottom` | `"1px solid #ddd"` (solo encabezado) | |
| `border_top` | `"1px solid #ddd"` (solo pie de página) | |
| `style` | cualquier CSS adicional, `"letter-spacing: 1px"` | |

Los tamaños usan unidades CSS: `mm`, `cm`, `in`, `pt` o `px`. Un borde se detiene en el relleno lateral, igual que el
texto.

## Deje espacio en el margen {#leave-room-in-the-margin}

El encabezado se dibuja dentro del margen superior de la página y el pie de página dentro del margen inferior. Haga cada
margen más grande que la altura de lo que contiene, como en el ejemplo anterior (encabezado de 15 mm, margen superior
de 25 mm), o el encabezado se superpone al texto. El margen predeterminado es de 15 mm en cada lado, suficiente para un
pie de página de 10 mm.

## Imágenes y logotipos {#images-and-logos}

Las imágenes se incrustan en el PDF, así que el PDF funciona en cualquier sitio. SVG da el resultado más nítido. Los archivos de más de
500 KB muestran una advertencia; redúzcalos.

Desde dónde parte la ruta:

| Escrito como | Se busca |
|---|---|
| `"logo.svg"` en un archivo de ajustes | junto a ese archivo de ajustes |
| `"logo.svg"` en el front matter o en una opción `--header` | junto al archivo Markdown |
| `"~/brand/logo.svg"` | desde su carpeta personal |
| `"/Users/me/brand/logo.svg"`, `"C:\\brand\\logo.svg"` | exactamente ahí |
| `"@/logo.svg"` | dentro de `assets_directory` |

### La carpeta de recursos {#the-assets-folder}

`assets_directory` indica una carpeta para imágenes compartidas. Defínala una vez en un archivo de ajustes; es relativa
a ese archivo. Después escriba `@/` delante del nombre de la imagen en cualquier sitio, también en el front matter:

```json
{
  "assets_directory": "assets",
  "header": {
    "left_image": "@/company-logo.svg",
    "left_image_height": "14mm",
    "right_text": "{title}"
  }
}
```

Con esto en el archivo de usuario, el logotipo es `~/.config/markdown-pdf-export/assets/company-logo.svg`.
Las plantillas `corporate` y `two-logo` funcionan así.

Una imagen que falta, o `@/` sin `assets_directory`, muestra una advertencia en el terminal y el PDF se
genera sin la imagen.

## Marcadores {#placeholders}

El texto puede contener `{page}`, `{pages}`, `{title}`, `{author}`, `{filename}`, `{date}`, `{time}`,
`{datetime}`, una fecha en su propio formato como `{date:d MMMM yyyy}`, y cualquier campo personalizado del
front matter como `{client}`. Todos los marcadores y formatos de fecha se enumeran en
[Marcadores](/es/reference/placeholders).

## Forma estructurada {#structured-form}

Las claves planas son una forma abreviada de escribir las zonas. La forma completa le permite poner varios elementos en una zona y
dar estilo a cada uno:

```json
{
  "header": {
    "height": "18mm",
    "padding": "0 15mm",
    "left": [
      { "type": "image", "src": "@/logo.svg", "height": "12mm" },
      { "type": "text", "content": "Acme Corp", "font_weight": "bold" }
    ],
    "center": { "type": "title", "font_size": "11px" },
    "right": { "type": "date", "format": "MMMM d, yyyy", "color": "#888" }
  }
}
```

Una zona es un elemento, una lista de elementos o `null` si está vacía. Tipos de elemento: `text`, `image`, `title`,
`date`, `page_number`, `total_pages` y `spacer`. Cada tipo y sus claves se enumeran en la
[Referencia de encabezado y pie de página](/es/reference/header-footer).

## Para una sola exportación {#one-export-only}

En la línea de comandos, `--header` y `--footer` aceptan JSON y sustituyen el encabezado o el pie de página de sus
ajustes en esta exportación:

```sh
npx -y markdown-pdf-export report.md --footer '{"right_text":"Draft, page {page}"}'
```

Un asistente de IA puede pasar los mismos objetos. El front matter sigue prevaleciendo; consulte
[Por documento](/es/advanced/per-document#headers-and-footers-in-front-matter).

## Cuando el resultado no es correcto {#when-it-looks-wrong}

| Problema | Solución |
|---|---|
| El encabezado tapa las primeras líneas del texto | Haga `margin.top` más grande que la `height` del encabezado. |
| No hay encabezado ni pie de página | Compruebe que el archivo de ajustes se carga: `npx -y markdown-pdf-export doctor`. |
| Falta el logotipo | Revise las reglas de rutas anteriores. Ejecute la exportación en un terminal y lea la advertencia. |
| `{title}` se imprime tal cual | En YAML, ponga el valor entre comillas: `"{title}"`. Revise la ortografía de los campos personalizados. |
| El texto es demasiado pequeño o demasiado grande | Defina `font_size` en el encabezado o en el pie de página. |
| Un `left_text` en el front matter no tiene efecto | El archivo de ajustes usa `left:`; use también `left:` en el front matter. |
