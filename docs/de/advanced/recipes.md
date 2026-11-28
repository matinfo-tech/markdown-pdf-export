# Rezepte {#recipes}

Für alle, die mit einer fertigen Kopf- und Fußzeile beginnen möchten.

Jedes Rezept unten ist eine Vorlage, die mit dem Paket ausgeliefert wird. Sie können eine auf zwei Arten verwenden:

- Kurz: Fügen Sie `"template": "<name>"` zu Ihrer [Einstellungsdatei](/de/advanced/settings-file) hinzu. Schlüssel, die Sie
  daneben schreiben, haben Vorrang, sodass Sie eine Zeile der Vorlage ändern können.
- Vollständige Kopie: Führen Sie `npx -y markdown-pdf-export init --template <name>` aus, um die ganze Vorlage in
  Ihre Einstellungsdatei zu schreiben und sie dort zu bearbeiten. Fügen Sie `--project` hinzu, um stattdessen `.markdown-pdf.json` im aktuellen Ordner
  zu schreiben, und `--force`, um eine vorhandene Datei zu ersetzen.

Wie die Schlüssel funktionieren: [Kopf- und Fußzeile](/de/advanced/header-footer).

## Minimal {#minimal}

Seitenzahlen unten und sonst nichts. Gut für Notizen und Entwürfe.

<LayoutDiagram template="minimal" />

<<< @/../templates/minimal.json

So verwenden Sie sie: `"template": "minimal"` in der Einstellungsdatei oder `npx -y markdown-pdf-export init --template minimal`.

## Einfach {#simple}

Titel und Datum oben, „Page x of y“ unten. Gut für die meisten Dokumente.

<LayoutDiagram template="simple" />

<<< @/../templates/simple.json

So verwenden Sie sie: `"template": "simple"` in der Einstellungsdatei oder `npx -y markdown-pdf-export init --template simple`.

## Unternehmen {#corporate}

Firmenlogo, Titel und ausgeschriebenes Datum oben mit einer blauen Linie. Für Berichte und Briefe, die nach außen gehen.

<LayoutDiagram template="corporate" />

<<< @/../templates/corporate.json

Legen Sie Ihr Logo unter `assets/company-logo.svg` neben der Einstellungsdatei ab, oder ändern Sie `left_image`.

So verwenden Sie sie: `"template": "corporate"` in der Einstellungsdatei oder `npx -y markdown-pdf-export init --template corporate`.

## Akademisch {#academic}

Autor und Titel in kleiner Kursivschrift oben, Seitenzahl zentriert unten, Text im Stil von Times und
Ränder von 25 mm. Für wissenschaftliche Arbeiten und Abschlussarbeiten. Setzen Sie `author` im Front Matter.

<LayoutDiagram template="academic" />

<<< @/../templates/academic.json

So verwenden Sie sie: `"template": "academic"` in der Einstellungsdatei oder `npx -y markdown-pdf-export init --template academic`. Kombinieren Sie sie mit `"look": "academic"` für den
passenden Stil des Textkörpers.

## Zwei Logos {#two-logos}

Ihr Logo links, das Logo eines Partners rechts, der Titel dazwischen und eine Fußzeile „Confidential“.
Für gemeinsame Projekte und Vereinbarungen.

<LayoutDiagram template="two-logo" />

<<< @/../templates/two-logo.json

Legen Sie `our-logo.svg` und `partner-logo.svg` in einen Ordner `assets` neben der Einstellungsdatei, und ändern Sie
„Company Name“ in `left_text`.

So verwenden Sie sie: `"template": "two-logo"` in der Einstellungsdatei oder `npx -y markdown-pdf-export init --template two-logo`.

## Eigene Variablen {#custom-variables}

Drucken Sie Werte aus jedem Dokument, etwa einen Kundennamen oder eine Versionsnummer, in der Kopf- und
Fußzeile. Schreiben Sie das Layout einmal in die Einstellungsdatei:

```json
{
  "margin": { "top": "25mm", "bottom": "20mm" },
  "header": {
    "height": "15mm",
    "padding": "0 15mm",
    "border_bottom": "1px solid #ddd",
    "left_text": "{client}",
    "center_text": "{title}",
    "right_text": "{project_code}"
  },
  "footer": {
    "height": "10mm",
    "padding": "0 15mm",
    "font_size": "8px",
    "color": "#666",
    "left_text": "Version {version}, {status}",
    "right_text": "Page {page} of {pages}"
  }
}
```

Füllen Sie dann die Werte im Front Matter jedes Dokuments aus:

```markdown
---
title: Website redesign proposal
client: Acme Corp
project_code: ACM-2041
version: "1.2"
status: Draft
---

# Website redesign proposal
```

Die Kopfzeile zeigt „Acme Corp“, den Titel und „ACM-2041“; die Fußzeile zeigt „Version 1.2, Draft“ und die
Seitenzahlen. Ein Dokument, dem eines dieser Felder fehlt, zeigt den Platzhalter so, wie er geschrieben ist; geben Sie daher jedem
Dokument dieselben Felder.

Die Regeln für die Feldnamen (Buchstaben, Ziffern und Unterstriche; unabhängig von Groß- und Kleinschreibung; reservierte Namen) stehen
unter [Optionen pro Dokument](/de/advanced/per-document#custom-variables).
