# Pro Dokument {#per-document}

Für alle, die ein Dokument anders aussehen lassen wollen als die übrigen, oder Werte aus dem Dokument in seiner Kopf- und Fußzeile ausgeben wollen.

Setzen Sie einen Front-Matter-Block ganz an den Anfang der Markdown-Datei:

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

Der Block ist in YAML zwischen zwei Zeilen `---` geschrieben. Er wird nicht im PDF ausgegeben.

## Der Block pdf: {#the-pdf-block}

Einstellungen unter `pdf:` gelten nur für dieses Dokument. Sie haben Vorrang vor der Einstellungsdatei und vor
Flags auf der Kommandozeile (siehe [welche Einstellung Vorrang hat](/de/advanced/settings-file#which-setting-wins)).

Diese Schlüssel funktionieren im Block `pdf:`:

| Gruppe | Schlüssel |
|---|---|
| Seite | `page_format`, `orientation`, `margin`, `scale`, `page_ranges`, `print_background` |
| Text | `font_family`, `heading_font_family`, `include_default_styles`, `breaks`, `emoji` |
| Code | `highlight`, `highlight_style` |
| Mathe und Inhaltsverzeichnis | `math`, `math_options`, `heading_anchors`, `toc`, `toc_options` |
| Kopf- und Fußzeile | `header`, `footer`, `display_header_footer` |

Nur in einer Einstellungsdatei, nicht im Front Matter, funktionieren: die Presets `look`, `font`,
`heading_font` und `template` sowie die Pfade `stylesheet_path`, `output_directory` und
`assets_directory`. Für eine Schrift verwenden Sie `font_family` mit einer CSS-Schriftliste, etwa
`font_family: "Georgia, serif"`. Jeder Schlüssel ist unter [Alle Einstellungen](/de/reference/settings) beschrieben.

## Kopf- und Fußzeilen im Front Matter {#headers-and-footers-in-front-matter}

Eine Kopfzeile im Front Matter wird mit der Kopfzeile aus Ihren Einstellungen kombiniert:

- Bereichsschlüssel wie `height`, `color` oder `border_bottom` ersetzen denselben Schlüssel aus den Einstellungen.
- Eine Zone (`left`, `center`, `right`), die Sie setzen, ersetzt diese ganze Zone. Die anderen Zonen bleiben.
- `header: null` oder `footer: null` entfernt sie für dieses Dokument.

```yaml
pdf:
  header: null
  footer:
    center_text: "Draft, page {page}"
```

Verwenden Sie dieselbe Form wie in Ihrer Einstellungsdatei. Wenn die Einstellungsdatei eine Zone in der strukturierten Form
(`left:`) füllt, ersetzt ein flacher Schlüssel wie `left_text:` im Front Matter sie nicht; schreiben Sie dort ebenfalls
`left:`. Jede Zone enthält nur einen flachen Schlüssel: Um Text gegen ein Bild zu tauschen, verwenden Sie die strukturierte Form. Siehe
[Kopf- und Fußzeile](/de/advanced/header-footer).

Bildpfade im Front Matter sind relativ zur Markdown-Datei.

## Titel, Autor und Datum {#title-author-and-date}

| Feld | Verwendet für |
|---|---|
| `title` | `{title}` und den Titel des PDFs. Fehlt es, wird die erste Überschrift `# heading` verwendet, dann der Dateiname. |
| `author` | `{author}`. Eine Liste von Autoren wird mit Kommas verbunden. Es ersetzt den `author` Ihrer Einstellungsdatei; `author: none` gibt in diesem Dokument keinen Autor aus. |
| `date` | Nichts in Kopf- oder Fußzeilen: `{date}` gibt immer das Datum des Exports aus. Verwenden Sie für ein festes Datum eine eigene Variable. |

## Eigene Variablen {#custom-variables}

Jedes andere Feld der obersten Ebene wird zu einem Platzhalter mit demselben Namen:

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

Regeln:

- Bei Namen spielt Groß- und Kleinschreibung keine Rolle: `Client:` wird als `{client}` verwendet.
- Verwenden Sie nur Buchstaben, Ziffern und Unterstriche. `{project-code}` wird nicht erkannt; schreiben Sie
  `project_code`.
- Verwenden Sie einfachen Text oder Zahlen als Werte. Listen und verschachtelte Objekte werden nicht gut ausgegeben. Setzen Sie Datumsangaben
  der Form `"2026-03-12"` in Anführungszeichen, sonst macht YAML daraus ein langes Datum mit Uhrzeit.
- `title`, `author`, `date` und `pdf` sind reserviert. Verwenden Sie die eingebauten Namen `page`,
  `pages`, `time`, `datetime` oder `filename` nicht noch einmal.
- Ein Platzhalter ohne passendes Feld wird unverändert ausgegeben, samt geschweifter Klammern. Prüfen Sie die Schreibweise, wenn
  Sie `{clinet}` im PDF sehen.

Platzhalter funktionieren nur im Text von Kopf- und Fußzeile, nicht im Text des Dokuments. Die vollständige Liste steht unter
[Platzhalter](/de/reference/placeholders). Ein vollständiges Beispiel steht unter
[Rezepte](/de/advanced/recipes#custom-variables).

## Tipps zu YAML {#yaml-tips}

Setzen Sie einen Wert in Anführungszeichen, wenn er mit `{` oder `@` beginnt oder `: ` oder ` #` enthält:

```yaml
center_text: "{title}"        # right
center_text: {title}          # wrong: YAML reads this as an object
note: "Status: draft"         # right
```

Wenn das YAML selbst ungültig ist, wird das ganze Front Matter ignoriert und der Export läuft mit Ihren
Einstellungen. Probleme im Block `pdf:` werden in das Debug-Log geschrieben: Führen Sie den Export mit
`MARKDOWN_PDF_DEBUG=1` aus und lesen Sie `markdown-pdf-debug.log` in Ihrem temporären Ordner.
