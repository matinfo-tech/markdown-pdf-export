# Herramientas para asistentes {#assistant-tools}

Para quien quiere conectar un asistente de IA a mano, o quiere saber exactamente qué puede pedir el asistente al exportador.

El paquete incluye un servidor MCP, así que cualquier asistente compatible con MCP puede exportar sus archivos
Markdown. `npx -y markdown-pdf-export setup` muestra la entrada para cada editor que encuentra, y `--write`
la añade donde es seguro hacerlo. Vea [Su editor](/es/editors) para la versión guiada.

## Registrar el servidor a mano {#register-the-server-by-hand}

El servidor se comunica por la entrada y la salida estándar. Cualquier cliente MCP puede iniciarlo con:

- comando: `npx`
- argumentos: `-y`, `markdown-pdf-export`, `mcp`

La mayoría de los clientes (Claude Desktop, Cursor y muchos otros) usan este JSON:

```json
{
  "mcpServers": {
    "markdown-pdf": {
      "command": "npx",
      "args": ["-y", "markdown-pdf-export", "mcp"]
    }
  }
}
```

| Cliente | Dónde va |
|---|---|
| Claude Desktop | `claude_desktop_config.json` (macOS: `~/Library/Application Support/Claude/`, Windows: `%APPDATA%\Claude\`) |
| Cursor | `~/.cursor/mcp.json` |
| Zed | `settings.json`, bajo `"context_servers"` en lugar de `"mcpServers"` |
| VS Code | ejecute el comando de abajo |
| Claude Code | ejecute el comando de abajo |

```sh
code --add-mcp '{"name":"markdown-pdf","command":"npx","args":["-y","markdown-pdf-export","mcp"]}'
claude mcp add --scope user markdown-pdf -- npx -y markdown-pdf-export mcp
```

Tras `npm install -g markdown-pdf-export`, use `"command": "markdown-pdf-export"` con
`"args": ["mcp"]`. Si el editor se inicia desde el Dock o el menú Inicio y no encuentra `npx`, use
la ruta completa de `npx` (o de `node` y `cli.mjs`); `setup` escribe estas rutas por usted.

En los registros MCP, el servidor aparece como `io.github.matinfo-tech/markdown-pdf-export`.

El servidor lee los mismos [archivos de ajustes](/es/advanced/settings-file) que la línea de comandos. Un objeto `env`
en la entrada puede definir `MARKDOWN_PDF_SETTINGS`, `MARKDOWN_PDF_BROWSER` o
`MARKDOWN_PDF_DEBUG`, por ejemplo `"env": { "MARKDOWN_PDF_BROWSER": "msedge" }`.

## Las herramientas {#the-tools}

### export_markdown_pdf {#export-markdown-pdf}

Exporta un archivo Markdown a PDF y devuelve la ruta del PDF.

| Argumento | Valor |
|---|---|
| `input_path` | Obligatorio. El archivo Markdown. Use una ruta absoluta: una relativa parte de la carpeta en la que se inició el servidor. |
| `output_path` | El archivo PDF. Las rutas relativas parten de la carpeta del archivo Markdown. |
| `page_format`, `orientation`, `margin`, `scale`, `page_ranges`, `print_background` | Diseño de la página. |
| `font_family`, `heading_font_family`, `stylesheet_path`, `include_default_styles` | Texto y CSS. |
| `highlight`, `highlight_style` | Colores del código. |
| `math`, `math_options`, `toc`, `toc_options`, `heading_anchors`, `breaks`, `emoji` | Contenido. |
| `header`, `footer`, `display_header_footer` | Encabezado y pie de página, como objetos JSON. Sustituyen a los de los ajustes. |
| `open_after_export` | Abre el PDF al terminar. |

Son las [opciones de la línea de comandos](/es/advanced/cli#export-options) con `_` en lugar de `-`. Cualquier
argumento omitido se toma de los archivos de ajustes, y el front matter del documento tiene prioridad sobre todos
ellos. Los preajustes `look`, `font` y `template` no son argumentos de la herramienta; póngalos en el archivo
de ajustes.

### doctor_markdown_pdf {#doctor-markdown-pdf}

Indica si se encontró un navegador y cuál, qué archivos de ajustes se cargaron y los
ajustes efectivos. Argumento opcional: `input_path`, para incluir los ajustes de proyecto de ese
documento.

### install_browser_markdown_pdf {#install-browser-markdown-pdf}

Descarga Chromium (unos 200 MB), el navegador que dibuja el PDF. El asistente usa esta herramienta cuando no
encuentra Chrome ni Edge, después de preguntarle a usted. Si ya funciona un navegador, no se descarga nada
salvo que `force` sea `true`. Una descarga larga sigue en segundo plano: la herramienta responde
`installing`, y `doctor_markdown_pdf` indica cuándo ha terminado.

### open_studio_markdown_pdf {#open-studio-markdown-pdf}

Abre [Studio](/es/studio) en su navegador y devuelve su enlace privado. Las elecciones que guarde allí se aplican
a la siguiente exportación, sin reiniciar el servidor.

| Argumento | Valor |
|---|---|
| `file` | Un archivo Markdown para la vista previa en lugar del ejemplo. |
| `project_folder` | Edita el `.markdown-pdf.json` de esa carpeta en lugar de sus ajustes de usuario. |
| `open_browser` | `false` para devolver solo el enlace. |

Studio se ejecuta en su propio proceso y se detiene por sí solo unos minutos después de que cierre su página.

## Ejemplos de peticiones {#example-prompts}

```text
Export this file to PDF.
Export docs/guide.md to PDF in landscape on Letter paper, with a table of contents.
Export report.md with the monokai code theme and "Page {page} of {pages}" in the footer.
Export this file to PDF with maths, and save it as build/notes.pdf.
Run doctor_markdown_pdf and tell me which browser and settings are used.
Open Studio so I can design my pages.
Open Studio with report.md as the preview, for this project only.
```

El asistente convierte su petición en argumentos de la herramienta. Todo lo demás viene de sus archivos de ajustes.

## Cuando las herramientas no aparecen {#when-the-tools-do-not-show-up}

Compruebe que `npx -y markdown-pdf-export --help` funciona en un terminal y, después, reinicie el servidor desde la
lista de servidores del cliente, o reinicie el editor. Para «No usable Chrome/Chromium browser found», vea
[Navegador](/es/advanced/browser). Más ayuda: [Ayuda](/es/help).
