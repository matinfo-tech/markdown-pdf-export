# Marcadores {#placeholders}

Para quien escribe el texto del encabezado y del pie de página y necesita el nombre exacto de un marcador o de un token de formato de fecha.

```json
{
  "header": { "left_text": "{title}", "right_text": "{date:d MMMM yyyy}" },
  "footer": { "center_text": "Page {page} of {pages}" }
}
```

## Sintaxis {#syntax}

| Forma | Ejemplo | Significado |
|---|---|---|
| `{name}` | `{title}` | Se sustituye por el valor. |
| `{name:format}` | `{date:dd.MM.yyyy}` | Fecha u hora con el formato que usted elija. Solo para `date`, `time` y `datetime`. |

Los nombres no distinguen mayúsculas de minúsculas. Los nombres usan solo letras, dígitos y guiones bajos.

Los marcadores funcionan en el texto del encabezado y del pie de página: las claves planas `left_text`, `center_text` y
`right_text`, el `content` de un elemento `text` y el `format` de los elementos `page_number` y `total_pages`.
No se sustituyen en el cuerpo del documento.

## Marcadores integrados {#built-in-placeholders}

| Marcador | Imprime | Ejemplo |
|---|---|---|
| `{page}` | Número de la página actual. | `3` |
| `{pages}` | Número total de páginas. | `12` |
| `{title}` | El `title` del front matter; si no hay, el primer `# heading`; si no hay, el nombre del archivo sin extensión. | `Annual report` |
| `{author}` | El `author` del front matter; si no hay, el `author` del archivo de ajustes; si no, vacío. Una lista se une con comas. `author: none` en el front matter no imprime nada. | `Jane Smith` |
| `{filename}` | Nombre del archivo Markdown, con extensión. | `report.md` |
| `{date}` | Fecha de la exportación, con el formato `yyyy-MM-dd`. | `2026-06-14` |
| `{time}` | Hora de la exportación, con el formato `HH:mm:ss`. | `14:30:05` |
| `{datetime}` | Fecha y hora de la exportación, con el formato `yyyy-MM-dd HH:mm:ss`. | `2026-06-14 14:30:05` |

`{date}` es siempre el día de la exportación. El campo `date:` del front matter no lo cambia; para
imprimir una fecha fija, use una variable personalizada como `release_date`.

La fecha y la hora usan el reloj y la zona horaria del ordenador que genera el PDF. Los nombres de los meses y de los días
están en inglés.

## Variables personalizadas {#custom-variables}

Cualquier otro campo de primer nivel del front matter del documento se convierte en un marcador:

```markdown
---
title: Service agreement
client: Acme Corp
contract_no: "2026-117"
---
```

`{client}` imprime `Acme Corp` y `{contract_no}` imprime `2026-117`.

| Regla | Detalle |
|---|---|
| Nombres | Letras, dígitos y guiones bajos. `{contract-no}` no se reconoce. |
| Mayúsculas | `Client:` y `CLIENT:` son ambos `{client}`. |
| Valores | Texto o números. Ponga entre comillas las fechas y los códigos que parecen números. |
| Reservados | `title`, `author`, `date` y `pdf` los lee la herramienta; no se usan como variables personalizadas. Evite `page`, `pages`, `time`, `datetime` y `filename`: el valor integrado tiene prioridad. |
| Faltantes | Un marcador sin campo correspondiente se imprime tal como está escrito, llaves incluidas. |

No hay forma de escapar las llaves literales: cualquier `{word}` en el texto del encabezado se lee como un marcador.

