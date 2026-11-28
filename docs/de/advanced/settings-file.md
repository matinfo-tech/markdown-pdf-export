# Einstellungsdatei {#settings-file}

Für alle, die ihre Einstellungen von Hand bearbeiten, pro Projekt andere Einstellungen nutzen oder verstehen wollen, welche Einstellung Vorrang hat.

Eine Einstellungsdatei ist eine kleine JSON-Datei. Diese hier ist vollständig:

```json
{
  "$schema": "https://markdown-pdf.matinfo.tech/schema/settings.schema.json",
  "look": "report",
  "font": "serif",
  "template": "simple"
}
```

Studio und `init` schreiben diese Datei für Sie, und `init --from` installiert eine, die Sie heruntergeladen haben. Jeder Export liest sie: die Kommandozeile, Editor-Tasks und
die Werkzeuge für KI-Assistenten.

## Wo sie liegt {#where-it-lives}

| System | Pfad |
|---|---|
| macOS, Linux | `~/.config/markdown-pdf-export/settings.json` (oder `$XDG_CONFIG_HOME/markdown-pdf-export/settings.json`, wenn `XDG_CONFIG_HOME` gesetzt ist) |
| Windows | `%APPDATA%\markdown-pdf-export\settings.json` |

Die Datei ist optional. Ohne sie gelten die eingebauten Standardwerte (A4, 15 mm Ränder, keine Kopf- oder
Fußzeile).

Um stattdessen eine andere Datei zu verwenden, setzen Sie `MARKDOWN_PDF_SETTINGS` auf einen Dateipfad oder auf JSON direkt im Wert. Die
Benutzerdatei wird dann gar nicht gelesen:

```sh
MARKDOWN_PDF_SETTINGS=~/work/pdf-settings.json npx -y markdown-pdf-export report.md
```

## Mit init erstellen {#create-it-with-init}

```sh
npx -y markdown-pdf-export init
```

In einem Terminal fragt `init` nach einem Seitenstil, einer Schrift, einer Kopf- und Fußzeile, dem Papierformat und einem
optionalen Logo. Mit Flags fragt es nichts:

```sh
npx -y markdown-pdf-export init --look report --font serif --template simple
npx -y markdown-pdf-export init --template corporate --project
```

| Flag | Wirkung |
|---|---|
| `--look <name>` | Preset für den Seitenstil (siehe unten). |
| `--font <name>` | Preset für die Schrift (siehe unten). |
| `--template <name>` | Preset für Kopf- und Fußzeile. Standard: `minimal`. |
| `--project` | Schreibt `.markdown-pdf.json` in den aktuellen Ordner statt in die Benutzerdatei. |
| `--force` | Überschreibt eine vorhandene Datei. Ohne dieses Flag verweigert `init` das. |
| `--list` | Gibt die Namen der Vorlagen aus und beendet sich. |

Mit `--look` oder `--font` schreibt `init` die Kurzform, die oben auf dieser Seite steht. Mit
`--template` allein kopiert es die ganze Vorlage, damit Sie jede Zeile bearbeiten können.

### Eine vorhandene Datei installieren {#install-a-file-you-already-have}

Wenn Sie Ihre Einstellungen mit [Online gestalten](/de/online) entworfen oder eine Einstellungsdatei von einer Kollegin oder einem Kollegen bekommen haben,
prüft `init --from` sie und legt sie dort ab, wo das Tool sie sucht:

```sh
npx -y markdown-pdf-export init --from ~/Downloads/settings.json
npx -y markdown-pdf-export init --from ~/Downloads/settings.json --project
```

| Verhalten | Detail |
|---|---|
| Ziel | Die Benutzerdatei, oder mit `--project` die Datei `.markdown-pdf.json` im aktuellen Ordner. |
| Prüfung | Die Datei muss ein JSON-Objekt sein. Ungültiges JSON bricht mit einem Fehler ab und schreibt nichts. Ein unbekannter Preset-Name (etwa `"look": "fancy"`) gibt eine Warnung aus; die Datei wird trotzdem installiert. |
| Inhalt | Wird so kopiert, wie sie geschrieben ist (nichts wird umgeschrieben). Eine Byte Order Mark wird entfernt. |
| Vorhandene Datei | Wird verweigert, außer Sie fügen `--force` hinzu. Mit `--force` bleibt die alte Datei daneben als `settings.json.bak` erhalten. |
| Logo | Bildpfade sind relativ zur Zieldatei. Wenn ein Logo, das die Datei nennt, nicht existiert, gibt `init` aus, wohin es gehört, zum Beispiel `…/markdown-pdf-export/assets/logo.png`. |

`--from` lässt sich nicht mit `--look`, `--font` oder `--template` kombinieren.

## Projekteinstellungen {#project-settings}

Legen Sie eine Datei `.markdown-pdf.json` in einen Projektordner, um die Einstellungen für die Dokumente darin zu ändern.
Sie verwendet dieselben Schlüssel wie die Benutzerdatei.

```json
{
  "template": "corporate",
  "page_format": "Letter"
}
```

Für jedes Dokument sucht das Tool die nächstgelegene `.markdown-pdf.json` im Ordner des Dokuments,
dann in jedem übergeordneten Ordner. Nur die nächstgelegene wird verwendet. Sie wird Schlüssel für Schlüssel mit der Benutzerdatei
kombiniert: Schlüssel, die Sie setzen, ersetzen dieselben Schlüssel aus der Benutzerdatei, und verschachtelte Objekte wie `margin` oder
`header` werden zusammengeführt. Um etwas zu entfernen, das die Benutzerdatei setzt, etwa ihre Kopfzeile, schreiben Sie
`"header": null`.

