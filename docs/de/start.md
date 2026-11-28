---
description: "Erstellen Sie Ihr erstes PDF aus Markdown in drei Schritten: Node.js installieren, ein Terminal öffnen, eine Zeile einfügen."
title: Erste Schritte
---

# Erste Schritte {#get-started}

<p class="lead">Drei Schritte, etwa fünf Minuten. Außer Node.js müssen Sie nichts installieren.</p>

::: tip Sie nutzen VS Code?
Installieren Sie stattdessen die [Erweiterung Markdown PDF Export](https://marketplace.visualstudio.com/items?itemName=matinfo-tech.markdown-pdf-export): kein Node.js, kein Terminal. Das PDF
erscheint neben Ihrem Markdown, während Sie tippen, und **Design pages** öffnet Studio im Editor. Sie
gibt es auch auf [Open VSX](https://open-vsx.org/extension/matinfo-tech/markdown-pdf-export). In Cursor bringt sie die Vorschau, aber nicht die Chat-Werkzeuge: siehe
[Cursor](/de/editors#cursor).
:::

## 1. Node.js installieren {#_1-get-node-js}

Laden Sie es von [nodejs.org](https://nodejs.org) herunter und installieren Sie es wie jedes andere Programm (wählen Sie die
„LTS“-Version). Wenn Sie schon Node.js 20 oder neuer haben, überspringen Sie diesen Schritt.

Sie brauchen außerdem Google Chrome oder Microsoft Edge auf Ihrem Computer. Die meisten haben bereits einen der beiden.

## 2. Ein Terminal öffnen {#_2-open-a-terminal}

<PickTabs group="os" tabs="mac:macOS,windows:Windows,linux:Linux">
<template #mac>

Drücken Sie <kbd>Cmd</kbd> + <kbd>Space</kbd>, tippen Sie **Terminal** und drücken Sie <kbd>Return</kbd>.

</template>
<template #windows>

Drücken Sie die Taste <kbd>Windows</kbd>, tippen Sie **Terminal** (oder **PowerShell**) und drücken Sie <kbd>Enter</kbd>.

</template>
<template #linux>

Drücken Sie <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>T</kbd> oder öffnen Sie **Terminal** über Ihre Anwendungen.

</template>
</PickTabs>

## 3. Diese Zeile einfügen {#_3-paste-this-line}

<CopyCommand />

Drücken Sie <kbd>Enter</kbd>. Beim ersten Mal dauert es etwas länger, weil das Tool zuerst heruntergeladen wird. Dann öffnet sich **Studio**
in Ihrem Browser: Wählen Sie einen Seitenstil, eine Kopfzeile und eine Fußzeile, und sehen Sie zu, wie sich das echte PDF ändert.
Drücken Sie **Save**, wenn es Ihnen gefällt.

![Studio: links die Auswahl, rechts das echte PDF](/img/studio.png)

## Ihr erstes PDF erstellen {#make-your-first-pdf}

Drücken Sie in Studio **Add to my editor**, um mit einem Tastendruck oder einem Satz aus VS Code, Zed, Cursor oder Claude zu
exportieren. [Alle Editoren ansehen](/de/editors).

Oder exportieren Sie direkt aus dem Terminal. Setzen Sie den Pfad Ihrer Datei ans Ende:

<CopyCommand command="npx -y markdown-pdf-export report.md" />

Das PDF erscheint neben Ihrer Datei, mit demselben Namen.

<details>
<summary>Etwas stimmt nicht? Zwei Befehle, die helfen</summary>

**Alles prüfen.** Zeigt die Version, den Browser, Ihre Einstellungsdatei und welche Editoren eingerichtet sind,
mit der Lösung für alles, was fehlt:

<CopyCommand command="npx -y markdown-pdf-export doctor" />

**Meine Editoren einrichten.** Findet die Editoren auf Ihrem Computer und fragt bei jedem einzeln, ob der
Export-Befehl und die KI-Werkzeuge hinzugefügt werden sollen. [Mehr zu Editoren](/de/editors).

<CopyCommand command="npx -y markdown-pdf-export setup" />

</details>

[Etwas hat nicht funktioniert? Hilfe](/de/help){.more}
