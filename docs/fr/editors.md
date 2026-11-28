---
description: "Exportez du Markdown en PDF depuis VS Code (Copilot), Copilot CLI, Zed, Cursor, Claude Code, Claude Desktop, JetBrains, Vim ou le terminal."
title: Votre éditeur
---

# Votre éditeur {#your-editor}

<p class="lead">Exportez le fichier que vous écrivez en une touche, ou demandez-le à votre assistant IA. Une configuration unique, puis plus rien à faire.</p>

Le plus simple : ouvrez [Studio](/fr/studio) et appuyez sur **Ajouter à mon éditeur** (*Add to my editor*). Ou collez ceci dans un terminal ; la commande
trouve vos éditeurs et demande, un par un, s'il faut les configurer :

<CopyCommand command="npx -y markdown-pdf-export setup" />

Dans VS Code, installez plutôt l'[extension Markdown PDF Export](https://marketplace.visualstudio.com/items?itemName=matinfo-tech.markdown-pdf-export) : le PDF à côté de
votre Markdown pendant que vous tapez, Studio dans l'éditeur, l'export et les outils Copilot, sans Node.js. Dans
Cursor, configurez d'abord le chat, puis ajoutez l'extension pour l'aperçu : voir l'onglet Cursor ci-dessous.

Ou choisissez le vôtre :

<PickTabs group="editor" tabs="vscode:VS Code,copilot-cli:Copilot CLI,claude-code:Claude Code,claude-desktop:Claude Desktop,cursor:Cursor,zed:Zed,other:JetBrains et Vim,terminal:Terminal">
<template #vscode>

**L'extension (le plus simple).** Installez **Markdown PDF Export** depuis le
[Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=matinfo-tech.markdown-pdf-export), ou cherchez-la dans la vue Extensions. Rien d'autre à installer,
pas même Node.js. Elle apporte :

- **Ouvrir l'aperçu PDF sur le côté :** le vrai PDF à côté de votre Markdown, redessiné pendant que vous tapez.
- **Concevoir les pages :** Studio dans l'éditeur, sur votre document.
- **Exporter en PDF :** <kbd>Cmd</kbd>+<kbd>K</kbd> <kbd>Cmd</kbd>+<kbd>E</kbd> sur Mac,
  <kbd>Ctrl</kbd>+<kbd>K</kbd> <kbd>Ctrl</kbd>+<kbd>E</kbd> sous Windows et Linux, ou le bouton en
  haut à droite d'un fichier Markdown.
- **Outils Copilot :** en mode agent de Copilot Chat, demandez *Exporte ce fichier en PDF*.