Más información en [Opciones por documento](/es/advanced/per-document#custom-variables).

## Formatos de fecha {#date-formats}

Escriba el formato después de dos puntos: `{date:d MMMM yyyy}`. Las mismas cadenas de formato las usa la
clave `format` de un elemento `date`. Los formatos siguen las reglas de
[date-fns format](https://date-fns.org/docs/format).

Ejemplos para el domingo 14 de junio de 2026, 14:30:05:

| Formato | Resultado |
|---|---|
| `yyyy-MM-dd` | `2026-06-14` |
| `dd/MM/yyyy` | `14/06/2026` |
| `MM/dd/yyyy` | `06/14/2026` |
| `dd.MM.yyyy` | `14.06.2026` |
| `d MMMM yyyy` | `14 June 2026` |
| `MMMM d, yyyy` | `June 14, 2026` |
| `EEEE, MMMM d, yyyy` | `Sunday, June 14, 2026` |
| `QQQ yyyy` | `Q2 2026` |
| `'Week' I, yyyy` | `Week 24, 2026` |
| `HH:mm` | `14:30` |
| `h:mm a` | `2:30 PM` |
| `MMM d 'at' h:mm a` | `Jun 14 at 2:30 PM` |

### Tokens {#tokens}

| Token | Significado | Resultado |
|---|---|---|
| `yyyy` | Año | `2026` |
| `yy` | Año, 2 dígitos | `26` |
| `Q` | Trimestre | `2` |
| `QQQ` | Trimestre, corto | `Q2` |
| `QQQQ` | Trimestre, largo | `2nd quarter` |
| `M` | Mes | `6` |
| `MM` | Mes, 2 dígitos | `06` |
| `MMM` | Mes, nombre corto | `Jun` |
| `MMMM` | Mes, nombre completo | `June` |
| `I` | Número de semana ISO | `24` |
| `w` | Número de semana (las semanas empiezan en domingo) | `25` |
| `d` | Día del mes | `14` |
| `dd` | Día del mes, 2 dígitos | `14` |
| `do` | Día del mes, ordinal | `14th` |
| `E`, `EEE` | Día de la semana, nombre corto | `Sun` |
| `EEEE` | Día de la semana, nombre completo | `Sunday` |
| `EEEEE` | Día de la semana, una letra | `S` |
| `H` | Hora, de 0 a 23 | `14` |
| `HH` | Hora, 2 dígitos | `14` |
| `h` | Hora, de 1 a 12 | `2` |
| `hh` | Hora, de 1 a 12, 2 dígitos | `02` |
| `m`, `mm` | Minutos | `30` |
| `s`, `ss` | Segundos | `5`, `05` |
| `a` | AM o PM | `PM` |
| `aaa` | am o pm | `pm` |
| `xxx` | Desfase de la zona horaria | `+02:00` |
| `O` | Zona horaria, en forma GMT | `GMT+2` |

### Texto literal {#literal-text}

Ponga las palabras entre comillas simples para que sus letras no se lean como tokens. Escriba dos comillas simples para
un apóstrofo:

| Formato | Resultado |
|---|---|
| `'Printed on' d MMMM yyyy` | `Printed on 14 June 2026` |
| `'Q'Q yyyy` | `Q2 2026` |
| `h 'o''clock'` | `2 o'clock` |

El texto fuera de las llaves no necesita comillas: `"Printed on {date:d MMMM yyyy}"` da el mismo resultado que
la primera línea.

### Errores frecuentes {#common-mistakes}

| Incorrecto | Correcto | Por qué |
|---|---|---|
| `YYYY` | `yyyy` | `YYYY` es un año basado en semanas. Detiene el formato. |
| `DD` | `dd` | `DD` es el día del año. Detiene el formato. |
| `mm/dd/yyyy` | `MM/dd/yyyy` | `mm` son los minutos, `MM` es el mes. |

Un formato no válido muestra una advertencia y recurre a `yyyy-MM-dd`.

### Formatos con nombre {#named-formats}

En lugar de un patrón, use uno de estos nombres, por ejemplo `{date:us-long}`:

| Nombre | Patrón | Ejemplo |
|---|---|---|
| `iso` | `yyyy-MM-dd` | `2026-06-14` |
| `iso-time` | `HH:mm:ss` | `14:30:00` |
| `iso-datetime` | `yyyy-MM-dd HH:mm:ss` | `2026-06-14 14:30:00` |
| `us` | `MM/dd/yyyy` | `06/14/2026` |
| `us-long` | `MMMM d, yyyy` | `June 14, 2026` |
| `us-short` | `M/d/yy` | `6/14/26` |
| `eu` | `dd/MM/yyyy` | `14/06/2026` |
| `eu-long` | `d MMMM yyyy` | `14 June 2026` |
| `eu-short` | `d/M/yy` | `14/6/26` |
| `eu-dot` | `dd.MM.yyyy` | `14.06.2026` |
| `full` | `EEEE, MMMM d, yyyy` | `Sunday, June 14, 2026` |
| `medium` | `MMM d, yyyy` | `Jun 14, 2026` |
| `short` | `M/d/yy` | `6/14/26` |
| `year` | `yyyy` | `2026` |
| `month` | `MMMM` | `June` |
| `day` | `d` | `14` |
