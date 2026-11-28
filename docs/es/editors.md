---
description: "Exporte Markdown a PDF desde VS Code (Copilot), Copilot CLI, Zed, Cursor, Claude Code, Claude Desktop, JetBrains, Vim o el terminal."
title: Su editor
---

# Su editor {#your-editor}

<p class="lead">Exporte el archivo que está escribiendo con una sola tecla, o pídaselo a su asistente de IA. Se configura una vez y nada más.</p>

La forma fácil: abra [Studio](/es/studio) y pulse **Add to my editor**. O pegue esto en un terminal;
encuentra sus editores y pregunta, uno por uno, si debe configurarlos:

<CopyCommand command="npx -y markdown-pdf-export setup" />

En VS Code, instale en su lugar la [extensión Markdown PDF Export](https://marketplace.visualstudio.com/items?itemName=matinfo-tech.markdown-pdf-export): el PDF junto a
su Markdown mientras escribe, Studio en el editor, la exportación y las herramientas de Copilot, sin Node.js. En
Cursor, configure primero el chat y luego añada la extensión para la vista previa: consulte la pestaña Cursor más abajo.

O elija el suyo:

<PickTabs group="editor" tabs="vscode:VS Code,copilot-cli:Copilot CLI,claude-code:Claude Code,claude-desktop:Claude Desktop,cursor:Cursor,zed:Zed,other:JetBrains y Vim,terminal:Terminal">
<template #vscode>

**La extensión (lo más fácil).** Instale **Markdown PDF Export** desde el
[Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=matinfo-tech.markdown-pdf-export), o búsquela en la vista Extensions. No hay que instalar nada más,
ni siquiera Node.js. Aporta:

- **Open PDF Preview to the Side:** el PDF real junto a su Markdown, redibujado mientras escribe.
- **Design pages:** Studio dentro del editor, sobre su documento.
- **Export to PDF:** <kbd>Cmd</kbd>+<kbd>K</kbd> <kbd>Cmd</kbd>+<kbd>E</kbd> en un Mac,
  <kbd>Ctrl</kbd>+<kbd>K</kbd> <kbd>Ctrl</kbd>+<kbd>E</kbd> en Windows y Linux, o el botón de la
  esquina superior derecha de un archivo Markdown.
- **Herramientas de Copilot:** en el modo agente de Copilot Chat, pida *Exporta este archivo a PDF*.

También está en [Open VSX](https://open-vsx.org/extension/matinfo-tech/markdown-pdf-export), donde la encuentran Cursor, VSCodium y otros editores basados en VS Code.
Usa el mismo archivo de ajustes que todo lo que aparece en esta página.

**Sin la extensión**

**1. Configúrelo, una sola vez.** Pulse **Add to my editor** en Studio, o hágalo a mano:

*Para el comando de exportación.* Ejecute **Tasks: Open User Tasks** desde la Command Palette y añada:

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

*Para Copilot Chat.* Ejecute esto una vez en un terminal:

```sh
code --add-mcp '{"name":"markdown-pdf","command":"npx","args":["-y","markdown-pdf-export","mcp"]}'
```

**2. Úselo.**

- **Exportar:** abra un archivo Markdown y luego **Terminal → Run Task… → Markdown: Export to PDF**.
- **Pedir:** en el modo agente de Copilot Chat, escriba *Exporta este archivo a PDF*.

</template>
<template #copilot-cli>

**1. Configúrelo, una sola vez.** Pulse **Add to my editor** en Studio, o ejecute esto en un terminal. GitHub Copilot en el
terminal tiene su propia lista de herramientas, independiente de la de VS Code.

```sh
copilot mcp add markdown-pdf -- npx -y markdown-pdf-export mcp
```

**2. Úselo.** Inicie `copilot` y escriba *Exporta report.md a PDF*.

</template>
<template #claude-code>

**1. Configúrelo, una sola vez.** Pulse **Add to my editor** en Studio, o ejecute esto en un terminal:

```sh
claude mcp add --scope user markdown-pdf -- npx -y markdown-pdf-export mcp
```

**2. Úselo.** Inicie `claude` y escriba *Exporta report.md a PDF*.

</template>
<template #claude-desktop>

**1. Configúrelo, una sola vez.** Pulse **Add to my editor** en Studio, o hágalo a mano: en Claude Desktop, abra
**Settings → Developer → Edit Config**, añada esto a `claude_desktop_config.json` y luego reinicie
Claude Desktop:

```json
{
  "mcpServers": {
    "markdown-pdf": { "command": "npx", "args": ["-y", "markdown-pdf-export", "mcp"] }
  }
}
```

**2. Úselo.** Escriba *Exporta ~/Documents/report.md a PDF*. Indique la ruta completa del archivo.

</template>
<template #cursor>

**Para el chat (empiece aquí).** El chat de Cursor necesita las herramientas de este paquete. Sin ellas,
intenta escribir su propio script de exportación. La extensión de más abajo no las añade en Cursor.

**1. Configúrelo, una sola vez.** Con Cursor abierto, pulse:

<p class="cursor-badge"><a href="cursor://anysphere.cursor-deeplink/mcp/install?name=markdown-pdf&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsIm1hcmtkb3duLXBkZi1leHBvcnQiLCJtY3AiXX0="><img class="light-only" src="https://cursor.com/deeplink/mcp-install-dark.svg" alt="Añadir el servidor MCP markdown-pdf a Cursor" height="32" /><img class="dark-only" src="https://cursor.com/deeplink/mcp-install-light.svg" alt="Añadir el servidor MCP markdown-pdf a Cursor" height="32" /></a></p>

Cursor le pide confirmación y luego añade las herramientas. Si no ocurre nada, pulse **Add to my editor** en
Studio, ejecute `npx -y markdown-pdf-export setup cursor`, o hágalo a mano: añada a
`~/.cursor/mcp.json` (o a `.cursor/mcp.json` en un proyecto):

```json
{
  "mcpServers": {
    "markdown-pdf": { "command": "npx", "args": ["-y", "markdown-pdf-export", "mcp"] }
  }
}
```

Esto necesita Node.js 20 o una versión más reciente. Reinicie Cursor si las herramientas no aparecen.

**2. Úselo.** En el chat, escriba *Exporta este archivo a PDF*.

**Añada la extensión para la vista previa en directo.** Busque **Markdown PDF Export** en la vista
Extensions e instálela (Cursor la encuentra en [Open VSX](https://open-vsx.org/extension/matinfo-tech/markdown-pdf-export)). Aporta:

- **Open PDF Preview to the Side:** el PDF real junto a su Markdown, redibujado mientras escribe.
- **Design pages:** Studio dentro del editor, sobre su documento.
- **Export to PDF:** el botón de la esquina superior derecha de un archivo Markdown, o haga clic con el botón derecho en el archivo.
  Cursor se reserva <kbd>Cmd</kbd>+<kbd>K</kbd>, así que el atajo de VS Code no funciona aquí.

Usa el mismo archivo de ajustes que las herramientas del chat.

*Sin la extensión, para el comando de exportación.* Use la tarea de VS Code: Cursor lee el mismo
`tasks.json`. Después, **Terminal → Run Task… → Markdown: Export to PDF**.

</template>
<template #zed>

**1. Configúrelo, una sola vez.** Pulse **Add to my editor** en Studio, o ejecute
`npx -y markdown-pdf-export setup zed`. Añade tres cosas a los archivos de `~/.config/zed/`
(`%APPDATA%\Zed\` en Windows) y deja todo lo demás tal como estaba, comentarios incluidos. Se
conserva una copia de cada archivo modificado como `<file>.markdown-pdf.bak`.

| Qué | Archivo | Le da |
|---|---|---|
| Tarea de exportación | `tasks.json` | **task: spawn → Markdown: Export to PDF** |
| Atajo de teclado | `keymap.json` | **⌘K ⌘E** en un Mac, **Ctrl+K Ctrl+E** en Windows y Linux, en archivos Markdown |
| Herramientas de IA | `settings.json` | las herramientas en el panel Agent (se omite cuando la extensión *Markdown PDF Export* está instalada: la extensión las proporciona) |

<details>
<summary>O añádalas a mano</summary>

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

`keymap.json` (use `ctrl-k ctrl-e` en Windows y Linux):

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

**2. Úselo.**

- **Exportar:** en un archivo Markdown, pulse **⌘K ⌘E** (**Ctrl+K Ctrl+E**), o **task: spawn → Markdown: Export to PDF**.
- **Pedir:** en el panel Agent, escriba *Exporta este archivo a PDF*. El Agent también puede *abrir Studio* para
  diseñar sus páginas, e *instalar el navegador para PDF* si faltan Chrome y Edge.

<details>
<summary>Consejos para Zed</summary>

**Otra tecla.** Cambie `cmd-k cmd-e` en `keymap.json`. La línea `context` lo limita a los archivos
Markdown, así que la tecla conserva su función habitual en los demás. Evite ⌘⇧O / Ctrl+Shift+O: en Zed abre el
esquema del archivo. Para comprobar que una tecla está libre, abra el editor de atajos (⌘K ⌘S) y búsquela.

**Exportar de nuevo.** **task: rerun** repite la última exportación sin elegirla de la lista.

**Un solo proyecto.** Ponga la tarea en `.zed/tasks.json` dentro del proyecto en lugar de en `~/.config/zed/tasks.json`.

</details>

</template>
<template #other>

**JetBrains** (IntelliJ, WebStorm, PyCharm…). **1. Configúrelo, una sola vez:** **Settings → Tools → External Tools → +**

| Campo | Valor |
|---|---|
| Program | `npx` |
| Arguments | `-y markdown-pdf-export $FilePath$` |

**2. Úselo:** **Tools → External Tools** exporta el archivo abierto. Puede asignarle una tecla en **Keymap**.

**Vim y Neovim.** No hay nada que configurar. Ejecute:

```vim
:!npx -y markdown-pdf-export %:S
```

</template>
<template #terminal>

<CopyCommand command="npx -y markdown-pdf-export report.md" />

El PDF aparece junto al archivo. Para exportar de nuevo cada vez que guarde:

<CopyCommand command="npx -y markdown-pdf-export report.md --watch" />

</template>
</PickTabs>

Todos ellos usan el aspecto que guardó en [Studio](/es/studio). El PDF se escribe junto a su archivo
Markdown, con el mismo nombre.

[Todos los comandos y opciones: Avanzado](/es/advanced/cli){.more}
