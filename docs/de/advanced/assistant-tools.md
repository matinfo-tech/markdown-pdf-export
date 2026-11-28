# Werkzeuge für Assistenten {#assistant-tools}

Für alle, die einen KI-Assistenten von Hand verbinden möchten oder genau wissen wollen, worum er den Exporter bitten kann.

Das Paket enthält einen MCP-Server, sodass jeder Assistent, der MCP unterstützt, Ihre Markdown-Dateien
exportieren kann. `npx -y markdown-pdf-export setup` gibt den Eintrag für jeden gefundenen Editor aus, und `--write`
fügt ihn dort hinzu, wo das sicher ist. Die geführte Variante finden Sie unter [Ihr Editor](/de/editors).

## Den Server von Hand registrieren {#register-the-server-by-hand}

Der Server kommuniziert über Standardeingabe und Standardausgabe. Jeder MCP-Client kann ihn so starten:

- Befehl: `npx`
- Argumente: `-y`, `markdown-pdf-export`, `mcp`

Die meisten Clients (Claude Desktop, Cursor und viele andere) verwenden dieses JSON:

```json
{
  "mcpServers": {
    "markdown-pdf": {
      "command": "npx",
      "args": ["-y", "markdown-pdf-export", "mcp"]
    }
  }
}
```

| Client | Wohin es gehört |
|---|---|
| Claude Desktop | `claude_desktop_config.json` (macOS: `~/Library/Application Support/Claude/`, Windows: `%APPDATA%\Claude\`) |
| Cursor | `~/.cursor/mcp.json` |
| Zed | `settings.json`, unter `"context_servers"` statt `"mcpServers"` |
| VS Code | den Befehl unten ausführen |
| Claude Code | den Befehl unten ausführen |

```sh
code --add-mcp '{"name":"markdown-pdf","command":"npx","args":["-y","markdown-pdf-export","mcp"]}'
claude mcp add --scope user markdown-pdf -- npx -y markdown-pdf-export mcp
```

Verwenden Sie nach `npm install -g markdown-pdf-export` `"command": "markdown-pdf-export"` mit
`"args": ["mcp"]`. Wenn der Editor aus dem Dock oder dem Startmenü gestartet wird und `npx` nicht findet, verwenden Sie
den vollständigen Pfad zu `npx` (oder zu `node` und `cli.mjs`); `setup` schreibt diese Pfade für Sie.

In MCP-Registern ist der Server als `io.github.matinfo-tech/markdown-pdf-export` eingetragen.

Der Server liest dieselben [Einstellungsdateien](/de/advanced/settings-file) wie die Kommandozeile. Ein `env`-Objekt
im Eintrag kann `MARKDOWN_PDF_SETTINGS`, `MARKDOWN_PDF_BROWSER` oder
`MARKDOWN_PDF_DEBUG` setzen, zum Beispiel `"env": { "MARKDOWN_PDF_BROWSER": "msedge" }`.

## Die Werkzeuge {#the-tools}

### export_markdown_pdf {#export-markdown-pdf}

Exportiert eine Markdown-Datei als PDF und gibt den PDF-Pfad zurück.

| Argument | Wert |
|---|---|
| `input_path` | Erforderlich. Die Markdown-Datei. Verwenden Sie einen absoluten Pfad: Ein relativer beginnt in dem Ordner, in dem der Server gestartet wurde. |
| `output_path` | Die PDF-Datei. Relative Pfade beginnen im Ordner der Markdown-Datei. |
| `page_format`, `orientation`, `margin`, `scale`, `page_ranges`, `print_background` | Seitenlayout. |
| `font_family`, `heading_font_family`, `stylesheet_path`, `include_default_styles` | Text und CSS. |
| `highlight`, `highlight_style` | Code-Farben. |
| `math`, `math_options`, `toc`, `toc_options`, `heading_anchors`, `breaks`, `emoji` | Inhalt. |
| `header`, `footer`, `display_header_footer` | Kopf- und Fußzeile, als JSON-Objekte. Sie ersetzen die aus den Einstellungen. |
| `open_after_export` | Das PDF nach dem Export öffnen. |

Das sind die [Optionen der Kommandozeile](/de/advanced/cli#export-options) mit `_` statt `-`. Jedes
weggelassene Argument kommt aus den Einstellungsdateien, und das Front Matter des Dokuments hat Vorrang vor ihnen
allen. Die Presets `look`, `font` und `template` sind keine Argumente des Werkzeugs; setzen Sie sie in die Einstellungsdatei.

### doctor_markdown_pdf {#doctor-markdown-pdf}

Meldet, ob ein Browser gefunden wurde und welcher, welche Einstellungsdateien geladen wurden, und die
wirksamen Einstellungen. Optionales Argument: `input_path`, um die Projekteinstellungen dieses
Dokuments einzubeziehen.

### install_browser_markdown_pdf {#install-browser-markdown-pdf}

Lädt Chromium herunter (etwa 200 MB), den Browser, der das PDF zeichnet. Der Assistent verwendet dieses Werkzeug, wenn kein
Chrome oder Edge gefunden wird, nachdem er Sie gefragt hat. Wenn bereits ein Browser funktioniert, wird nichts heruntergeladen,
außer `force` ist `true`. Ein langer Download läuft im Hintergrund weiter: Das Werkzeug antwortet
`installing`, und `doctor_markdown_pdf` meldet, wann er fertig ist.

### open_studio_markdown_pdf {#open-studio-markdown-pdf}

Öffnet [Studio](/de/studio) in Ihrem Browser und gibt seinen privaten Link zurück. Was Sie dort speichern, gilt
für den nächsten Export, ohne den Server neu zu starten.

| Argument | Wert |
|---|---|
| `file` | Eine Markdown-Datei für die Vorschau statt des Beispiels. |
| `project_folder` | Die `.markdown-pdf.json` dieses Ordners statt Ihrer Benutzereinstellungen bearbeiten. |
| `open_browser` | `false`, um nur den Link zurückzugeben. |

Studio läuft in einem eigenen Prozess und beendet sich von selbst einige Minuten, nachdem Sie seine Seite geschlossen haben.

## Beispiel-Prompts {#example-prompts}

```text
Export this file to PDF.
Export docs/guide.md to PDF in landscape on Letter paper, with a table of contents.
Export report.md with the monokai code theme and "Page {page} of {pages}" in the footer.
Export this file to PDF with maths, and save it as build/notes.pdf.
Run doctor_markdown_pdf and tell me which browser and settings are used.
Open Studio so I can design my pages.
Open Studio with report.md as the preview, for this project only.
```

Der Assistent macht aus Ihrer Bitte Argumente für die Werkzeuge. Alles andere kommt aus Ihren Einstellungsdateien.

## Wenn die Werkzeuge nicht erscheinen {#when-the-tools-do-not-show-up}

Prüfen Sie, ob `npx -y markdown-pdf-export --help` in einem Terminal funktioniert, und starten Sie dann den Server über die
Serverliste des Clients neu, oder starten Sie den Editor neu. Bei „No usable Chrome/Chromium browser found“ siehe
[Browser](/de/advanced/browser). Weitere Hilfe: [Hilfe](/de/help).