Um eine Projektdatei in Studio zu bearbeiten, führen Sie in diesem Ordner `npx -y markdown-pdf-export studio --project` aus.

## Welche Einstellung Vorrang hat {#which-setting-wins}

Von der niedrigsten zur höchsten Priorität:

1. Eingebaute Standardwerte.
2. Die Benutzerdatei, oder `MARKDOWN_PDF_SETTINGS`, oder `--settings` auf der Kommandozeile (jede davon ersetzt die
   Benutzerdatei).
3. Die nächstgelegene Projektdatei `.markdown-pdf.json`.
4. Optionen für einen einzelnen Export: Flags auf der Kommandozeile wie `--orientation landscape` oder die Argumente, die ein
   KI-Assistent an das Export-Werkzeug übergibt.
5. Der Block `pdf:` im Front Matter des Dokuments. Siehe [Pro Dokument](/de/advanced/per-document).

## Kurze Presets {#short-presets}

Vier Schlüssel setzen viele Dinge auf einmal. Schreiben Sie die Schlüssel, die Sie ändern wollen, daneben: Schlüssel, die in
derselben Datei stehen, haben immer Vorrang vor einem Preset.

### look: der Seitenstil {#look-the-page-style}

| Wert | Beschreibung |
|---|---|
| `clean` | Standard. Im Stil von GitHub, neutral. |
| `report` | Serifen-Überschriften, kräftige Titellinie. Geschäftsberichte. |
| `academic` | Serifen-Fließtext, Blocksatz, sparsame Farbe, 25 mm Ränder. Fachartikel und Abschlussarbeiten. |
| `compact` | Dicht und klein, 10 mm Ränder. Mehr Text pro Seite. |
| `technical` | Gerahmte Codeblöcke, blaue Akzente. Dokumente mit Code. |

Ein Seitenstil setzt `stylesheet_path`, und manche Seitenstile setzen auch `highlight_style` und `margin`. Siehe
[Gestaltung](/de/advanced/styling).

### font und heading_font: die Schriften {#font-and-heading-font-the-fonts}

`font` setzt die Schrift für den Text, `heading_font` die für die Titel (h1 bis h6). Beide nehmen dieselben Werte an:

| Wert | Verwendet die erste installierte Schrift aus |
|---|---|
| `sans` | Systemschrift der Oberfläche, Segoe UI, Helvetica, Arial |
| `serif` | Georgia, Times New Roman, Times |
| `book` | Iowan Old Style, Palatino, Book Antiqua, Georgia |
| `humanist` | Seravek, Gill Sans, Ubuntu, Calibri, DejaVu Sans |
| `geometric` | Avenir, Montserrat, Corbel, Century Gothic |
| `office` | Aptos, Calibri, Carlito, Segoe UI, Arial (die Schriften von Microsoft Office) |
| `mono` | SF Mono, Menlo, Consolas |
| `system` | die Systemschrift der Oberfläche |

Für jede andere Schrift verwenden Sie `font_family` und `heading_font_family` mit einer CSS-Schriftliste.

### template: die Kopf- und Fußzeile {#template-the-header-and-footer}

Werte: `minimal`, `simple`, `corporate`, `academic`, `two-logo`. Jeder wird mit einer Zeichnung
unter [Rezepte](/de/advanced/recipes) gezeigt. Wenn `template` und `look` beide die Ränder setzen, hat die Vorlage Vorrang.

## Pfade in einer Einstellungsdatei {#paths-inside-a-settings-file}

Relative Pfade in einer Einstellungsdatei (`stylesheet_path`, `assets_directory`, Bilder in Kopf- und Fußzeile)
sind relativ zum Ordner dieser Einstellungsdatei. Ein Logo neben Ihrer Benutzerdatei kann als
`"logo.svg"` geschrieben werden. Pfade, die mit `~/` beginnen, gehen von Ihrem Home-Ordner aus.

Um Bilder gemeinsam zu nutzen, setzen Sie einmal `assets_directory` und schreiben dann `@/` vor einen Bildnamen, zum Beispiel
`"@/logo.svg"`. Das funktioniert auch im Front Matter eines Dokuments. Siehe
[Der Assets-Ordner](/de/advanced/header-footer#the-assets-folder).

## Autovervollständigung {#autocomplete}

Behalten Sie die Zeile `$schema` ganz oben. VS Code, Zed und andere Editoren mit einem JSON-Language-Server
vervollständigen dann die Schlüssel, listen die erlaubten Werte auf und unterstreichen Fehler.

Alle Schlüssel sind unter [Alle Einstellungen](/de/reference/settings) aufgeführt.

## Prüfen, was verwendet wird {#check-what-is-used}

```sh
npx -y markdown-pdf-export doctor docs/report.md
```

`doctor` listet die geladenen Einstellungsdateien auf, jeden JSON-Fehler darin und den gefundenen Browser. Mit einer
Markdown-Datei bezieht es die Projektdatei für dieses Dokument ein. `--json` gibt die wirksamen
Einstellungen aus. Ein unbekannter Preset-Name (zum Beispiel `"look": "fancy"`) gibt eine Warnung aus und wird ignoriert.
