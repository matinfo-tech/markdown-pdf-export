# Inhalt {#content}

Für alle, die Formeln oder Diagramme schreiben, ein Inhaltsverzeichnis möchten oder wissen wollen, wie Emoji und Zeilenumbrüche behandelt werden.

Jede Funktion unten wird in Ihrer [Einstellungsdatei](/de/advanced/settings-file) eingeschaltet, im
[Front Matter](/de/advanced/per-document) eines Dokuments unter `pdf:` oder für einen einzelnen Export mit einer Option der Kommandozeile.

## Mathe {#maths}

```json
{ "math": true }
```

Oder `math: true` unter `pdf:` im Front Matter, oder `--math` für einen einzelnen Export. Schreiben Sie dann LaTeX zwischen
Dollarzeichen:

```markdown
The area of a circle is $A = \pi r^2$.

$$
\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}
$$
```

`$...$` ist eine Formel im Text, `$$...$$` ist ein zentrierter Block. Formeln werden mit
[KaTeX](https://katex.org/docs/supported) gezeichnet; seine Schriften werden in das PDF eingebettet.

`math_options` legt Kürzel fest (`macros`) und was bei einem LaTeX-Fehler geschieht. Standardmäßig wird der
Fehler in Rot gedruckt und der Export läuft weiter; `throw_on_error` bricht ihn stattdessen ab.

```json
{
  "math": true,
  "math_options": {
    "macros": { "\\RR": "\\mathbb{R}", "\\eps": "\\varepsilon" },
    "throw_on_error": false,
    "error_color": "#cc0000"
  }
}
```

In JSON wird jeder Backslash doppelt geschrieben.

## Inhaltsverzeichnis {#table-of-contents}

```json
{
  "toc": true,
  "toc_options": { "level": [2, 3], "list_type": "ol" }
}
```

Setzen Sie dann `[[toc]]` in eine eigene Zeile, dort wo die Liste stehen soll:

```markdown
# Annual report

[[toc]]

## Introduction
## Results
### By region
```

Das Inhaltsverzeichnis verlinkt auf jede Überschrift, und danach folgt ein Seitenumbruch. `toc_options` ist
optional: Standard sind die Ebenen 1 bis 3 als Aufzählung (`"ul"`); `"ol"` nummeriert die Einträge.

## Links zu Überschriften {#links-to-headings}

Jede Überschrift erhält eine ID, sodass Sie innerhalb des PDFs auf sie verlinken können:

```markdown
See [the results](#results) and [regional figures](#by-region).
```

Die ID ist der Text der Überschrift in Kleinbuchstaben, ohne Satzzeichen und mit Bindestrichen statt Leerzeichen:
`## Q3: Next steps` wird zu `#q3-next-steps`. Buchstaben mit Akzent bleiben erhalten. Wiederholte Überschriften erhalten
`-1`, `-2`: `#notes`, `#notes-1`, `#notes-2`.

Um die IDs auszuschalten, setzen Sie `"heading_anchors": false` (oder übergeben Sie `--no-heading-anchors`). Das
Inhaltsverzeichnis (`toc`) braucht sie und schaltet sie wieder ein.

## Emoji {#emoji}

Emoji-Kürzel sind standardmäßig eingeschaltet: `:tada:` druckt das Konfetti-Emoji, gezeichnet mit der Emoji-Schrift
des Computers. Direkt eingegebene Emoji funktionieren ebenfalls. Setzen Sie `"emoji": false`, um Kürzel als
einfachen Text zu drucken.

## Diagramme {#diagrams}

Ein Codeblock, der mit `mermaid` markiert ist, wird als [Mermaid](https://mermaid.js.org/intro/)-Diagramm gezeichnet:
Flussdiagramme, Sequenzdiagramme, Gantt-Diagramme, Klassen- und Zustandsdiagramme, Kreisdiagramme und weitere.

````markdown
```mermaid
flowchart LR
  A[Draft] --> B{Reviewed?}
  B -->|yes| C[Publish]
  B -->|no| A
```
````

Diagramme sind standardmäßig eingeschaltet und werden offline gezeichnet, als Vektorgrafiken, die beim Zoomen scharf bleiben. Ein
Diagramm, das breiter als die Seite ist, wird passend verkleinert, und ein Diagramm wird nie auf zwei Seiten aufgeteilt.

Enthält ein Diagramm einen Fehler, wird es stattdessen als Codeblock gedruckt und der Export läuft weiter. Die
Kommandozeile gibt den Fehler aus; Assistenten erhalten ihn in `diagram_errors`. Um jeden `mermaid`-Block
als Code zu drucken, setzen Sie `"mermaid": false` (oder übergeben Sie `--no-mermaid`).

## Aufgabenlisten, Fußnoten und Hinweise {#task-lists-footnotes-and-alerts}

Diese folgen der Syntax von GitHub und sind immer eingeschaltet.

```markdown
- [x] Draft written
- [ ] Reviewed

The figures are provisional.[^1]

[^1]: Final numbers come out in March.

> [!WARNING]
> Back up your data before upgrading.
```

- **Aufgabenlisten** werden als angehakte oder leere Kontrollkästchen gedruckt.
- **Fußnoten** werden in der Reihenfolge ihrer Verwendung nummeriert und am Ende des Dokuments gesammelt, mit einem Link
  zurück zu der Stelle, an der jede zitiert wurde.
- **Hinweise** sind `[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]` und `[!CAUTION]`. Die Markierung muss
  allein in der ersten Zeile des Zitats stehen, wie auf GitHub; alles andere bleibt ein gewöhnliches Zitat.

## Zeilenumbrüche {#line-breaks}

Standardmäßig fügt Markdown die Zeilen eines Absatzes zusammen. Um eine Zeile zu beenden, schließen Sie sie mit zwei Leerzeichen oder einem
Backslash ab. Damit jede neue Zeile ein Zeilenumbruch ist, wie in einer Chat-Nachricht, setzen Sie `"breaks": true`.

## Weitere Markdown-Details {#other-markdown-details}

- HTML im Markdown bleibt erhalten, sodass `<div>`, `<br>` oder `<sup>` funktionieren, abgesehen von den wenigen Tags,
  die unter [Rohes HTML und Sicherheit](#raw-html-and-safety) aufgeführt sind. Verwenden Sie es dort, wo Markdown keine Syntax hat:
  `H<sub>2</sub>O`, `x<sup>2</sup>`, `<mark>highlighted</mark>` oder
  `<img src="chart.png" width="300">` für ein Bild in einer festen Größe.
- Bloße Webadressen werden zu Links.
- Gerade Anführungszeichen werden zu typografischen Anführungszeichen, und `--` und `...` werden zu Gedankenstrichen und Auslassungspunkten.
- Bilder im Dokument sind relativ zur Markdown-Datei.
- Codeblöcke werden eingefärbt, wenn sie eine Sprache nennen; siehe [Stile, Schriften und Code](/de/advanced/styling#code-colours).

## Rohes HTML und Sicherheit {#raw-html-and-safety}

Eine Markdown-Datei ist nicht immer von Ihnen geschrieben: Sie kann aus einem geklonten Projekt, einem Download oder von einem
Assistenten stammen. Damit ein Dokument beim Drucken keinen Code ausführen und keine Dateien lesen kann, wird rohes HTML
standardmäßig gefiltert (`"sanitize": "safe"`):

- `<script>`, `<iframe>`, `<object>`, `<applet>`, `<frameset>`, `<noembed>` und `<noframes>` werden
  zusammen mit ihrem Inhalt entfernt.
- `<embed>`, `<frame>`, `<meta>`, `<base>`, `<link>`, `<form>`, `<title>`, `<textarea>`, `<xmp>` und
  `<plaintext>` werden als Text angezeigt.
- Event-Handler wie `onclick` oder `onerror` bewirken nichts, und Links mit `javascript:`, `vbscript:` und
  `data:` (außer `data:image/...`) werden zu `#`.
- Die Seite wird mit ausgeschaltetem JavaScript gedruckt und mit einer Content Security Policy, die
  Skripte, Frames und Plugins blockiert.

Alles andere bleibt: `<div>`, `<span>`, `<img>`, `<sup>`, `<br>`, Seitenumbrüche, Inline-`style=""`
und `<style>`-Blöcke. Codeblöcke werden nie verändert. Wenn etwas entfernt wird, meldet die Kommandozeile
das, und das Assistenten-Werkzeug führt es in `removed_html` auf.

Für Dokumente, denen Sie vertrauen und die das alte Verhalten brauchen, schalten Sie den Filter in einer Einstellungsdatei aus
(Ihren Benutzereinstellungen oder der `.markdown-pdf.json` des Projekts):

```json
{ "sanitize": "none" }
```

oder für einen einzelnen Export in der Kommandozeile: `--sanitize none`. Front Matter und das Assistenten-Werkzeug
können ihn nicht ausschalten, sodass ein Dokument oder ein Prompt sich nicht selbst freischalten kann.
