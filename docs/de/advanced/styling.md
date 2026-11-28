# Gestaltung {#styling}

Für alle, die das Aussehen des Dokumentinhalts ändern möchten: Seitenstil, Schriften, Code-Farben, eigenes CSS und Seitenumbrüche.

Die schnellste Änderung, in Ihrer [Einstellungsdatei](/de/advanced/settings-file):

```json
{
  "look": "report",
  "font": "serif",
  "heading_font": "geometric",
  "highlight_style": "atom-one-light.css"
}
```

## Seitenstile {#page-styles}

`look` wählt einen fertigen Stil für das ganze Dokument:

| Wert | Beschreibung |
|---|---|
| `clean` | Standard. Im Stil von GitHub, neutral. |
| `report` | Überschriften mit Serifen, kräftige Linie unter dem Titel. Geschäftsberichte. |
| `academic` | Text mit Serifen, Blocksatz, wenig Farbe, Ränder von 25 mm, Code in Schwarz-Weiß. |
| `compact` | Dicht und klein, Ränder von 10 mm. Mehr Text pro Seite. |
| `technical` | Gerahmte Codeblöcke, blaue Akzente, Code-Farben Atom One light. |

Ein Seitenstil ist ein Stylesheet plus einige Einstellungen. Schlüssel, die Sie daneben schreiben, haben Vorrang,
`"look": "academic", "margin": {"top": "20mm"}` behält also den akademischen Stil mit einem kleineren oberen Rand.

### Designfarbe {#theme-colour}

`report` und `technical` haben eine Akzentfarbe. `accent_color` ersetzt sie:

```json
{
  "look": "technical",
  "accent_color": "#2e7d32"
}
```

| Seitenstil | Was sich ändert |
|---|---|
| `technical` | die Linie unter dem Titel, die Abschnittstitel, der Balken neben Codeblöcken, Inline-Code und Tabellenköpfe (ein heller Farbton) |
| `report` | die Linie unter dem Titel, der Balken neben Zitaten |

Der Wert ist `#rgb` oder `#rrggbb`. Die anderen Seitenstile haben keinen Akzent und ignorieren ihn. In Ihrem eigenen CSS
ergeben `var(--accent)`, `var(--accent-strong)` (dunkler) und `var(--accent-soft)` (heller Farbton) dieselben
Farben.

## Schriften {#fonts}

| Schlüssel | Legt fest |
|---|---|
| `font` | die Textschrift, über einen Preset-Namen |
| `heading_font` | die Schrift der Titel (h1 bis h6), über einen Preset-Namen |
| `font_family` | die Textschrift, als CSS-Schriftliste |
| `heading_font_family` | die Schrift der Titel, als CSS-Schriftliste |

Die Preset-Namen sind `sans`, `serif`, `book`, `humanist`, `geometric`, `office`, `mono` und `system` (siehe
[Einstellungsdatei](/de/advanced/settings-file)). Für jede andere Schrift:

```json
{
  "font_family": "\"Source Sans 3\", \"Segoe UI\", Arial, sans-serif",
  "heading_font_family": "Georgia, serif"
}
```

Die Schrift muss auf dem Computer installiert sein, der das PDF erstellt. Nennen Sie zuletzt eine verbreitete Schrift als
Ersatz. Eine Schrift, die Sie wählen, hat immer Vorrang vor der Schrift des Seitenstils.

`office` braucht Aptos oder Calibri als normal installierte Schrift. Unter Windows ist Calibri immer vorhanden; Aptos kommt
mit aktuellen Office-Versionen. Auf einem Mac behält Office seine Schriften für sich, daher weicht das PDF auf Segoe UI oder
Arial aus, wenn Sie die Schriftdateien nicht installieren. Unter Linux hat die freie Schrift Carlito dieselben Breiten wie
Calibri.

Kopf- und Fußzeile verwenden die Textschrift, außer Sie setzen `font_family` für sie.

## Eigenes CSS {#your-own-css}

```json
{
  "stylesheet_path": "pdf.css"
}
```

