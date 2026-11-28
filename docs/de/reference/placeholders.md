# Platzhalter {#placeholders}

Für alle, die Text für Kopf- und Fußzeile schreiben und den genauen Namen eines Platzhalters oder eines Tokens für das Datumsformat brauchen.

```json
{
  "header": { "left_text": "{title}", "right_text": "{date:d MMMM yyyy}" },
  "footer": { "center_text": "Page {page} of {pages}" }
}
```

## Syntax {#syntax}

| Form | Beispiel | Bedeutung |
|---|---|---|
| `{name}` | `{title}` | Wird durch den Wert ersetzt. |
| `{name:format}` | `{date:dd.MM.yyyy}` | Datum oder Uhrzeit in Ihrem eigenen Format. Nur für `date`, `time` und `datetime`. |

Bei Namen spielt Groß- und Kleinschreibung keine Rolle. Namen bestehen nur aus Buchstaben, Ziffern und Unterstrichen.

Platzhalter funktionieren im Text von Kopf- und Fußzeile: in den flachen Schlüsseln `left_text`, `center_text` und
`right_text`, im `content` eines `text`-Elements und im `format` von `page_number`- und `total_pages`-Elementen.
Im Dokumentinhalt werden sie nicht ersetzt.

## Eingebaute Platzhalter {#built-in-placeholders}

| Platzhalter | Druckt | Beispiel |
|---|---|---|
| `{page}` | Aktuelle Seitenzahl. | `3` |
| `{pages}` | Gesamtzahl der Seiten. | `12` |
| `{title}` | `title` aus dem Front Matter; ohne ihn die erste Überschrift `# heading`; ohne sie der Dateiname ohne Erweiterung. | `Annual report` |
| `{author}` | `author` aus dem Front Matter; ohne ihn `author` aus der Einstellungsdatei; sonst leer. Eine Liste wird mit Kommas verbunden. `author: none` im Front Matter druckt nichts. | `Jane Smith` |
| `{filename}` | Name der Markdown-Datei, mit Erweiterung. | `report.md` |
| `{date}` | Datum des Exports, Format `yyyy-MM-dd`. | `2026-06-14` |
| `{time}` | Uhrzeit des Exports, Format `HH:mm:ss`. | `14:30:05` |
| `{datetime}` | Datum und Uhrzeit des Exports, Format `yyyy-MM-dd HH:mm:ss`. | `2026-06-14 14:30:05` |

`{date}` ist immer der Tag des Exports. Das Feld `date:` im Front Matter ändert ihn nicht; um ein
festes Datum zu drucken, verwenden Sie eine eigene Variable wie `release_date`.

Datum und Uhrzeit verwenden die Uhr und die Zeitzone des Computers, der das PDF erstellt. Monats- und Wochentagsnamen
sind auf Englisch.

## Eigene Variablen {#custom-variables}

Jedes andere Feld der obersten Ebene im Front Matter des Dokuments wird zu einem Platzhalter:

```markdown
---
title: Service agreement
client: Acme Corp
contract_no: "2026-117"
---
```

`{client}` druckt `Acme Corp` und `{contract_no}` druckt `2026-117`.

| Regel | Detail |
|---|---|
| Namen | Buchstaben, Ziffern und Unterstriche. `{contract-no}` wird nicht erkannt. |
| Groß-/Kleinschreibung | `Client:` und `CLIENT:` sind beide `{client}`. |
| Werte | Text oder Zahlen. Setzen Sie Datumsangaben und Codes, die wie Zahlen aussehen, in Anführungszeichen. |
| Reserviert | `title`, `author`, `date` und `pdf` werden vom Werkzeug gelesen und nicht als eigene Variablen verwendet. Vermeiden Sie `page`, `pages`, `time`, `datetime` und `filename`: Der eingebaute Wert hat Vorrang. |
| Fehlend | Ein Platzhalter ohne passendes Feld wird so gedruckt, wie er geschrieben ist, einschließlich der geschweiften Klammern. |

Es gibt kein Escape-Zeichen für wörtliche geschweifte Klammern: Jedes `{word}` im Text der Kopfzeile wird als Platzhalter gelesen.

