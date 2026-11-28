# Referenz für Kopf- und Fußzeile {#header-and-footer-reference}

Für alle, die jeden Schlüssel des Formats für Kopf- und Fußzeile brauchen, einschließlich der strukturierten Form und jedes Elementtyps.

Die Anleitung mit Beispielen ist [Kopf- und Fußzeile](/de/advanced/header-footer).

## Aufbau {#shape}

`header` und `footer` nehmen dasselbe Objekt. Es hat drei Arten von Schlüsseln:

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

- Bereichsschlüssel gestalten die ganze Kopf- oder Fußzeile.
- Zonenschlüssel (`left`, `center`, `right`) enthalten Elemente.
- Flache Schlüssel (`left_text`, `right_image`, ...) sind eine Kurzform, um eine Zone mit einem Element zu füllen.

Dasselbe Objekt funktioniert in einer Einstellungsdatei, im Front Matter unter `pdf:`, in den Optionen `--header` und
`--footer` der Kommandozeile und in den Argumenten `header` und `footer` des Assistenten-Werkzeugs.

## Bereichsschlüssel {#area-keys}

| Schlüssel | Wert | Standard |
|---|---|---|
| `height` | CSS-Länge, zum Beispiel `"15mm"` | passt sich dem Inhalt an |
| `padding` | CSS-Padding, zum Beispiel `"0 15mm"` | `"0 10mm"` |
| `font_family` | CSS-Schriftliste | die Schrift des Dokuments (`font_family`), sonst die Systemschrift |
| `font_size` | CSS-Größe, zum Beispiel `"9px"` | `"10px"` |
| `font_weight` | `"normal"`, `"bold"`, `600`, ... | |
| `font_style` | `"normal"`, `"italic"`, `"oblique"` | |
| `color` | CSS-Farbe | |
| `background` | CSS-Hintergrund | |
| `border_bottom` | CSS-Rahmen, nur Kopfzeile | |
| `border_top` | CSS-Rahmen, nur Fußzeile | |
| `style` | zusätzliches CSS für den Bereich, zum Beispiel `"letter-spacing: 1px"` | |
| `left`, `center`, `right` | ein Element, eine Liste von Elementen oder `null` | leer |

Längen akzeptieren `mm`, `cm`, `in`, `pt` und `px`. Schriftgröße, -stärke, -stil und Farbe, die für den Bereich gesetzt sind,
gelten für jedes Element darin, sofern das Element keine eigenen setzt.

## Layout {#layout}

- `left` wird am linken Rand ausgerichtet, `right` am rechten Rand.
- `center` wird auf der Seite zentriert, unabhängig von der Breite der anderen Zonen.
- Elemente in einer Liste werden nebeneinander platziert, mit 4px Abstand, vertikal zentriert.
- Ein Rahmen endet am seitlichen Padding, wie der Text. Ein Hintergrund füllt die volle Breite.

## Flache Schlüssel {#flat-keys}

| Schlüssel | Entspricht |
|---|---|
| `left_text` | `"left": { "type": "text", "content": ... }` |
| `left_image` | `"left": { "type": "image", "src": ... }` |
| `left_image_height` | der `height` dieses Bildes |
| `center_text`, `center_image`, `center_image_height` | dasselbe für `center` |
| `right_text`, `right_image`, `right_image_height` | dasselbe für `right` |

Regeln:

- Ein flacher Schlüssel wird ignoriert, wenn dieselbe Zone auch mit `left`, `center` oder `right` gesetzt ist.
- Eine Zone erhält aus flachen Schlüsseln ein Element. Sind `left_text` und `left_image` beide gesetzt, wird der Text
  gezeigt und das Bild nicht.

## Elementtypen {#element-types}

Jedes Element hat einen `type`. Die mit „style“ markierten Schlüssel sind `font_size`, `color` und `style` (zusätzliches CSS).

### text {#text}

| Schlüssel | Wert |
|---|---|
| `content` | Erforderlich. Text mit [Platzhaltern](/de/reference/placeholders). |
| `font_weight` | `"bold"`, `600`, ... |
| `font_style` | `"normal"`, `"italic"`, `"oblique"` |
| style | `font_size`, `color`, `style` |

