# Navegador {#browser}

Para quien quiere elegir qué navegador dibuja el PDF, o ve «No usable Chrome/Chromium browser found».

El PDF lo dibuja un navegador basado en Chromium que se ejecuta en segundo plano. Su navegador predeterminado no
cambia, y no se descarga nada salvo que usted lo pida.

## Qué navegador se usa {#which-browser-is-used}

Sin ningún ajuste, se usa el primero que arranca:

1. Google Chrome
2. Microsoft Edge
3. Chromium descargado con `install-browser`

Firefox y Safari no pueden dibujar el PDF. Si los usa, instale también Chrome o Edge, o
descargue Chromium una vez:

```sh
npx -y markdown-pdf-export install-browser
```

La descarga ocupa unos 200 MB y se hace una sola vez. Desde un asistente, pídale que instale el navegador:
llama a la herramienta `install_browser_markdown_pdf`, así que no hace falta ningún terminal.

## Elegir un navegador {#choose-a-browser}

Defina `MARKDOWN_PDF_BROWSER` para probar un solo navegador:

| Valor | Navegador |
|---|---|
| `chrome` | Google Chrome |
| `msedge` | Microsoft Edge |
| `chrome-beta`, `chrome-dev`, `chrome-canary` | un canal de vista previa de Chrome |
| `msedge-beta`, `msedge-dev`, `msedge-canary` | un canal de vista previa de Edge |
| `chromium` | el Chromium de `install-browser` |
| una ruta de archivo | ese programa de navegador |

```sh
MARKDOWN_PDF_BROWSER=msedge npx -y markdown-pdf-export report.md
```

Otros navegadores basados en Chromium (Brave, Vivaldi, una compilación de Chromium) funcionan con la ruta del programa,
pero el proyecto no los prueba. En macOS:

```sh
MARKDOWN_PDF_BROWSER="/Applications/Brave Browser.app/Contents/MacOS/Brave Browser" \
  npx -y markdown-pdf-export report.md
```

En una tarea del editor o en la entrada de un asistente, defínala en el bloque `env` (en las tareas de VS Code, dentro de
`options`):

```json
"env": { "MARKDOWN_PDF_BROWSER": "msedge" }
```

## Comprobar qué navegador se usa {#check-which-browser-is-used}

```sh
npx -y markdown-pdf-export doctor
```

La línea «Browser» indica si se encontró un navegador y su versión. `doctor --json` también muestra
`launch_options`: `{"channel":"chrome"}` para Chrome, `{"channel":"msedge"}` para Edge,
`{"channel":"chromium"}` para el Chromium descargado, `{"executablePath":"..."}` para una ruta.

## «No usable Chrome/Chromium browser found» {#no-usable-chrome-chromium-browser-found}

El mensaje enumera cada navegador probado y por qué falló. Corríjalo con una de estas opciones:

1. Instale Google Chrome o Microsoft Edge.
2. Ejecute `npx -y markdown-pdf-export install-browser`.
3. Defina `MARKDOWN_PDF_BROWSER` con un navegador basado en Chromium.

Si `MARKDOWN_PDF_BROWSER` está definida, compruébela primero: solo se prueba ese navegador, así que una ruta incorrecta da
este error aunque Chrome esté instalado.
