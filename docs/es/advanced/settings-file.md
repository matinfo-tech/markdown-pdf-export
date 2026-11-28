# Archivo de ajustes {#settings-file}

Para quienes quieren editar sus ajustes a mano, mantener ajustes distintos por proyecto o entender qué ajuste prevalece.

Un archivo de ajustes es un pequeño archivo JSON. Este está completo:

```json
{
  "$schema": "https://markdown-pdf.matinfo.tech/schema/settings.schema.json",
  "look": "report",
  "font": "serif",
  "template": "simple"
}
```

Studio e `init` escriben este archivo por usted, e `init --from` instala uno que haya descargado. Todas las exportaciones lo leen: la línea de comandos, las tareas del editor y
las herramientas del asistente de IA.

## Dónde se encuentra {#where-it-lives}

| Sistema | Ruta |
|---|---|
| macOS, Linux | `~/.config/markdown-pdf-export/settings.json` (o `$XDG_CONFIG_HOME/markdown-pdf-export/settings.json` cuando `XDG_CONFIG_HOME` está definido) |
| Windows | `%APPDATA%\markdown-pdf-export\settings.json` |

El archivo es opcional. Sin él, se usan los valores predeterminados integrados (A4, márgenes de 15 mm, sin encabezado ni
pie de página).

Para usar otro archivo en su lugar, defina `MARKDOWN_PDF_SETTINGS` con la ruta de un archivo o con el propio JSON. Entonces el archivo
de usuario no se lee en absoluto:

```sh
MARKDOWN_PDF_SETTINGS=~/work/pdf-settings.json npx -y markdown-pdf-export report.md
```

## Crearlo con init {#create-it-with-init}

```sh
npx -y markdown-pdf-export init
```

En un terminal, `init` pregunta por un estilo de página, una fuente, un encabezado y un pie de página, el tamaño del papel y un
logotipo opcional. Con opciones no pregunta nada:

```sh
npx -y markdown-pdf-export init --look report --font serif --template simple
npx -y markdown-pdf-export init --template corporate --project
```

| Opción | Efecto |
|---|---|
| `--look <name>` | Preajuste de estilo de página (ver más abajo). |
| `--font <name>` | Preajuste de fuente (ver más abajo). |
| `--template <name>` | Preajuste de encabezado y pie de página. Predeterminado: `minimal`. |
| `--project` | Escribe `.markdown-pdf.json` en la carpeta actual en lugar del archivo de usuario. |
| `--force` | Sobrescribe un archivo existente. Sin esta opción, `init` se niega. |
| `--list` | Muestra los nombres de las plantillas y se detiene. |

Con `--look` o `--font`, `init` escribe la forma corta que se muestra al principio de esta página. Con
`--template` solo, copia la plantilla entera para que pueda editar cada línea.

### Instalar un archivo que ya tiene {#install-a-file-you-already-have}

Si diseñó sus ajustes en [Diseñar en línea](/es/online), o recibió un archivo de ajustes de un colega,
`init --from` lo comprueba y lo coloca donde la herramienta lo busca:

```sh
npx -y markdown-pdf-export init --from ~/Downloads/settings.json
npx -y markdown-pdf-export init --from ~/Downloads/settings.json --project
```

| Comportamiento | Detalle |
|---|---|
| Destino | El archivo de usuario, o `.markdown-pdf.json` en la carpeta actual con `--project`. |
| Comprobación | El archivo debe ser un objeto JSON. Un JSON no válido detiene el proceso con un error y no se escribe nada. Un nombre de preajuste desconocido (como `"look": "fancy"`) muestra una advertencia; el archivo se instala de todos modos. |
| Contenido | Se copia tal como está escrito (no se reescribe nada). Se elimina la marca de orden de bytes. |
| Archivo existente | Se rechaza a menos que añada `--force`. Con `--force`, el archivo anterior se conserva a su lado como `settings.json.bak`. |
| Logotipo | Las rutas de imagen son relativas al archivo de destino. Si un logotipo que menciona el archivo no existe, `init` indica dónde ponerlo, por ejemplo `…/markdown-pdf-export/assets/logo.png`. |

`--from` no se puede combinar con `--look`, `--font` ni `--template`.

## Ajustes de proyecto {#project-settings}

Ponga un archivo `.markdown-pdf.json` en una carpeta de proyecto para cambiar los ajustes de los documentos que contiene.
Usa las mismas claves que el archivo de usuario.

```json
{
  "template": "corporate",
  "page_format": "Letter"
}
```

Para cada documento, la herramienta busca el `.markdown-pdf.json` más cercano en la carpeta del documento
y luego en cada carpeta superior. Solo se usa el más cercano. Se combina con el archivo de usuario clave
por clave: las claves que usted define sustituyen a las mismas claves del archivo de usuario, y los objetos anidados como `margin` o
`header` se fusionan. Para quitar algo que define el archivo de usuario, como su encabezado, escriba
`"header": null`.

