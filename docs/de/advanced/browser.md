# Browser {#browser}

Für alle, die wählen möchten, welcher Browser das PDF zeichnet, oder die „No usable Chrome/Chromium browser found“ sehen.

Das PDF wird von einem Chromium-basierten Browser gezeichnet, der im Hintergrund läuft. Ihr Standardbrowser ändert sich
nicht, und es wird nichts heruntergeladen, solange Sie nicht darum bitten.

## Welcher Browser verwendet wird {#which-browser-is-used}

Ohne jede Einstellung wird der erste verwendet, der startet:

1. Google Chrome
2. Microsoft Edge
3. Chromium, heruntergeladen mit `install-browser`

Firefox und Safari können das PDF nicht zeichnen. Wenn Sie diese verwenden, installieren Sie zusätzlich Chrome oder Edge, oder
laden Sie einmalig Chromium herunter:

```sh
npx -y markdown-pdf-export install-browser
```

Der Download umfasst etwa 200 MB und erfolgt einmalig. Wenn Sie mit einem Assistenten arbeiten, bitten Sie ihn, den Browser zu installieren:
Er ruft das Werkzeug `install_browser_markdown_pdf` auf, sodass kein Terminal nötig ist.

## Einen Browser wählen {#choose-a-browser}

Setzen Sie `MARKDOWN_PDF_BROWSER`, um nur einen Browser zu versuchen:

| Wert | Browser |
|---|---|
| `chrome` | Google Chrome |
| `msedge` | Microsoft Edge |
| `chrome-beta`, `chrome-dev`, `chrome-canary` | ein Vorschaukanal von Chrome |
| `msedge-beta`, `msedge-dev`, `msedge-canary` | ein Vorschaukanal von Edge |
| `chromium` | das Chromium aus `install-browser` |
| ein Dateipfad | dieses Browserprogramm |

```sh
MARKDOWN_PDF_BROWSER=msedge npx -y markdown-pdf-export report.md
```

Andere Chromium-basierte Browser (Brave, Vivaldi, ein Chromium-Build) funktionieren mit einem Pfad zum Programm,
werden vom Projekt aber nicht getestet. Unter macOS:

```sh
MARKDOWN_PDF_BROWSER="/Applications/Brave Browser.app/Contents/MacOS/Brave Browser" \
  npx -y markdown-pdf-export report.md
```

Setzen Sie die Variable in einem Editor-Task oder einem Assistenten-Eintrag im `env`-Block (bei VS-Code-Tasks innerhalb von
`options`):

```json
"env": { "MARKDOWN_PDF_BROWSER": "msedge" }
```

## Prüfen, welcher Browser verwendet wird {#check-which-browser-is-used}

```sh
npx -y markdown-pdf-export doctor
```

Die Zeile „Browser“ zeigt, ob ein Browser gefunden wurde, und seine Version. `doctor --json` zeigt außerdem
`launch_options`: `{"channel":"chrome"}` für Chrome, `{"channel":"msedge"}` für Edge,
`{"channel":"chromium"}` für das heruntergeladene Chromium, `{"executablePath":"..."}` für einen Pfad.

## „No usable Chrome/Chromium browser found“ {#no-usable-chrome-chromium-browser-found}

Die Meldung listet jeden versuchten Browser auf und warum er fehlgeschlagen ist. Beheben Sie das auf eine dieser Arten:

1. Installieren Sie Google Chrome oder Microsoft Edge.
2. Führen Sie `npx -y markdown-pdf-export install-browser` aus.
3. Setzen Sie `MARKDOWN_PDF_BROWSER` auf einen Chromium-basierten Browser.

Wenn `MARKDOWN_PDF_BROWSER` gesetzt ist, prüfen Sie es zuerst: Nur dieser Browser wird versucht, daher führt ein falscher Pfad
zu diesem Fehler, auch wenn Chrome installiert ist.