### image {#image}

| Schlüssel | Wert |
|---|---|
| `src` | Erforderlich. SVG-, PNG- oder JPG-Datei. Siehe die Pfadregeln unten. |
| `height` | CSS-Höhe, zum Beispiel `"12mm"`. |
| `width` | CSS-Breite. Lassen Sie sie weg, um die Proportionen zu erhalten. |
| `alt` | Alternativtext. |
| `style` | Zusätzliches CSS. |

```json
{ "type": "image", "src": "@/logo.svg", "height": "12mm" }
```

### title {#title}

Druckt den Titel des Dokuments (`title` aus dem Front Matter, sonst die erste Überschrift `# heading`, sonst den Dateinamen).

| Schlüssel | Wert |
|---|---|
| `fallback` | Text, der verwendet wird, wenn der Titel leer ist. |
| `font_weight` | `"bold"`, `600`, ... |
| style | `font_size`, `color`, `style` |

### date {#date}

Druckt das Datum des Exports.

| Schlüssel | Wert |
|---|---|
| `format` | [Datumsformat](/de/reference/placeholders#date-formats). Standard `yyyy-MM-dd`. |
| style | `font_size`, `color`, `style` |

```json
{ "type": "date", "format": "MMMM d, yyyy" }
```

### page_number und total_pages {#page-number-and-total-pages}

| Schlüssel | Wert |
|---|---|
| `format` | Text um die Zahl herum, zum Beispiel `"Page {page}"` oder `"{pages} pages"`. Standard: nur die Zahl. |
| style | `font_size`, `color`, `style` |

Ein `text`-Element mit `"Page {page} of {pages}"` bewirkt dasselbe wie beide zusammen.

### spacer {#spacer}

Fügt Abstand zwischen Elementen in derselben Zone ein.

| Schlüssel | Wert |
|---|---|
| `width` | Feste Breite, zum Beispiel `"5mm"`. Lassen Sie sie weg, um den freien Platz zu füllen. |

## Bildpfade {#image-paths}

| `src` geschrieben als | Gesucht |
|---|---|
| relativ, in einer Einstellungsdatei | neben dieser Einstellungsdatei |
| relativ, im Front Matter oder in einer Option | neben der Markdown-Datei |
| beginnend mit `~/` | ab dem Home-Ordner |
| absolut | genau dort |
| beginnend mit `@/` | innerhalb von `assets_directory` |

Bilder werden in das PDF eingebettet. Bei Dateien über 500 KB wird eine Warnung ausgegeben. Bei einem fehlenden Bild wird eine Warnung ausgegeben,
und es wird weggelassen.

## Wie die Ebenen zusammenwirken {#how-the-layers-combine}

1. Eine `.markdown-pdf.json` des Projekts wird Schlüssel für Schlüssel mit der Benutzerdatei zusammengeführt.
2. Ein `header` oder `footer`, der für einen einzelnen Export angegeben wird (Option oder Argument des Werkzeugs), ersetzt den aus den
   Einstellungsdateien.
3. Das Front Matter wird mit dem Ergebnis kombiniert: Bereichsschlüssel ersetzen dieselben Schlüssel, ein Zonenschlüssel ersetzt
   die ganze Zone, und `null` entfernt die Kopfzeile, die Fußzeile oder eine Zone.

Kopf- und Fußzeile werden angezeigt, sobald eine von beiden gesetzt ist. Ist eine Kopfzeile gesetzt und keine Fußzeile,
druckt eine Standard-Fußzeile `{page} / {pages}` in 9px; setzen Sie `"footer": null`, um sie zu entfernen.

## Vollständiges Beispiel {#full-example}

Einstellungsdatei:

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

Dieselbe Kopfzeile im Front Matter:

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

Setzen Sie Werte, die `#` enthalten oder mit `@` oder `{` beginnen, in Anführungszeichen: YAML liest sie sonst anders.
