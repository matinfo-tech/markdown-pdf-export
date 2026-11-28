# Kommandozeile {#command-line}

Für alle, die aus einem Terminal, einem Skript oder einer CI exportieren und jeden Befehl und jede Option kennen möchten.

```sh
npx -y markdown-pdf-export report.md
```

Das schreibt `report.pdf` neben `report.md` und gibt seinen Pfad aus. `npx -y` lädt das Paket beim
ersten Mal herunter und verwendet es danach wieder. Nach `npm install -g markdown-pdf-export` lautet der Befehl
einfach `markdown-pdf-export`. Node.js 20 oder neuer wird benötigt.

## Befehle {#commands}

| Befehl | Was er tut |
|---|---|
| `markdown-pdf-export <file.md> [options]` | Exportiert eine Datei. |
| `markdown-pdf-export` | In einem Terminal: ein kurzes Menü (Editor einrichten, Studio öffnen, prüfen, Hilfe). |
| `markdown-pdf-export studio [--project] [--file <doc.md>] [--no-project-settings] [--port <n>] [--no-open] [--embedded]` | Öffnet [Studio](/de/studio). `--project` bearbeitet `./.markdown-pdf.json`; `--file` zeigt eine Vorschau Ihres eigenen Dokuments (mit der `.markdown-pdf.json` in seiner Nähe, außer bei `--no-project-settings`); `--no-open` gibt nur den Link aus; `--embedded` ist für [Editoren, die Studio in ihrem eigenen Panel zeigen](#studio-inside-an-editor). |
| `markdown-pdf-export init [--look <n>] [--font <n>] [--template <n>] [--project] [--force] [--list]` | Erstellt die Einstellungsdatei. Siehe [Einstellungsdatei](/de/advanced/settings-file#create-it-with-init). |
| `markdown-pdf-export init --from <file> [--project] [--force]` | Installiert eine Einstellungsdatei, die Sie bereits haben, etwa die aus [Online gestalten](/de/online). Siehe [Eine vorhandene Datei installieren](/de/advanced/settings-file#install-a-file-you-already-have). |
| `markdown-pdf-export setup [zed\|vscode\|cursor\|claude-code\|claude-desktop\|copilot-cli\|all] [--write\|--print]` | Richtet den Export-Task und die KI-Werkzeuge in den gefundenen Editoren ein. In einem Terminal fragt der Befehl Editor für Editor und überspringt, was bereits eingerichtet ist. `--write` richtet alles ohne Nachfrage ein; `--print` zeigt nur, was hinzuzufügen ist. Fehlende Dateien werden erstellt, und der eigene Befehl des Editors wird ausgeführt. In einer vorhandenen Datei wird nur der neue Eintrag hinzugefügt (Kommentare und Formatierung bleiben erhalten, eine Kopie wird als `<file>.markdown-pdf.bak` gespeichert); eine Datei, die nicht gelesen werden kann, bleibt unverändert, und Sie erhalten den Ausschnitt zum Einfügen. In Zed fügt er außerdem ein Tastenkürzel hinzu, ⌘K ⌘E (Ctrl+K Ctrl+E). |
| `markdown-pdf-export doctor [file.md] [--json]` | Zeigt die Version und prüft Node, den Browser, die Einstellungsdateien und was in jedem Editor eingerichtet ist. |
| `markdown-pdf-export install-browser` | Lädt Chromium herunter (etwa 200 MB). Siehe [Browser](/de/advanced/browser). |
| `markdown-pdf-export mcp` | Läuft als Werkzeug-Server für Assistenten. Siehe [Werkzeuge für KI-Assistenten (MCP)](/de/advanced/assistant-tools). |
| `markdown-pdf-export --help`, `--version` | Zeigt die Hilfe oder die Version. |

## Export-Optionen {#export-options}

Jede Option ist auch ein Einstellungsschlüssel (mit `_` statt `-` geschrieben). Eine Option, die in der Kommandozeile
angegeben wird, hat Vorrang vor den Einstellungsdateien; das Front Matter hat Vorrang vor beiden.

| Option | Wert |
|---|---|
| `-o`, `--output`, `--output-path <file.pdf>` | Ausgabedatei. |
| `--page-format <name>` | `A4`, `Letter`, `Legal`, `Tabloid`, `Ledger`, `A0` bis `A6`. |
| `--orientation <name>` | `portrait` oder `landscape`. |
| `--margin <size or json>` | `20mm` für alle Seiten oder `'{"top":"25mm"}'`. |
| `--scale <n>` | Zoom des Inhalts, Standard `1`. |
| `--page-ranges <ranges>` | Zu behaltende Seiten, zum Beispiel `'1-5, 8'`. |
| `--print-background` | Hintergrundfarben drucken (standardmäßig eingeschaltet). |
| `--font-family <css>` | Textschrift, als CSS-Schriftliste. |
| `--heading-font-family <css>` | Schrift der Titel. |
| `--accent-color <#hex>` | Designfarbe der Seitenstile `report` und `technical`. |
| `--stylesheet-path <file.css>` | Ihr CSS, relativ zur Markdown-Datei. |
| `--include-default-styles` | Das eingebaute Stylesheet verwenden (standardmäßig eingeschaltet). |
| `--highlight` | Codeblöcke einfärben (standardmäßig eingeschaltet). |
| `--highlight-style <theme.css>` | Farbschema für Code, zum Beispiel `monokai.css`. |
| `--breaks` | Jede neue Zeile ist ein Zeilenumbruch. |
| `--emoji` | `:shortcodes:` in Emoji umwandeln (standardmäßig eingeschaltet). |
| `--math` | `$...$`-Formeln mit KaTeX zeichnen. |
| `--math-options <json>` | `'{"macros":{"\\RR":"\\mathbb{R}"}}'` |
| `--toc` | `[[toc]]` durch ein Inhaltsverzeichnis ersetzen. |
| `--toc-options <json>` | `'{"level":[2,3],"list_type":"ol"}'` |
| `--no-heading-anchors` | Überschriften keine IDs geben (standardmäßig eingeschaltet). |
| `--no-mermaid` | ` ```mermaid `-Blöcke als Code statt als Diagramme drucken (Diagramme sind standardmäßig eingeschaltet). |
| `--header <json>`, `--footer <json>` | Die Kopf- oder Fußzeile ersetzen, zum Beispiel `'{"center_text":"Page {page}"}'`. |
| `--display-header-footer` | Den Bereich für Kopf- und Fußzeile anzeigen. Nicht nötig, wenn eine Kopf- oder Fußzeile gesetzt ist. |
| `--open-after-export` | Das PDF nach dem Export öffnen. |
| `--settings <file.json or json>` | Diese Einstellungen statt der Benutzerdatei verwenden. |
| `--sanitize <safe or none>` | Rohes HTML im Dokument: `safe` (Standard) oder `none`, siehe [Rohes HTML und Sicherheit](/de/advanced/content#raw-html-and-safety). |
| `--no-project-settings` | `.markdown-pdf.json`-Dateien ignorieren. Für Dokumente, denen Sie nicht vertrauen: Eine Projektdatei kann die [Sicherheit für rohes HTML](/de/advanced/content#raw-html-and-safety) ausschalten. |
| `--watch` | Erneut exportieren, wenn sich die Datei oder eine Einstellungsdatei ändert. |
| `--json` | Das Ergebnis als JSON statt des PDF-Pfads ausgeben, siehe [Ausgabe und Exit-Codes](#output-and-exit-codes). Nicht mit `--watch`. |

Ja/Nein-Optionen akzeptieren `--toc`, `--toc=true`, `--toc=false` und `--no-toc`. JSON-Werte brauchen in einer POSIX-Shell
einfache Anführungszeichen.

Was jede Option im Detail tut: [Alle Einstellungen](/de/reference/settings).

### Wohin das PDF geht {#where-the-pdf-goes}

Ohne `-o` landet das PDF neben der Markdown-Datei, oder in `output_directory`, wenn die Einstellungen
eines festlegen (relativ zur Markdown-Datei). Ein relativer `-o`-Pfad ist ebenfalls relativ zum Ordner der Markdown-Datei,
nicht zum aktuellen Ordner. Fehlende Ordner werden erstellt.

### --settings {#settings}

`--settings` nimmt eine JSON-Datei oder Inline-JSON. Es ersetzt die Benutzerdatei (und
`MARKDOWN_PDF_SETTINGS`); eine `.markdown-pdf.json` des Projekts gilt weiterhin zusätzlich. Es liest dieselben
Schlüssel wie eine Einstellungsdatei, einschließlich der Presets `look`, `font`, `heading_font` und `template`.
Fügen Sie `--no-project-settings` hinzu, um auch die Projektdatei zu überspringen.

### --watch {#watch}

`npx -y markdown-pdf-export notes.md --watch` exportiert einmal und dann jedes Mal erneut, wenn Sie die
Markdown-Datei oder eine von ihr verwendete Einstellungsdatei speichern. Beenden Sie es mit Ctrl+C.

## Umgebungsvariablen {#environment-variables}

| Variable | Wert |
|---|---|
| `MARKDOWN_PDF_SETTINGS` | Inline-JSON oder ein Pfad zu einer JSON-Datei, verwendet statt der Benutzer-Einstellungsdatei. |
| `MARKDOWN_PDF_BROWSER` | `chrome`, `msedge`, `chromium` oder der Pfad zu einem Browser. Siehe [Browser](/de/advanced/browser). |
| `MARKDOWN_PDF_DEBUG` | `1` schreibt `markdown-pdf-debug.log` in den temporären Ordner; ein Dateipfad schreibt dorthin. |

## Ausgabe und Exit-Codes {#output-and-exit-codes}

Bei Erfolg wird auf der Standardausgabe nur der PDF-Pfad ausgegeben. Meldungen und Fehler gehen auf
die Standardfehlerausgabe.

Mit `--json` ist die Standardausgabe stattdessen ein einziges JSON-Objekt, für Skripte und Editoren:

```json
{
  "input_path": "/work/notes.md",
  "output_path": "/work/notes.pdf",
  "page_format": "A4",
  "sanitize": "safe",
  "removed_html": ["<script>"],
  "diagram_errors": [],
  "settings_files": ["/home/me/.config/markdown-pdf-export/settings.json"]
}
```

`removed_html` listet das rohe HTML auf, das der [sichere Modus](/de/advanced/content#raw-html-and-safety)
entfernt hat, `diagram_errors` die Mermaid-Diagramme, die als Code belassen wurden, und `settings_files` die Einstellungsdateien,
die verwendet wurden. Das Objekt hat noch einige weitere Schlüssel (Ränder, Ausrichtung, Skalierung).

| Code | Bedeutung |
|---|---|
| `0` | Erfolg. |
| `1` | Der Export ist fehlgeschlagen (Datei nicht gefunden, kein Browser, Fehler beim Rendern). `doctor` gibt ebenfalls `1` zurück, wenn etwas behoben werden muss. |
| `2` | Falsche Verwendung: unbekannte Option, ungültiger Wert, fehlende Datei. |

## Studio in einem Editor {#studio-inside-an-editor}

Eine Editor-Erweiterung kann [Studio](/de/studio) in ihrem eigenen Panel statt in einem Browser-Tab zeigen. Starten Sie es
mit `markdown-pdf-export studio --embedded`: Es öffnet sich kein Browser, der private Link wird wie gewohnt auf der
Standardausgabe ausgegeben, und die Schritte *Add to my editor* sind ausgeschaltet.

Die Erweiterung behält das Token dieses Links für sich und sendet die `/api/...`-Anfragen von Studio im
Namen der Seite. Drei Dinge gibt es dafür:

- **Welches Dokument gezeichnet wird.** Der Body eines `POST /api/preview` kann
  `"source": { "file": "/absolute/doc.md", "text": "…" }` neben `settings` enthalten. `file` ist das
  Dokument für die Vorschau; `text` wird, wenn angegeben, anstelle dessen gezeichnet, was die Datei auf der Festplatte enthält (noch nicht
  gespeicherter Text). Die Antwort hat einen Header `X-Preview-Name`. Ein Studio, das ohne `--embedded` gestartet wurde,
  lehnt `source` ab.
- **Was die Vorschau verändert hat.** Jede Vorschau-Antwort hat einen Header `X-Preview-Report`:
  URL-codiertes JSON mit `removed_html` und `diagram_errors`, wie bei `--json` oben.
- **Seiten-Hooks.** Ein Ereignis `studio:refresh` auf `window` zeichnet die Vorschau erneut. Wenn
  `window.studioHost.showPdf(blob)` existiert, bevor das Skript von Studio läuft, wird es mit jedem
  PDF aufgerufen, anstelle der eingebauten Viewer-Frames, und gibt ein Promise zurück.

## Skripte {#scripts}

Jede Markdown-Datei eines Ordners nach `build/` exportieren:

```sh
mkdir -p build
for f in docs/*.md; do
  npx -y markdown-pdf-export "$f" -o "$PWD/build/$(basename "${f%.md}").pdf"
done
```

## CI {#ci}

GitHub Actions unter Ubuntu hat Google Chrome bereits, daher genügt Folgendes:

```yaml
- uses: actions/setup-node@v4
  with:
    node-version: 22
- run: npx -y markdown-pdf-export doctor || npx -y markdown-pdf-export install-browser
- run: npx -y markdown-pdf-export README.md -o "$PWD/dist/README.pdf"
```

`doctor` schlägt fehl, wenn kein Browser gefunden wird, was den Download auslöst. Committen Sie eine
`.markdown-pdf.json` in das Repository, damit die CI dieselben Einstellungen verwendet wie Sie.
