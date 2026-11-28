---
description: "Resuelva los problemas habituales al exportar Markdown a PDF: navegador no encontrado, ajustes no usados, logotipo ausente."
title: Ayuda
---

# Ayuda {#help}

<p class="lead">Empiece aquí: esto lo comprueba todo y le dice qué debe corregir.</p>

<CopyCommand command="npx -y markdown-pdf-export doctor" />

Cuando todo está bien, dice **Everything is ready**. Si no, cada línea con una cruz le indica qué
hacer. Los problemas más comunes:

## «No usable Chrome/Chromium browser found» {#no-usable-chrome-chromium-browser-found}

Instale [Google Chrome](https://www.google.com/chrome/) o Microsoft Edge, o deje que la herramienta descargue
su propia copia (unos 200 MB, una sola vez):

<CopyCommand command="npx -y markdown-pdf-export install-browser" />

## «npx: command not found» o «node is not recognized» {#npx-command-not-found-or-node-is-not-recognized}

Falta Node.js, o el terminal ya estaba abierto antes de instalarlo. Instálelo desde
[nodejs.org](https://nodejs.org) y luego cierre el terminal y abra uno nuevo.

## El PDF no usa mi encabezado, mi pie de página ni mi estilo {#the-pdf-does-not-use-my-header-footer-or-style}

Ejecute `doctor` y mire la línea **Settings**: muestra qué archivo de ajustes se usa. Guarde de nuevo en
[Studio](/es/studio) si no muestra ninguno. Un archivo `.markdown-pdf.json` en la carpeta de su proyecto prevalece sobre sus
propios ajustes para los documentos de esa carpeta.

## Mi editor no muestra la tarea o el asistente no puede exportar {#my-editor-does-not-show-the-task-or-the-assistant-cannot-export}

Reinicie el editor después de añadir la tarea o la entrada del asistente. En Zed y VS Code, compruebe que el
asistente está en modo agente. Después siga de nuevo los pasos para su editor: [Su editor](/es/editors).

## Mi logotipo o mi imagen no aparece {#my-logo-or-image-does-not-appear}

Use PNG, JPG o SVG. En Studio, suelte de nuevo la imagen en una posición y pulse **Save**. Las imágenes de su
documento se buscan junto al archivo Markdown: `![Chart](images/chart.png)`.

## Parte de mi HTML se muestra como texto o falta {#some-of-my-html-is-shown-as-text-or-missing}

El HTML sin procesar que puede ejecutar código o cargar otras páginas (`<script>`, `<iframe>`, `<object>`, `<meta>`,
`<link>`, `onclick`…) se filtra del documento de forma predeterminada. Consulte
[HTML sin procesar y seguridad](/es/advanced/content#raw-html-and-safety) para ver la lista completa y cómo desactivarlo
en los documentos de su confianza.

## La primera exportación es lenta {#the-first-export-is-slow}

La primera ejecución descarga la herramienta; las siguientes arrancan desde una caché. Para el arranque más rápido, instálela
una vez con `npm install -g markdown-pdf-export` y use `markdown-pdf-export` en lugar de
`npx -y markdown-pdf-export`.

## ¿Sigue sin resolverlo? {#still-stuck}

[Abra una incidencia en GitHub](https://github.com/matinfo-tech/markdown-pdf-export/issues) y pegue lo que
muestra `doctor`.