Para editar un archivo de proyecto en Studio, ejecute `npx -y markdown-pdf-export studio --project` en esa carpeta.

## Qué ajuste prevalece {#which-setting-wins}

De menor a mayor prioridad:

1. Los valores predeterminados integrados.
2. El archivo de usuario, o `MARKDOWN_PDF_SETTINGS`, o `--settings` en la línea de comandos (cada uno sustituye al
   archivo de usuario).
3. El archivo de proyecto `.markdown-pdf.json` más cercano.
4. Las opciones de una exportación: opciones de la línea de comandos como `--orientation landscape`, o los argumentos que un
   asistente de IA pasa a la herramienta de exportación.
5. El bloque `pdf:` del front matter del documento. Consulte [Por documento](/es/advanced/per-document).

## Preajustes cortos {#short-presets}

Cuatro claves definen muchas cosas a la vez. Escriba a su lado las claves que quiera cambiar: las claves escritas en
el mismo archivo siempre prevalecen sobre un preajuste.

### look: el estilo de página {#look-the-page-style}

| Valor | Descripción |
|---|---|
| `clean` | Predeterminado. Estilo GitHub, neutro. |
| `report` | Títulos con serifa, línea marcada bajo el título. Informes empresariales. |
| `academic` | Texto con serifa, justificado, color mínimo, márgenes de 25 mm. Artículos y tesis. |
| `compact` | Denso y pequeño, márgenes de 10 mm. Más texto por página. |
| `technical` | Bloques de código enmarcados, acentos azules. Documentos con código. |

Un estilo de página define `stylesheet_path`, y algunos también definen `highlight_style` y `margin`. Consulte
[Estilos](/es/advanced/styling).

### font y heading_font: las fuentes {#font-and-heading-font-the-fonts}

`font` define la fuente del texto, `heading_font` la de los títulos (h1 a h6). Ambas aceptan los mismos valores:

| Valor | Usa la primera instalada de |
|---|---|
| `sans` | la fuente de interfaz del sistema, Segoe UI, Helvetica, Arial |
| `serif` | Georgia, Times New Roman, Times |
| `book` | Iowan Old Style, Palatino, Book Antiqua, Georgia |
| `humanist` | Seravek, Gill Sans, Ubuntu, Calibri, DejaVu Sans |
| `geometric` | Avenir, Montserrat, Corbel, Century Gothic |
| `office` | Aptos, Calibri, Carlito, Segoe UI, Arial (las fuentes de Microsoft Office) |
| `mono` | SF Mono, Menlo, Consolas |
| `system` | la fuente de interfaz del sistema |

Para cualquier otra fuente, use `font_family` y `heading_font_family` con una lista de fuentes CSS.

### template: el encabezado y el pie de página {#template-the-header-and-footer}

Valores: `minimal`, `simple`, `corporate`, `academic`, `two-logo`. Cada uno se muestra con un dibujo
en [Recetas](/es/advanced/recipes). Cuando `template` y `look` definen ambos los márgenes, prevalece la plantilla.

## Rutas dentro de un archivo de ajustes {#paths-inside-a-settings-file}

Las rutas relativas de un archivo de ajustes (`stylesheet_path`, `assets_directory`, las imágenes del encabezado y del pie de página)
son relativas a la carpeta de ese archivo de ajustes. Un logotipo junto a su archivo de usuario se puede escribir como
`"logo.svg"`. Las rutas que empiezan por `~/` parten de su carpeta personal.

Para compartir imágenes, defina `assets_directory` una vez y luego escriba `@/` delante del nombre de una imagen, por ejemplo
`"@/logo.svg"`. Esto también funciona en el front matter de un documento. Consulte
[La carpeta de recursos](/es/advanced/header-footer#the-assets-folder).

## Autocompletado {#autocomplete}

Mantenga la línea `$schema` al principio. VS Code, Zed y otros editores con un servidor de lenguaje JSON completan entonces
las claves, muestran los valores permitidos y subrayan los errores.

Todas las claves se enumeran en [Todos los ajustes](/es/reference/settings).

## Comprobar qué se usa {#check-what-is-used}

```sh
npx -y markdown-pdf-export doctor docs/report.md
```

`doctor` enumera los archivos de ajustes que ha cargado, cualquier error de JSON que contengan y el navegador que ha encontrado. Con un
archivo Markdown, incluye el archivo de proyecto de ese documento. `--json` muestra los ajustes
efectivos. Un nombre de preajuste desconocido (por ejemplo `"look": "fancy"`) muestra una advertencia y se ignora.
