---
description: "Studio: Wählen Sie Seitenstil, Schriften, Kopfzeile, Fußzeile und Logo, und sehen Sie, wie sich das echte PDF bei jedem Klick aktualisiert."
title: Studio
---

# Studio {#studio}

<p class="lead">Gestalten Sie Ihre Seiten einmal. Studio zeigt das echte PDF, während Sie klicken, und danach nutzt jeder Export Ihre Auswahl.</p>

<CopyCommand />

In einem KI-Assistenten, der mit dem Exporter verbunden ist, bitten Sie stattdessen „Öffne Studio“: kein Terminal nötig.

![Studio: links die Auswahl, rechts das echte PDF](/img/studio.png)

## Was Sie wählen {#what-you-choose}

**Seitenstil.** Clean, Report, Academic, Compact oder Technical. Jeder legt das Aussehen von Titeln,
Text, Tabellen und Code fest.

**Schriften und Papier.** Eine Schrift für den Text und eine für die Titel, das Papierformat, Hoch- oder
Querformat, die Ränder und die Farben der Codeblöcke. Mit dem Seitenstil *Report* oder *Technical*
ändert *Theme colour* (eingeklappt unter der Titelschrift) die Farbe der Titellinie, der
Abschnittstitel und der Balken neben Code und Zitaten.

**Kopf- und Fußzeile.** Wählen Sie einen Ausgangspunkt und klicken Sie dann auf eine der sechs Stellen der kleinen Seite, um
sie zu ändern. Tippen Sie Text oder drücken Sie *Title*, *Page 1 of 9*, *Date* oder *Author*, um es einzufügen. Um ein
Logo hinzuzufügen, ziehen Sie ein Bild auf eine Stelle und stellen Sie dann seine Größe mit dem Schieberegler ein.

**Save.** Das war's. Exporte aus Ihrem Editor, Ihrem KI-Assistenten und dem Terminal sehen jetzt so
aus.

## Zu Ihrem Editor hinzufügen {#add-it-to-your-editor}

Drücken Sie **Add to my editor**. Studio findet VS Code, Zed, Cursor und Claude auf Ihrem Computer und fügt
den Export-Befehl für Sie hinzu oder zeigt, was Sie einfügen müssen. Mehr unter [Ihr Editor](/de/editors).

## Gut zu wissen {#good-to-know}

- Ihre Auswahl wird in einer einzigen Einstellungsdatei gespeichert. Die vorherige Version bleibt als Sicherung daneben erhalten.
- Logos werden neben die Einstellungsdatei kopiert. Ein Logo, das Sie ersetzen oder entfernen, wird beim Speichern gelöscht.
- Ein Layout nur für ein Projekt: Starten Sie Studio aus dem Projektordner mit `--project`.
- Vorschau Ihres eigenen Dokuments statt des Beispiels: Fügen Sie `--file report.md` hinzu.
- Jeder Abschnitt hat einen Link **Help** zu seiner Seite auf dieser Website. *Going further*, ganz unten, verweist
  auf die [Einstellungen pro Dokument](/de/advanced/per-document) und die
  [Referenz für Kopf- und Fußzeile](/de/reference/header-footer).
- Studio läuft nur auf Ihrem Computer und beendet sich von selbst einige Minuten, nachdem Sie die Seite geschlossen haben.
  Nichts wird hochgeladen.

## Was Studio nicht kann {#what-studio-does-not-do}

Drei Stellen oben und drei unten, jede mit Text oder einem Logo. Es ist kein freies Seitenlayout-Programm:
kein Ziehen, keine Webschriften, eine Textgröße und eine Farbe für Kopf- und Fußzeile. Wenn Sie
mehr brauchen, kann die Einstellungsdatei das, und Studio behält, was Sie dort von Hand eintragen.

[Mehr Kontrolle nötig? Fortgeschritten](/de/advanced/){.more}
