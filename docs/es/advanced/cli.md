# Línea de comandos {#command-line}

Para quien exporta desde un terminal, un script o CI, y quiere todos los comandos y opciones.

```sh
npx -y markdown-pdf-export report.md
```

Esto escribe `report.pdf` junto a `report.md` y muestra su ruta. `npx -y` descarga el paquete la
primera vez y lo reutiliza después. Tras `npm install -g markdown-pdf-export`, el comando es
simplemente `markdown-pdf-export`. Se necesita Node.js 20 o posterior.

## Comandos {#commands}

| Comando | Qué hace |
|---|---|
| `markdown-pdf-export <file.md> [options]` | Exporta un archivo. |
| `markdown-pdf-export` | En un terminal: un menú corto (configurar un editor, abrir Studio, comprobar, ayuda). |
| `markdown-pdf-export studio [--project] [--file <doc.md>] [--no-project-settings] [--port <n>] [--no-open] [--embedded]` | Abre [Studio](/es/studio). `--project` edita `./.markdown-pdf.json`; `--file` muestra la vista previa de su propio documento (con el `.markdown-pdf.json` cercano, salvo con `--no-project-settings`); `--no-open` solo muestra el enlace; `--embedded` es para [los editores que muestran Studio en su propio panel](#studio-inside-an-editor). |
| `markdown-pdf-export init [--look <n>] [--font <n>] [--template <n>] [--project] [--force] [--list]` | Crea el archivo de ajustes. Vea [Archivo de ajustes](/es/advanced/settings-file#create-it-with-init). |
| `markdown-pdf-export init --from <file> [--project] [--force]` | Instala un archivo de ajustes que ya tiene, como el de [Diseñar en línea](/es/online). Vea [Instalar un archivo que ya tiene](/es/advanced/settings-file#install-a-file-you-already-have). |
| `markdown-pdf-export setup [zed\|vscode\|cursor\|claude-code\|claude-desktop\|copilot-cli\|all] [--write\|--print]` | Configura la tarea de exportación y las herramientas de IA en los editores encontrados. En un terminal pregunta editor por editor y omite lo que ya está configurado. `--write` lo configura todo sin preguntar; `--print` solo muestra lo que hay que añadir. Los archivos que faltan se crean y se ejecuta el comando propio del editor. En un archivo existente solo se añade la nueva entrada (los comentarios y el formato se conservan, y se guarda una copia como `<file>.markdown-pdf.bak`); un archivo que no se puede leer se deja como está y usted recibe el fragmento que debe pegar. En Zed también añade un atajo de teclado, ⌘K ⌘E (Ctrl+K Ctrl+E). |
| `markdown-pdf-export doctor [file.md] [--json]` | Muestra la versión y comprueba Node, el navegador, los archivos de ajustes y lo que está configurado en cada editor. |
| `markdown-pdf-export install-browser` | Descarga Chromium (unos 200 MB). Vea [Navegador](/es/advanced/browser). |
| `markdown-pdf-export mcp` | Se ejecuta como servidor de herramientas para asistentes. Vea [Herramientas para asistentes de IA (MCP)](/es/advanced/assistant-tools). |
| `markdown-pdf-export --help`, `--version` | Muestra la ayuda o la versión. |

## Opciones de exportación {#export-options}

Cada opción es también una clave de ajustes (escrita con `_` en lugar de `-`). Una opción dada en la línea
de comandos tiene prioridad sobre los archivos de ajustes; el front matter tiene prioridad sobre ambos.

| Opción | Valor |
|---|---|
| `-o`, `--output`, `--output-path <file.pdf>` | Archivo de salida. |
| `--page-format <name>` | `A4`, `Letter`, `Legal`, `Tabloid`, `Ledger`, `A0` a `A6`. |
| `--orientation <name>` | `portrait` o `landscape`. |
| `--margin <size or json>` | `20mm` para todos los lados, o `'{"top":"25mm"}'`. |
| `--scale <n>` | Zoom del contenido, `1` de forma predeterminada. |
| `--page-ranges <ranges>` | Páginas que se conservan, por ejemplo `'1-5, 8'`. |
| `--print-background` | Imprime los colores de fondo (activado de forma predeterminada). |
| `--font-family <css>` | Fuente del texto, como lista de fuentes CSS. |
| `--heading-font-family <css>` | Fuente de los títulos. |
| `--accent-color <#hex>` | Color del tema de los estilos de página `report` y `technical`. |
| `--stylesheet-path <file.css>` | Su CSS, relativo al archivo Markdown. |
| `--include-default-styles` | Usa la hoja de estilos integrada (activado de forma predeterminada). |
| `--highlight` | Colorea los bloques de código (activado de forma predeterminada). |
| `--highlight-style <theme.css>` | Tema de colores del código, por ejemplo `monokai.css`. |
| `--breaks` | Cada línea nueva es un salto de línea. |
| `--emoji` | Convierte los `:shortcodes:` en emoji (activado de forma predeterminada). |
| `--math` | Dibuja las matemáticas `$...$` con KaTeX. |
| `--math-options <json>` | `'{"macros":{"\\RR":"\\mathbb{R}"}}'` |
| `--toc` | Sustituye `[[toc]]` por un índice. |
| `--toc-options <json>` | `'{"level":[2,3],"list_type":"ol"}'` |
| `--no-heading-anchors` | No da ids a los títulos (activados de forma predeterminada). |
| `--no-mermaid` | Imprime los bloques ` ```mermaid ` como código en lugar de diagramas (los diagramas están activados de forma predeterminada). |
| `--header <json>`, `--footer <json>` | Sustituye el encabezado o el pie de página, por ejemplo `'{"center_text":"Page {page}"}'`. |
| `--display-header-footer` | Muestra el área del encabezado y del pie de página. No es necesario cuando hay un encabezado o un pie de página definido. |
| `--open-after-export` | Abre el PDF al terminar. |
| `--settings <file.json or json>` | Usa estos ajustes en lugar del archivo de usuario. |
| `--sanitize <safe or none>` | HTML sin procesar en el documento: `safe` (predeterminado) o `none`, vea [HTML sin procesar y seguridad](/es/advanced/content#raw-html-and-safety). |
| `--no-project-settings` | Ignora los archivos `.markdown-pdf.json`. Para documentos de los que no se fía: un archivo de proyecto puede desactivar la [seguridad del HTML sin procesar](/es/advanced/content#raw-html-and-safety). |
| `--watch` | Exporta de nuevo cuando cambia el archivo o un archivo de ajustes. |
| `--json` | Muestra el resultado como JSON en lugar de la ruta del PDF, vea [Salida y códigos de salida](#output-and-exit-codes). No con `--watch`. |

Las opciones de sí o no aceptan `--toc`, `--toc=true`, `--toc=false` y `--no-toc`. Los valores JSON necesitan
comillas simples en un shell POSIX.

Qué hace cada opción en detalle: [Todos los ajustes](/es/reference/settings).

### Dónde se guarda el PDF {#where-the-pdf-goes}

Sin `-o`, el PDF se guarda junto al archivo Markdown, o en `output_directory` cuando los ajustes
lo definen (relativo al archivo Markdown). Una ruta `-o` relativa también es relativa a la carpeta
del archivo Markdown, no a la carpeta actual. Las carpetas que faltan se crean.

### --settings {#settings}

`--settings` acepta un archivo JSON o JSON en línea. Sustituye al archivo de usuario (y a
`MARKDOWN_PDF_SETTINGS`); un `.markdown-pdf.json` de proyecto se sigue aplicando por encima. Lee las mismas
claves que un archivo de ajustes, incluidos los preajustes `look`, `font`, `heading_font` y `template`.
Añada `--no-project-settings` para omitir también el archivo de proyecto.

### --watch {#watch}

`npx -y markdown-pdf-export notes.md --watch` exporta una vez, y después de nuevo cada vez que guarda el
archivo Markdown o un archivo de ajustes que usa. Deténgalo con Ctrl+C.

## Variables de entorno {#environment-variables}

| Variable | Valor |
|---|---|
| `MARKDOWN_PDF_SETTINGS` | JSON en línea o la ruta a un archivo JSON, que se usa en lugar del archivo de ajustes de usuario. |
| `MARKDOWN_PDF_BROWSER` | `chrome`, `msedge`, `chromium`, o la ruta a un navegador. Vea [Navegador](/es/advanced/browser). |
| `MARKDOWN_PDF_DEBUG` | `1` escribe `markdown-pdf-debug.log` en la carpeta temporal; una ruta de archivo escribe en ese archivo. |

## Salida y códigos de salida {#output-and-exit-codes}

Si todo va bien, lo único que se muestra en la salida estándar es la ruta del PDF. Los mensajes y los errores van a
la salida de error estándar.

Con `--json`, la salida estándar es en su lugar un único objeto JSON, para scripts y editores:

```json
{
  "input_path": "/work/notes.md",
  "output_path": "/work/notes.pdf",
  "page_format": "A4",
  "sanitize": "safe",
  "removed_html": ["<script>"],
  "diagram_errors": [],
  "settings_files": ["/home/me/.config/markdown-pdf-export/settings.json"]
}
```

`removed_html` muestra el HTML sin procesar que el [modo seguro](/es/advanced/content#raw-html-and-safety) ha
eliminado, `diagram_errors` los diagramas Mermaid que se han dejado como código, y `settings_files` los archivos de ajustes
que se han usado. El objeto tiene algunas claves más (márgenes, orientación, escala).

| Código | Significado |
|---|---|
| `0` | Éxito. |
| `1` | La exportación ha fallado (archivo no encontrado, ningún navegador, error de renderizado). `doctor` también devuelve `1` cuando hay algo que corregir. |
| `2` | Uso incorrecto: opción desconocida, valor no válido, archivo que falta. |

## Studio dentro de un editor {#studio-inside-an-editor}

Una extensión de editor puede mostrar [Studio](/es/studio) en su propio panel en lugar de en una pestaña del navegador. Inícielo
con `markdown-pdf-export studio --embedded`: no se abre ningún navegador, el enlace privado se muestra en
la salida estándar como de costumbre, y los pasos de *Add to my editor* están desactivados.

La extensión guarda para sí el token de ese enlace y envía las peticiones `/api/...` de Studio en
nombre de la página. Para ello existen tres cosas:

- **Qué documento dibujar.** El cuerpo de un `POST /api/preview` puede llevar
  `"source": { "file": "/absolute/doc.md", "text": "…" }` junto a `settings`. `file` es el
  documento de la vista previa; `text`, cuando se indica, se dibuja en lugar de lo que contiene el archivo en el disco (texto
  aún no guardado). La respuesta tiene una cabecera `X-Preview-Name`. Un Studio iniciado sin `--embedded`
  rechaza `source`.
- **Qué ha cambiado la vista previa.** Cada respuesta de vista previa tiene una cabecera `X-Preview-Report`:
  JSON codificado para URL con `removed_html` y `diagram_errors`, como en `--json` más arriba.
- **Ganchos de la página.** Un evento `studio:refresh` en `window` vuelve a dibujar la vista previa. Si
  `window.studioHost.showPdf(blob)` existe antes de que se ejecute el script de Studio, se llama con cada
  PDF, en lugar de los marcos del visor integrado, y devuelve una promesa.

## Scripts {#scripts}

Exportar todos los archivos Markdown de una carpeta a `build/`:

```sh
mkdir -p build
for f in docs/*.md; do
  npx -y markdown-pdf-export "$f" -o "$PWD/build/$(basename "${f%.md}").pdf"
done
```

## CI {#ci}

GitHub Actions en Ubuntu ya tiene Google Chrome, así que basta con esto:

```yaml
- uses: actions/setup-node@v4
  with:
    node-version: 22
- run: npx -y markdown-pdf-export doctor || npx -y markdown-pdf-export install-browser
- run: npx -y markdown-pdf-export README.md -o "$PWD/dist/README.pdf"
```

`doctor` falla cuando no encuentra ningún navegador, lo que inicia la descarga. Haga commit de un
`.markdown-pdf.json` en el repositorio para que CI use los mismos ajustes que usted.
