---
description: "Häufige Probleme beim Export von Markdown als PDF lösen: Browser nicht gefunden, Einstellungen nicht verwendet, Logo fehlt."
title: Hilfe
---

# Hilfe {#help}

<p class="lead">Beginnen Sie hier: Dies prüft alles und sagt Ihnen, was zu beheben ist.</p>

<CopyCommand command="npx -y markdown-pdf-export doctor" />

Wenn alles in Ordnung ist, meldet es **Everything is ready**. Andernfalls sagt Ihnen jede Zeile mit einem Kreuz, was zu
tun ist. Die häufigsten Probleme:

## „No usable Chrome/Chromium browser found“ {#no-usable-chrome-chromium-browser-found}

Installieren Sie [Google Chrome](https://www.google.com/chrome/) oder Microsoft Edge, oder lassen Sie das Tool eine
eigene Kopie herunterladen (etwa 200 MB, einmalig):

<CopyCommand command="npx -y markdown-pdf-export install-browser" />

## „npx: command not found“ oder „node is not recognized“ {#npx-command-not-found-or-node-is-not-recognized}

Node.js fehlt, oder das Terminal war schon geöffnet, bevor Sie es installiert haben. Installieren Sie es von
[nodejs.org](https://nodejs.org), schließen Sie dann das Terminal und öffnen Sie ein neues.

## Das PDF nutzt meine Kopfzeile, Fußzeile oder meinen Seitenstil nicht {#the-pdf-does-not-use-my-header-footer-or-style}

Führen Sie `doctor` aus und sehen Sie sich die Zeile **Settings** an: Sie zeigt, welche Einstellungsdatei verwendet wird. Speichern Sie erneut in
[Studio](/de/studio), wenn sie keine anzeigt. Eine Datei `.markdown-pdf.json` in Ihrem Projektordner hat für Dokumente in diesem Ordner
Vorrang vor Ihren eigenen Einstellungen.

## Mein Editor zeigt den Task nicht oder der Assistent kann nicht exportieren {#my-editor-does-not-show-the-task-or-the-assistant-cannot-export}

Starten Sie den Editor neu, nachdem Sie den Task oder den Eintrag für den Assistenten hinzugefügt haben. Prüfen Sie in Zed und VS Code, ob der
Assistent im Agent-Modus ist. Folgen Sie dann noch einmal den Schritten für Ihren Editor: [Ihr Editor](/de/editors).

## Mein Logo oder Bild erscheint nicht {#my-logo-or-image-does-not-appear}

Verwenden Sie PNG, JPG oder SVG. Ziehen Sie das Bild in Studio erneut auf eine Stelle und drücken Sie **Save**. Bilder in Ihrem
Dokument werden neben der Markdown-Datei gesucht: `![Chart](images/chart.png)`.

## Ein Teil meines HTML wird als Text angezeigt oder fehlt {#some-of-my-html-is-shown-as-text-or-missing}

Rohes HTML, das Code ausführen oder andere Seiten laden kann (`<script>`, `<iframe>`, `<object>`, `<meta>`,
`<link>`, `onclick`…), wird standardmäßig aus dem Dokument entfernt. Unter
[Rohes HTML und Sicherheit](/de/advanced/content#raw-html-and-safety) finden Sie die vollständige Liste und wie Sie dies
für Dokumente abschalten, denen Sie vertrauen.

## Der erste Export ist langsam {#the-first-export-is-slow}

Beim ersten Lauf wird das Tool heruntergeladen, spätere Läufe starten aus einem Cache. Für den schnellsten Start installieren Sie es
einmal mit `npm install -g markdown-pdf-export` und verwenden `markdown-pdf-export` statt
`npx -y markdown-pdf-export`.

## Immer noch nicht weiter? {#still-stuck}

[Eröffnen Sie ein Issue auf GitHub](https://github.com/matinfo-tech/markdown-pdf-export/issues) und fügen Sie ein, was
`doctor` ausgibt.