Mehr unter [Optionen pro Dokument](/de/advanced/per-document#custom-variables).

## Datumsformate {#date-formats}

Schreiben Sie das Format nach einem Doppelpunkt: `{date:d MMMM yyyy}`. Dieselben Formatzeichenfolgen verwendet der
Schlüssel `format` eines `date`-Elements. Die Formate folgen den Regeln von
[date-fns format](https://date-fns.org/docs/format).

Beispiele für Sonntag, 14. Juni 2026, 14:30:05:

| Format | Ausgabe |
|---|---|
| `yyyy-MM-dd` | `2026-06-14` |
| `dd/MM/yyyy` | `14/06/2026` |
| `MM/dd/yyyy` | `06/14/2026` |
| `dd.MM.yyyy` | `14.06.2026` |
| `d MMMM yyyy` | `14 June 2026` |
| `MMMM d, yyyy` | `June 14, 2026` |
| `EEEE, MMMM d, yyyy` | `Sunday, June 14, 2026` |
| `QQQ yyyy` | `Q2 2026` |
| `'Week' I, yyyy` | `Week 24, 2026` |
| `HH:mm` | `14:30` |
| `h:mm a` | `2:30 PM` |
| `MMM d 'at' h:mm a` | `Jun 14 at 2:30 PM` |

### Tokens {#tokens}

| Token | Bedeutung | Ausgabe |
|---|---|---|
| `yyyy` | Jahr | `2026` |
| `yy` | Jahr, 2 Ziffern | `26` |
| `Q` | Quartal | `2` |
| `QQQ` | Quartal, kurz | `Q2` |
| `QQQQ` | Quartal, lang | `2nd quarter` |
| `M` | Monat | `6` |
| `MM` | Monat, 2 Ziffern | `06` |
| `MMM` | Monat, Kurzname | `Jun` |
| `MMMM` | Monat, voller Name | `June` |
| `I` | ISO-Kalenderwoche | `24` |
| `w` | Wochennummer (Wochen beginnen am Sonntag) | `25` |
| `d` | Tag des Monats | `14` |
| `dd` | Tag des Monats, 2 Ziffern | `14` |
| `do` | Tag des Monats, Ordinalzahl | `14th` |
| `E`, `EEE` | Wochentag, Kurzname | `Sun` |
| `EEEE` | Wochentag, voller Name | `Sunday` |
| `EEEEE` | Wochentag, ein Buchstabe | `S` |
| `H` | Stunde, 0 bis 23 | `14` |
| `HH` | Stunde, 2 Ziffern | `14` |
| `h` | Stunde, 1 bis 12 | `2` |
| `hh` | Stunde, 1 bis 12, 2 Ziffern | `02` |
| `m`, `mm` | Minuten | `30` |
| `s`, `ss` | Sekunden | `5`, `05` |
| `a` | AM oder PM | `PM` |
| `aaa` | am oder pm | `pm` |
| `xxx` | Zeitzonenversatz | `+02:00` |
| `O` | Zeitzone, GMT-Form | `GMT+2` |

### Wörtlicher Text {#literal-text}

Setzen Sie Wörter in einfache Anführungszeichen, damit ihre Buchstaben nicht als Tokens gelesen werden. Schreiben Sie zwei einfache Anführungszeichen für
einen Apostroph:

| Format | Ausgabe |
|---|---|
| `'Printed on' d MMMM yyyy` | `Printed on 14 June 2026` |
| `'Q'Q yyyy` | `Q2 2026` |
| `h 'o''clock'` | `2 o'clock` |

Text außerhalb der geschweiften Klammern braucht keine Anführungszeichen: `"Printed on {date:d MMMM yyyy}"` ergibt dasselbe Ergebnis wie
die erste Zeile.

### Häufige Fehler {#common-mistakes}

| Falsch | Richtig | Warum |
|---|---|---|
| `YYYY` | `yyyy` | `YYYY` ist ein wochenbasiertes Jahr. Es bricht das Format ab. |
| `DD` | `dd` | `DD` ist der Tag des Jahres. Es bricht das Format ab. |
| `mm/dd/yyyy` | `MM/dd/yyyy` | `mm` sind Minuten, `MM` ist der Monat. |

Ein ungültiges Format gibt eine Warnung aus und fällt auf `yyyy-MM-dd` zurück.

### Benannte Formate {#named-formats}

Verwenden Sie statt eines Musters einen dieser Namen, zum Beispiel `{date:us-long}`:

| Name | Muster | Beispiel |
|---|---|---|
| `iso` | `yyyy-MM-dd` | `2026-06-14` |
| `iso-time` | `HH:mm:ss` | `14:30:00` |
| `iso-datetime` | `yyyy-MM-dd HH:mm:ss` | `2026-06-14 14:30:00` |
| `us` | `MM/dd/yyyy` | `06/14/2026` |
| `us-long` | `MMMM d, yyyy` | `June 14, 2026` |
| `us-short` | `M/d/yy` | `6/14/26` |
| `eu` | `dd/MM/yyyy` | `14/06/2026` |
| `eu-long` | `d MMMM yyyy` | `14 June 2026` |
| `eu-short` | `d/M/yy` | `14/6/26` |
| `eu-dot` | `dd.MM.yyyy` | `14.06.2026` |
| `full` | `EEEE, MMMM d, yyyy` | `Sunday, June 14, 2026` |
| `medium` | `MMM d, yyyy` | `Jun 14, 2026` |
| `short` | `M/d/yy` | `6/14/26` |
| `year` | `yyyy` | `2026` |
| `month` | `MMMM` | `June` |
| `day` | `d` | `14` |
