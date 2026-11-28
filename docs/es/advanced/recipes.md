# Recetas {#recipes}

Para quien quiere partir de un encabezado y pie de página ya preparados.

Cada receta descrita a continuación es una plantilla incluida en el paquete. Puede usarla de dos maneras:

- Corta: añada `"template": "<name>"` a su [archivo de ajustes](/es/advanced/settings-file). Las claves que escriba
  junto a ella tienen prioridad, así que puede cambiar una línea de la plantilla.
- Copia completa: ejecute `npx -y markdown-pdf-export init --template <name>` para escribir la plantilla entera en
  su archivo de ajustes y editarla. Añada `--project` para escribir en su lugar `.markdown-pdf.json` en la carpeta
  actual, y `--force` para sustituir un archivo existente.

Cómo funcionan las claves: [Encabezado y pie de página](/es/advanced/header-footer).

## Mínima {#minimal}

Números de página abajo y nada más. Adecuada para notas y borradores.

<LayoutDiagram template="minimal" />

<<< @/../templates/minimal.json

Para usarla: `"template": "minimal"` en el archivo de ajustes, o `npx -y markdown-pdf-export init --template minimal`.

## Simple {#simple}

Título y fecha arriba, «Page x of y» abajo. Adecuada para la mayoría de los documentos.

<LayoutDiagram template="simple" />

<<< @/../templates/simple.json

Para usarla: `"template": "simple"` en el archivo de ajustes, o `npx -y markdown-pdf-export init --template simple`.

## Corporativa {#corporate}

Logotipo de la empresa, título y fecha larga arriba, con una línea azul. Para informes y cartas que se envían fuera.

<LayoutDiagram template="corporate" />

<<< @/../templates/corporate.json

Ponga su logotipo en `assets/company-logo.svg` junto al archivo de ajustes, o cambie `left_image`.

Para usarla: `"template": "corporate"` en el archivo de ajustes, o `npx -y markdown-pdf-export init --template corporate`.

## Académica {#academic}

Autor y título en cursiva pequeña arriba, número de página centrado abajo, texto de estilo Times y
márgenes de 25 mm. Para artículos y tesis. Defina `author` en el front matter.

<LayoutDiagram template="academic" />

<<< @/../templates/academic.json

Para usarla: `"template": "academic"` en el archivo de ajustes, o `npx -y markdown-pdf-export init --template academic`. Combínela con `"look": "academic"` para el
estilo del cuerpo a juego.

## Dos logotipos {#two-logos}

Su logotipo a la izquierda, el logotipo de un socio a la derecha, el título entre ellos y un pie de página
«Confidential». Para proyectos conjuntos y acuerdos.

<LayoutDiagram template="two-logo" />

<<< @/../templates/two-logo.json

Ponga `our-logo.svg` y `partner-logo.svg` en una carpeta `assets` junto al archivo de ajustes, y cambie
«Company Name» en `left_text`.

Para usarla: `"template": "two-logo"` en el archivo de ajustes, o `npx -y markdown-pdf-export init --template two-logo`.

## Variables personalizadas {#custom-variables}

Imprima valores de cada documento, como el nombre de un cliente o un número de versión, en el encabezado y
el pie de página. Escriba la disposición una vez en el archivo de ajustes:

```json
{
  "margin": { "top": "25mm", "bottom": "20mm" },
  "header": {
    "height": "15mm",
    "padding": "0 15mm",
    "border_bottom": "1px solid #ddd",
    "left_text": "{client}",
    "center_text": "{title}",
    "right_text": "{project_code}"
  },
  "footer": {
    "height": "10mm",
    "padding": "0 15mm",
    "font_size": "8px",
    "color": "#666",
    "left_text": "Version {version}, {status}",
    "right_text": "Page {page} of {pages}"
  }
}
```

Después rellene los valores en el front matter de cada documento:

```markdown
---
title: Website redesign proposal
client: Acme Corp
project_code: ACM-2041
version: "1.2"
status: Draft
---

# Website redesign proposal
```

El encabezado muestra «Acme Corp», el título y «ACM-2041»; el pie de página muestra «Version 1.2, Draft» y los
números de página. Un documento al que le falte uno de estos campos muestra el marcador tal como está escrito, así que dé a todos
los documentos los mismos campos.

Las reglas para los nombres de los campos (letras, dígitos y guiones bajos; no distinguen mayúsculas de minúsculas; nombres reservados) están
en [Opciones por documento](/es/advanced/per-document#custom-variables).
