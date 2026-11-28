# Kopf- und Fußzeile {#header-and-footer}

Für alle, die Seitenzahlen, einen Titel, ein Datum oder ein Logo auf jeder Seite wollen, von Hand geschrieben statt mit Studio.

Die kleinste funktionierende Fußzeile, in Ihrer [Einstellungsdatei](/de/advanced/settings-file):

```json
{
  "footer": { "center_text": "Page {page} of {pages}" }
}
```

Dasselbe für ein einzelnes Dokument, in seinem Front Matter:

```yaml
---
pdf:
  footer:
    center_text: "Page {page} of {pages}"
---
```

Kopf- und Fußzeile erscheinen, sobald `header` oder `footer` gesetzt ist. Sie brauchen
`display_header_footer` nicht.

## Kopf- und Fußzeile zusammen {#header-and-footer-together}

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

Wenn Sie eine Kopfzeile und keine Fußzeile setzen, erhalten Sie eine kleine, zentrierte Fußzeile `{page} / {pages}`. Für eine
Kopfzeile ohne Fußzeile setzen Sie `"footer": null`.

## Drei Zonen {#three-zones}

Jede Kopf- und Fußzeile hat drei Zonen: links, Mitte und rechts. Die mittlere Zone bleibt in der Mitte
der Seite, was auch immer die linke und die rechte Zone enthalten.

Füllen Sie eine Zone mit einem flachen Schlüssel:

| Schlüssel | Setzt in die Zone |
|---|---|
| `left_text`, `center_text`, `right_text` | Text. Platzhalter wie `{title}` werden ersetzt. |
| `left_image`, `center_image`, `right_image` | Ein Bild (SVG, PNG oder JPG). |
| `left_image_height`, `center_image_height`, `right_image_height` | Die Höhe dieses Bildes, zum Beispiel `"12mm"`. Die Breite passt sich an. |