Der Pfad ist relativ zur Einstellungsdatei. In der Kommandozeile ist `--stylesheet-path pdf.css`
relativ zur Markdown-Datei.

Ihr Stylesheet wird nach den eingebauten Stilen hinzugefügt, daher haben Ihre Regeln Vorrang:

```css
h1 { color: #0b4f8a; border-bottom: 2px solid #0b4f8a; }
table { font-size: 0.9em; }
th { background: #f0f4f8; }
blockquote { border-left-color: #0b4f8a; }
a { color: inherit; text-decoration: underline; }
```

Ein Seitenstil ist ebenfalls ein Stylesheet, und es wird nur ein Stylesheet verwendet: `stylesheet_path` ersetzt das
Stylesheet des Seitenstils. Verwenden Sie das eine oder das andere.

Die Stile werden in dieser Reihenfolge hinzugefügt (das Spätere hat Vorrang):

1. Das eingebaute Stylesheet.
2. Das Stylesheet für Formeln, wenn `math` eingeschaltet ist.
3. Das Farbschema für Code.
4. Ihr Stylesheet oder das Stylesheet des Seitenstils.
5. Die Schriften, die Sie gewählt haben.

### Mit einer leeren Seite beginnen {#start-from-a-blank-page}

```json
{
  "include_default_styles": false,
  "stylesheet_path": "my-print.css"
}
```

Ist `include_default_styles` auf `false` gesetzt, entfällt das eingebaute Stylesheet, und nur Ihr CSS
(plus die Code-Farben) gilt. Überschriften, Tabellen und Codeblöcke verwenden dann die schlichten Standardwerte des Browsers,
bis Sie sie gestalten.

Hintergrundfarben werden standardmäßig gedruckt; setzen Sie `"print_background": false`, um Tinte zu sparen.

## Code-Farben {#code-colours}

`highlight_style` wählt das Farbschema für Codeblöcke. Es nimmt den Dateinamen eines beliebigen
[highlight.js](https://highlightjs.org/examples)-Themes. Einige davon:

| Hell | Dunkel |
|---|---|
| `github.css` (Standard) | `github-dark.css` |
| `atom-one-light.css` | `atom-one-dark.css` |
| `vs.css` | `vs2015.css` |
| `xcode.css` | `monokai.css` |
| `ascetic.css` (Schwarz-Weiß) | `nord.css`, `tokyo-night-dark.css` |

Die Autovervollständigung über `$schema` listet sie alle auf. Dunkle Themes verdunkeln auch den Hintergrund des Codeblocks.

Code wird nur eingefärbt, wenn der Block seine Sprache nach den öffnenden Backticks nennt, zum Beispiel
`python`. Setzen Sie `"highlight": false`, um allen Code in einer Farbe zu drucken.

## Seitenumbrüche {#page-breaks}

Setzen Sie eine dieser Zeilen dorthin, wo eine neue Seite beginnen soll. Alle bewirken dasselbe:

```markdown
<div class="page-break"></div>
<!-- page-break -->
<hr class="page-break">
```

Weitere zulässige Namen für die Klassen und Kommentare sind:
`page`, `pagebreak`, `page_break`, `new-page`, `newpage` und
`break-page`. 

Ein einfaches `<div style="page-break-after: always"></div>` funktioniert ebenfalls. 

Um stattdessen
*vor* einem Element umzubrechen, verwenden Sie `<div class="page-break-before"></div>`.

Diese funktionieren auch, wenn `include_default_styles` ausgeschaltet ist. Für mehr Kontrolle verwenden Sie CSS in Ihrem eigenen
Stylesheet:

```css
h1 { break-before: page; }               /* each h1 starts a new page */
h2 { break-after: avoid; }               /* keep a heading with its text */
table, pre, figure { break-inside: avoid; }
```

Auf ein Inhaltsverzeichnis, das mit `[[toc]]` erstellt wurde, folgt ein Seitenumbruch. Siehe [Mathe, Inhaltsverzeichnis, Emoji](/de/advanced/content).

Papierformat, Ausrichtung und Ränder: siehe [Alle Einstellungen](/de/reference/settings).
