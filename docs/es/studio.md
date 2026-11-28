---
description: "Studio: elija un estilo de página, fuentes, encabezado, pie de página y logotipo, y vea cómo se actualiza el PDF real con cada clic."
title: Studio
---

# Studio {#studio}

<p class="lead">Diseñe sus páginas una sola vez. Studio muestra el PDF real mientras hace clic, y después cada exportación usa sus elecciones.</p>

<CopyCommand />

Desde un asistente conectado al exportador, pida en su lugar «Abre Studio»: no necesita terminal.

![Studio: las opciones a la izquierda, el PDF real a la derecha](/img/studio.png)

## Qué elige {#what-you-choose}

**Page style.** Clean, Report, Academic, Compact o Technical. Cada uno define el aspecto de los títulos,
el texto, las tablas y el código.

**Fonts and paper.** Una fuente para el texto y otra para los títulos, el tamaño del papel, vertical u
horizontal, los márgenes y los colores de los bloques de código. Con el estilo de página *Report* o *Technical*,
*Theme colour* (plegado bajo la fuente de los títulos) cambia el color de la línea bajo el título,
los títulos de sección y las barras junto al código y las citas.

**Header and footer.** Elija un punto de partida y luego haga clic en cualquiera de las seis posiciones de la página pequeña para
cambiarla. Escriba texto, o pulse *Title*, *Page 1 of 9*, *Date* o *Author* para insertarlo. Para añadir un
logotipo, suelte una imagen en una posición y luego ajuste su tamaño con el control deslizante.

**Save.** Eso es todo. Las exportaciones desde su editor, su asistente de IA y el terminal tienen ahora este
aspecto.

## Añádalo a su editor {#add-it-to-your-editor}

Pulse **Add to my editor**. Studio encuentra VS Code, Zed, Cursor y Claude en su ordenador y añade
el comando de exportación por usted, o le muestra qué debe pegar. Más información en [Su editor](/es/editors).

## Conviene saber {#good-to-know}

- Sus elecciones se guardan en un solo archivo de ajustes. La versión anterior se conserva como copia de seguridad a su lado.
- Los logotipos se copian junto al archivo de ajustes. Un logotipo que sustituya o quite se elimina al guardar.
- Un diseño para un solo proyecto: inicie Studio desde la carpeta del proyecto con `--project`.
- Vea la vista previa de su propio documento en lugar del ejemplo: añada `--file report.md`.
- Cada sección tiene un enlace **Help** a su página de este sitio. *Going further*, al final, enlaza
  con los [ajustes por documento](/es/advanced/per-document) y la
  [referencia de encabezado y pie de página](/es/reference/header-footer).
- Studio solo se ejecuta en su ordenador y se cierra por sí solo unos minutos después de que cierre la página.
  No se sube nada.

## Lo que Studio no hace {#what-studio-does-not-do}

Tres posiciones arriba y tres abajo, cada una con texto o un logotipo. No es un diseñador de páginas libre:
no se puede arrastrar, no hay fuentes web, un solo tamaño y color de texto para el encabezado y el pie de página. Si necesita
más, el archivo de ajustes puede hacerlo, y Studio conserva lo que usted escriba ahí a mano.

[¿Necesita más control? Avanzado](/es/advanced/){.more}