Mit flachen Schlüsseln enthält eine Zone ein Element. Wenn Sie sowohl `left_text` als auch `left_image` setzen, wird nur der Text
angezeigt. Für ein Logo und Text in derselben Zone oder für unterschiedliche Stile pro Element verwenden Sie die
[strukturierte Form](#structured-form).

## Bereichsschlüssel {#area-keys}

Diese Schlüssel gestalten die ganze Kopf- oder Fußzeile:

| Schlüssel | Beispiel | Standard |
|---|---|---|
| `height` | `"15mm"` | passt sich dem Inhalt an |
| `padding` | `"0 15mm"` (oben und unten, links und rechts) | `"0 10mm"` |
| `font_family` | `"Georgia, serif"` | die Schrift des Dokuments |
| `font_size` | `"9px"`, `"8pt"` | `"10px"` |
| `font_weight` | `"bold"`, `600` | |
| `font_style` | `"italic"` | |
| `color` | `"#666"` | |
| `background` | `"#f5f5f5"` | |
| `border_bottom` | `"1px solid #ddd"` (nur Kopfzeile) | |
| `border_top` | `"1px solid #ddd"` (nur Fußzeile) | |
| `style` | beliebiges zusätzliches CSS, `"letter-spacing: 1px"` | |

Größen verwenden CSS-Einheiten: `mm`, `cm`, `in`, `pt` oder `px`. Eine Linie endet am seitlichen Innenabstand, wie der
Text.

## Platz im Rand lassen {#leave-room-in-the-margin}

Die Kopfzeile wird im oberen Seitenrand gezeichnet und die Fußzeile im unteren Rand. Machen Sie jeden
Rand größer als die Höhe dessen, was hineinkommt, sonst überlappt die Kopfzeile den Text, wie im Beispiel
oben (15 mm Kopfzeile, 25 mm oberer Rand). Der Standardrand ist auf jeder Seite 15 mm, genug für eine
Fußzeile von 10 mm.

## Bilder und Logos {#images-and-logos}

Bilder werden in das PDF eingebettet, daher funktioniert das PDF überall. SVG liefert das schärfste Ergebnis. Bei Dateien über
500 KB erscheint eine Warnung; verkleinern Sie sie.

Wovon der Pfad ausgeht:

| Geschrieben als | Gesucht |
|---|---|
| `"logo.svg"` in einer Einstellungsdatei | neben dieser Einstellungsdatei |
| `"logo.svg"` im Front Matter oder in einem Flag `--header` | neben der Markdown-Datei |
| `"~/brand/logo.svg"` | ab Ihrem Home-Ordner |
| `"/Users/me/brand/logo.svg"`, `"C:\\brand\\logo.svg"` | genau dort |
| `"@/logo.svg"` | in `assets_directory` |

### Der Assets-Ordner {#the-assets-folder}

`assets_directory` nennt einen Ordner für gemeinsam genutzte Bilder. Setzen Sie ihn einmal in einer Einstellungsdatei; er ist relativ
zu dieser Datei. Schreiben Sie dann überall `@/` vor den Bildnamen, auch im Front Matter:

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

Steht dies in der Benutzerdatei, ist das Logo `~/.config/markdown-pdf-export/assets/company-logo.svg`.
Die Vorlagen `corporate` und `two-logo` funktionieren auf diese Weise.

Ein fehlendes Bild, oder `@/` ohne `assets_directory`, gibt eine Warnung im Terminal aus, und das PDF wird
ohne das Bild erstellt.

## Platzhalter {#placeholders}

Text kann `{page}`, `{pages}`, `{title}`, `{author}`, `{filename}`, `{date}`, `{time}`,
`{datetime}` enthalten, ein Datum in Ihrem eigenen Format wie `{date:d MMMM yyyy}` und jedes eigene Feld aus dem
Front Matter wie `{client}`. Jeder Platzhalter und jedes Datumsformat ist unter
[Platzhalter](/de/reference/placeholders) aufgeführt.

## Strukturierte Form {#structured-form}

Flache Schlüssel sind eine Kurzschreibweise für Zonen. Mit der vollständigen Form können Sie mehrere Elemente in eine Zone setzen und
jedes einzeln gestalten:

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

Eine Zone ist ein Element, eine Liste von Elementen oder `null` für leer. Elementtypen: `text`, `image`, `title`,
`date`, `page_number`, `total_pages` und `spacer`. Jeder Typ und seine Schlüssel sind in der
[Referenz für Kopf- und Fußzeile](/de/reference/header-footer) aufgeführt.

## Nur für einen Export {#one-export-only}

Auf der Kommandozeile nehmen `--header` und `--footer` JSON entgegen und ersetzen für diesen Export die Kopf- oder Fußzeile aus Ihren
Einstellungen:

```sh
npx -y markdown-pdf-export report.md --footer '{"right_text":"Draft, page {page}"}'
```

Ein KI-Assistent kann dieselben Objekte übergeben. Das Front Matter hat trotzdem Vorrang; siehe
[Pro Dokument](/de/advanced/per-document#headers-and-footers-in-front-matter).

## Wenn es falsch aussieht {#when-it-looks-wrong}

| Problem | Lösung |
|---|---|
| Die Kopfzeile verdeckt die ersten Textzeilen | Machen Sie `margin.top` größer als die `height` der Kopfzeile. |
| Gar keine Kopf- oder Fußzeile | Prüfen Sie, ob die Einstellungsdatei geladen wird: `npx -y markdown-pdf-export doctor`. |
| Das Logo fehlt | Prüfen Sie die Pfadregeln oben. Führen Sie den Export in einem Terminal aus und lesen Sie die Warnung. |
| `{title}` wird unverändert ausgegeben | Setzen Sie den Wert in YAML in Anführungszeichen: `"{title}"`. Prüfen Sie die Schreibweise eigener Felder. |
| Der Text ist zu klein oder zu groß | Setzen Sie `font_size` an der Kopf- oder Fußzeile. |
| Ein `left_text` im Front Matter wirkt nicht | Die Einstellungsdatei verwendet `left:`; verwenden Sie `left:` auch im Front Matter. |
