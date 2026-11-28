---
description: "Markdown als PDF exportieren aus VS Code (Copilot), Copilot CLI, Zed, Cursor, Claude Code, Claude Desktop, JetBrains, Vim oder dem Terminal."
title: Ihr Editor
---

# Ihr Editor {#your-editor}

<p class="lead">Exportieren Sie die Datei, an der Sie schreiben, mit einem Tastendruck, oder bitten Sie Ihren KI-Assistenten darum. Einmal einrichten, danach nichts mehr.</p>

Der einfache Weg: Öffnen Sie [Studio](/de/studio) und drücken Sie **Add to my editor**. Oder fügen Sie dies in ein Terminal ein; es
findet Ihre Editoren und fragt bei jedem einzeln, ob er eingerichtet werden soll:

<CopyCommand command="npx -y markdown-pdf-export setup" />

Installieren Sie in VS Code stattdessen die [Erweiterung Markdown PDF Export](https://marketplace.visualstudio.com/items?itemName=matinfo-tech.markdown-pdf-export): das PDF neben
Ihrem Markdown, während Sie tippen, Studio im Editor, Export und die Copilot-Werkzeuge, ohne Node.js. Richten Sie in
Cursor zuerst den Chat ein und fügen Sie dann die Erweiterung für die Vorschau hinzu: siehe den Tab Cursor unten.

Oder wählen Sie Ihren:

<PickTabs group="editor" tabs="vscode:VS Code,copilot-cli:Copilot CLI,claude-code:Claude Code,claude-desktop:Claude Desktop,cursor:Cursor,zed:Zed,other:JetBrains und Vim,terminal:Terminal">
<template #vscode>

**Die Erweiterung (am einfachsten).** Installieren Sie **Markdown PDF Export** aus dem
[Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=matinfo-tech.markdown-pdf-export) oder suchen Sie in der Ansicht Extensions danach. Sonst ist nichts zu installieren,
nicht einmal Node.js. Sie bringt:

- **Open PDF Preview to the Side:** das echte PDF neben Ihrem Markdown, beim Tippen neu gezeichnet.
- **Design pages:** Studio im Editor, an Ihrem Dokument.
- **Export to PDF:** <kbd>Cmd</kbd>+<kbd>K</kbd> <kbd>Cmd</kbd>+<kbd>E</kbd> auf dem Mac,
  <kbd>Ctrl</kbd>+<kbd>K</kbd> <kbd>Ctrl</kbd>+<kbd>E</kbd> unter Windows und Linux, oder die Schaltfläche oben
  rechts in einer Markdown-Datei.
- **Copilot-Werkzeuge:** Bitten Sie im Agent-Modus von Copilot Chat: *Exportiere diese Datei als PDF*.

Sie gibt es auch auf [Open VSX](https://open-vsx.org/extension/matinfo-tech/markdown-pdf-export), wo Cursor, VSCodium und andere auf VS Code aufbauende Editoren
sie finden. Sie nutzt dieselbe Einstellungsdatei wie alles auf dieser Seite.

**Ohne die Erweiterung**

**1. Einmal einrichten.** Drücken Sie in Studio **Add to my editor** oder richten Sie es von Hand ein:

*Für den Export-Befehl.* Führen Sie in der Command Palette **Tasks: Open User Tasks** aus und fügen Sie hinzu:

```json
{
  "version": "2.0.0",
  "tasks": [
    {
      "label": "Markdown: Export to PDF",
      "type": "process",
      "command": "npx",
      "args": ["-y", "markdown-pdf-export", "${file}"],
      "problemMatcher": []
    }
  ]
}
```

*Für Copilot Chat.* Führen Sie dies einmal in einem Terminal aus:

```sh
code --add-mcp '{"name":"markdown-pdf","command":"npx","args":["-y","markdown-pdf-export","mcp"]}'
```

**2. Verwenden.**

- **Exportieren:** Öffnen Sie eine Markdown-Datei, dann **Terminal → Run Task… → Markdown: Export to PDF**.
- **Bitten:** Tippen Sie im Agent-Modus von Copilot Chat *Exportiere diese Datei als PDF*.

</template>
<template #copilot-cli>

**1. Einmal einrichten.** Drücken Sie in Studio **Add to my editor** oder führen Sie dies in einem Terminal aus. GitHub Copilot im
Terminal hat eine eigene Liste von Werkzeugen, getrennt von der in VS Code.

```sh
copilot mcp add markdown-pdf -- npx -y markdown-pdf-export mcp
```

**2. Verwenden.** Starten Sie `copilot` und tippen Sie *Exportiere report.md als PDF*.

</template>
<template #claude-code>

**1. Einmal einrichten.** Drücken Sie in Studio **Add to my editor** oder führen Sie dies in einem Terminal aus:

```sh
claude mcp add --scope user markdown-pdf -- npx -y markdown-pdf-export mcp
```

**2. Verwenden.** Starten Sie `claude` und tippen Sie *Exportiere report.md als PDF*.

</template>
<template #claude-desktop>

**1. Einmal einrichten.** Drücken Sie in Studio **Add to my editor** oder richten Sie es von Hand ein: Öffnen Sie in Claude Desktop
**Settings → Developer → Edit Config**, fügen Sie dies in `claude_desktop_config.json` ein und starten Sie
Claude Desktop dann neu:

```json
{
  "mcpServers": {
    "markdown-pdf": { "command": "npx", "args": ["-y", "markdown-pdf-export", "mcp"] }
  }
}
```

**2. Verwenden.** Tippen Sie *Exportiere ~/Documents/report.md als PDF*. Geben Sie den vollständigen Pfad der Datei an.

</template>
<template #cursor>

**Für den Chat (hier beginnen).** Der Chat von Cursor braucht die Werkzeuge aus diesem Paket. Ohne sie
versucht er, ein eigenes Export-Skript zu schreiben. Die Erweiterung weiter unten fügt sie in Cursor nicht hinzu.

**1. Einmal einrichten.** Drücken Sie bei geöffnetem Cursor:

<p class="cursor-badge"><a href="cursor://anysphere.cursor-deeplink/mcp/install?name=markdown-pdf&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsIm1hcmtkb3duLXBkZi1leHBvcnQiLCJtY3AiXX0="><img class="light-only" src="https://cursor.com/deeplink/mcp-install-dark.svg" alt="Den MCP-Server markdown-pdf zu Cursor hinzufügen" height="32" /><img class="dark-only" src="https://cursor.com/deeplink/mcp-install-light.svg" alt="Den MCP-Server markdown-pdf zu Cursor hinzufügen" height="32" /></a></p>

Cursor bittet Sie um Bestätigung und fügt dann die Werkzeuge hinzu. Wenn nichts passiert, drücken Sie in
Studio **Add to my editor**, führen Sie `npx -y markdown-pdf-export setup cursor` aus oder richten Sie es von Hand ein: Fügen Sie dies zu
`~/.cursor/mcp.json` hinzu (oder zu `.cursor/mcp.json` in einem Projekt):

```json
{
  "mcpServers": {
    "markdown-pdf": { "command": "npx", "args": ["-y", "markdown-pdf-export", "mcp"] }
  }
}
```

Dafür ist Node.js 20 oder neuer nötig. Starten Sie Cursor neu, wenn die Werkzeuge nicht erscheinen.

**2. Verwenden.** Tippen Sie im Chat *Exportiere diese Datei als PDF*.

**Die Erweiterung für die Live-Vorschau hinzufügen.** Suchen Sie in der Ansicht Extensions nach **Markdown PDF Export**
und installieren Sie sie (Cursor findet sie auf [Open VSX](https://open-vsx.org/extension/matinfo-tech/markdown-pdf-export)). Sie bringt:

- **Open PDF Preview to the Side:** das echte PDF neben Ihrem Markdown, beim Tippen neu gezeichnet.
- **Design pages:** Studio im Editor, an Ihrem Dokument.
- **Export to PDF:** die Schaltfläche oben rechts in einer Markdown-Datei, oder ein Rechtsklick auf die Datei.
  Cursor behält <kbd>Cmd</kbd>+<kbd>K</kbd> für sich, daher funktioniert das Tastenkürzel von VS Code hier nicht.

Sie nutzt dieselbe Einstellungsdatei wie die Chat-Werkzeuge.

*Ohne die Erweiterung, für den Export-Befehl.* Verwenden Sie den Task von VS Code: Cursor liest dieselbe
`tasks.json`. Dann **Terminal → Run Task… → Markdown: Export to PDF**.

</template>
<template #zed>

**1. Einmal einrichten.** Drücken Sie in Studio **Add to my editor** oder führen Sie
`npx -y markdown-pdf-export setup zed` aus. Es fügt den Dateien in `~/.config/zed/`
(`%APPDATA%\Zed\` unter Windows) drei Dinge hinzu und lässt alles andere darin, wie es war, Kommentare eingeschlossen. Von
jeder geänderten Datei wird eine Kopie als `<file>.markdown-pdf.bak` aufbewahrt.

| Was | Datei | Ergebnis |
|---|---|---|
| Export-Task | `tasks.json` | **task: spawn → Markdown: Export to PDF** |
| Tastenkürzel | `keymap.json` | **⌘K ⌘E** auf dem Mac, **Ctrl+K Ctrl+E** unter Windows und Linux, in Markdown-Dateien |
| KI-Werkzeuge | `settings.json` | die Werkzeuge im Agent-Panel (übersprungen, wenn die Erweiterung *Markdown PDF Export* installiert ist: Sie stellt sie bereit) |

<details>
<summary>Oder von Hand hinzufügen</summary>

`tasks.json`:

```json
[
  {
    "label": "Markdown: Export to PDF",
    "command": "npx",
    "args": ["-y", "markdown-pdf-export", "$ZED_FILE"],
    "use_new_terminal": false,
    "reveal": "never"
  }
]
```

`keymap.json` (unter Windows und Linux `ctrl-k ctrl-e` verwenden):

```json
[
  {
    "context": "Editor && extension == md",
    "bindings": {
      "cmd-k cmd-e": ["task::Spawn", { "task_name": "Markdown: Export to PDF" }]
    }
  }
]
```

`settings.json`:

```json
{
  "context_servers": {
    "markdown-pdf": { "command": "npx", "args": ["-y", "markdown-pdf-export", "mcp"] }
  }
}
```

</details>

**2. Verwenden.**

- **Exportieren:** Drücken Sie in einer Markdown-Datei **⌘K ⌘E** (**Ctrl+K Ctrl+E**) oder **task: spawn → Markdown: Export to PDF**.
- **Bitten:** Tippen Sie im Agent-Panel *Exportiere diese Datei als PDF*. Der Agent kann auch *Studio öffnen*, um
  Ihre Seiten zu gestalten, und *den PDF-Browser installieren*, wenn Chrome und Edge fehlen.

<details>
<summary>Tipps für Zed</summary>

**Eine andere Taste.** Ändern Sie `cmd-k cmd-e` in `keymap.json`. Die Zeile `context` beschränkt sie auf Markdown-Dateien,
sodass die Taste anderswo ihre übliche Aufgabe behält. Vermeiden Sie ⌘⇧O / Ctrl+Shift+O: In Zed öffnet das die
Gliederung der Datei. Um zu prüfen, ob eine Taste frei ist, öffnen Sie den Keymap-Editor (⌘K ⌘S) und suchen Sie danach.

**Erneut exportieren.** **task: rerun** wiederholt den letzten Export, ohne ihn aus der Liste zu wählen.

**Nur ein Projekt.** Legen Sie den Task in `.zed/tasks.json` im Projekt ab statt in `~/.config/zed/tasks.json`.

</details>

</template>
<template #other>

**JetBrains** (IntelliJ, WebStorm, PyCharm…). **1. Einmal einrichten:** **Settings → Tools → External Tools → +**

| Feld | Wert |
|---|---|
| Program | `npx` |
| Arguments | `-y markdown-pdf-export $FilePath$` |

**2. Verwenden:** **Tools → External Tools** exportiert die geöffnete Datei. Unter **Keymap** können Sie dafür eine Taste festlegen.

**Vim und Neovim.** Nichts einzurichten. Führen Sie aus:

```vim
:!npx -y markdown-pdf-export %:S
```

</template>
<template #terminal>

<CopyCommand command="npx -y markdown-pdf-export report.md" />

Das PDF erscheint neben der Datei. Um bei jedem Speichern erneut zu exportieren:

<CopyCommand command="npx -y markdown-pdf-export report.md --watch" />

</template>
</PickTabs>

All diese Wege nutzen den Seitenstil, den Sie in [Studio](/de/studio) gespeichert haben. Das PDF wird neben Ihre Markdown-Datei
geschrieben, mit demselben Namen.

[Alle Befehle und Optionen: Fortgeschritten](/de/advanced/cli){.more}