Elle est aussi sur [Open VSX](https://open-vsx.org/extension/matinfo-tech/markdown-pdf-export), où Cursor, VSCodium et d'autres éditeurs basés sur VS Code
la trouvent. Elle utilise le même fichier de paramètres que tout ce qui est sur cette page.

**Sans l'extension**

**1. Configurez, une fois.** Appuyez sur **Ajouter à mon éditeur** dans Studio, ou faites-le à la main :

*Pour la commande d'export.* Lancez **Tasks: Open User Tasks** depuis la palette de commandes et ajoutez :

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

*Pour Copilot Chat.* Lancez ceci une fois dans un terminal :

```sh
code --add-mcp '{"name":"markdown-pdf","command":"npx","args":["-y","markdown-pdf-export","mcp"]}'
```

**2. Utilisez-le.**

- **Exporter :** ouvrez un fichier Markdown, puis **Terminal → Run Task… → Markdown: Export to PDF**.
- **Demander :** en mode agent de Copilot Chat, tapez *Exporte ce fichier en PDF*.

</template>
<template #copilot-cli>

**1. Configurez, une fois.** Appuyez sur **Ajouter à mon éditeur** dans Studio, ou lancez ceci dans un terminal. GitHub Copilot dans le
terminal a sa propre liste d'outils, distincte de celle de VS Code.

```sh
copilot mcp add markdown-pdf -- npx -y markdown-pdf-export mcp
```

**2. Utilisez-le.** Lancez `copilot` et tapez *Exporte report.md en PDF*.

</template>
<template #claude-code>

**1. Configurez, une fois.** Appuyez sur **Ajouter à mon éditeur** dans Studio, ou lancez ceci dans un terminal :

```sh
claude mcp add --scope user markdown-pdf -- npx -y markdown-pdf-export mcp
```

**2. Utilisez-le.** Lancez `claude` et tapez *Exporte report.md en PDF*.

</template>
<template #claude-desktop>

**1. Configurez, une fois.** Appuyez sur **Ajouter à mon éditeur** dans Studio, ou faites-le à la main : dans Claude Desktop, ouvrez
**Settings → Developer → Edit Config**, ajoutez ceci à `claude_desktop_config.json`, puis redémarrez
Claude Desktop :

```json
{
  "mcpServers": {
    "markdown-pdf": { "command": "npx", "args": ["-y", "markdown-pdf-export", "mcp"] }
  }
}
```

**2. Utilisez-le.** Tapez *Exporte ~/Documents/report.md en PDF*. Donnez le chemin complet du fichier.

</template>
<template #cursor>

**Pour le chat (commencez ici).** Le chat de Cursor a besoin des outils de ce paquet. Sans eux, il
essaie d'écrire son propre script d'export. L'extension ci-dessous ne les ajoute pas dans Cursor.

**1. Configurez, une fois.** Avec Cursor ouvert, appuyez sur :

<p class="cursor-badge"><a href="cursor://anysphere.cursor-deeplink/mcp/install?name=markdown-pdf&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsIm1hcmtkb3duLXBkZi1leHBvcnQiLCJtY3AiXX0="><img class="light-only" src="https://cursor.com/deeplink/mcp-install-dark.svg" alt="Ajouter le serveur MCP markdown-pdf à Cursor" height="32" /><img class="dark-only" src="https://cursor.com/deeplink/mcp-install-light.svg" alt="Ajouter le serveur MCP markdown-pdf à Cursor" height="32" /></a></p>

Cursor vous demande de confirmer, puis ajoute les outils. S'il ne se passe rien, appuyez sur **Ajouter à mon éditeur** dans
Studio, lancez `npx -y markdown-pdf-export setup cursor`, ou faites-le à la main : ajoutez à
`~/.cursor/mcp.json` (ou à `.cursor/mcp.json` dans un projet) :

```json
{
  "mcpServers": {
    "markdown-pdf": { "command": "npx", "args": ["-y", "markdown-pdf-export", "mcp"] }
  }
}
```

Il faut Node.js 20 ou plus récent. Redémarrez Cursor si les outils n'apparaissent pas.

**2. Utilisez-le.** Dans le chat, tapez *Exporte ce fichier en PDF*.

**Ajoutez l'extension pour l'aperçu en direct.** Cherchez **Markdown PDF Export** dans la vue
Extensions et installez-la (Cursor la trouve sur [Open VSX](https://open-vsx.org/extension/matinfo-tech/markdown-pdf-export)). Elle apporte :

- **Ouvrir l'aperçu PDF sur le côté :** le vrai PDF à côté de votre Markdown, redessiné pendant que vous tapez.
- **Concevoir les pages :** Studio dans l'éditeur, sur votre document.
- **Exporter en PDF :** le bouton en haut à droite d'un fichier Markdown, ou un clic droit sur le fichier.
  Cursor garde <kbd>Cmd</kbd>+<kbd>K</kbd> pour lui, donc le raccourci de VS Code ne fonctionne pas ici.

Elle utilise le même fichier de paramètres que les outils du chat.

*Sans l'extension, pour la commande d'export.* Utilisez la tâche de VS Code : Cursor lit le même
`tasks.json`. Puis **Terminal → Run Task… → Markdown: Export to PDF**.

</template>
<template #zed>

**1. Configurez, une fois.** Appuyez sur **Ajouter à mon éditeur** dans Studio, ou lancez
`npx -y markdown-pdf-export setup zed`. La commande ajoute trois choses aux fichiers de `~/.config/zed/`
(`%APPDATA%\Zed\` sous Windows) et laisse tout le reste de ces fichiers tel quel, commentaires compris. Une
copie de chaque fichier modifié est gardée sous le nom `<file>.markdown-pdf.bak`.

| Quoi | Fichier | Ce que vous obtenez |
|---|---|---|
| Tâche d'export | `tasks.json` | **task: spawn → Markdown: Export to PDF** |
| Raccourci clavier | `keymap.json` | **⌘K ⌘E** sur Mac, **Ctrl+K Ctrl+E** sous Windows et Linux, dans les fichiers Markdown |
| Outils IA | `settings.json` | les outils dans le panneau Agent (étape ignorée quand l'extension *Markdown PDF Export* est installée : elle les fournit) |

<details>
<summary>Ou ajoutez-les à la main</summary>

`tasks.json` :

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

`keymap.json` (utilisez `ctrl-k ctrl-e` sous Windows et Linux) :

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

`settings.json` :

```json
{
  "context_servers": {
    "markdown-pdf": { "command": "npx", "args": ["-y", "markdown-pdf-export", "mcp"] }
  }
}
```

</details>

**2. Utilisez-le.**

- **Exporter :** dans un fichier Markdown, appuyez sur **⌘K ⌘E** (**Ctrl+K Ctrl+E**), ou **task: spawn → Markdown: Export to PDF**.
- **Demander :** dans le panneau Agent, tapez *Exporte ce fichier en PDF*. L'Agent peut aussi *ouvrir Studio* pour
  concevoir vos pages, et *installer le navigateur PDF* si Chrome et Edge manquent.

<details>
<summary>Astuces pour Zed</summary>

**Une autre touche.** Changez `cmd-k cmd-e` dans `keymap.json`. La ligne `context` la limite aux fichiers
Markdown, donc la touche garde son rôle habituel ailleurs. Évitez ⌘⇧O / Ctrl+Shift+O : dans Zed, ce raccourci ouvre le
plan du fichier. Pour vérifier qu'une touche est libre, ouvrez l'éditeur de raccourcis (⌘K ⌘S) et cherchez-la.

**Exporter à nouveau.** **task: rerun** répète le dernier export sans le choisir dans la liste.

**Un seul projet.** Mettez la tâche dans `.zed/tasks.json` à l'intérieur du projet au lieu de `~/.config/zed/tasks.json`.

</details>

</template>
<template #other>

**JetBrains** (IntelliJ, WebStorm, PyCharm…). **1. Configurez, une fois :** **Settings → Tools → External Tools → +**

| Champ | Valeur |
|---|---|
| Program | `npx` |
| Arguments | `-y markdown-pdf-export $FilePath$` |

**2. Utilisez-le :** **Tools → External Tools** exporte le fichier ouvert. Vous pouvez lui attribuer une touche dans **Keymap**.

**Vim et Neovim.** Rien à configurer. Lancez :

```vim
:!npx -y markdown-pdf-export %:S
```

</template>
<template #terminal>

<CopyCommand command="npx -y markdown-pdf-export report.md" />

Le PDF apparaît à côté du fichier. Pour exporter à nouveau à chaque enregistrement :

<CopyCommand command="npx -y markdown-pdf-export report.md --watch" />

</template>
</PickTabs>

Toutes ces méthodes utilisent l'apparence que vous avez enregistrée dans [Studio](/fr/studio). Le PDF est écrit à côté de votre fichier
Markdown, avec le même nom.

[Toutes les commandes et options : Avancé](/fr/advanced/cli){.more}
