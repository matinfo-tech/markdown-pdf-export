---
description: "Cree su primer PDF a partir de Markdown en tres pasos: instale Node.js, abra un terminal, pegue una línea."
title: Primeros pasos
---

# Primeros pasos {#get-started}

<p class="lead">Tres pasos, unos cinco minutos. No necesita nada más instalado salvo Node.js.</p>

::: tip ¿Usa VS Code?
Instale en su lugar la [extensión Markdown PDF Export](https://marketplace.visualstudio.com/items?itemName=matinfo-tech.markdown-pdf-export): sin Node.js, sin terminal. El PDF
aparece junto a su Markdown mientras escribe, y **Design pages** abre Studio dentro del editor.
También está en [Open VSX](https://open-vsx.org/extension/matinfo-tech/markdown-pdf-export). En Cursor añade la vista previa, pero no las herramientas del chat: consulte
[Cursor](/es/editors#cursor).
:::

## 1. Instale Node.js {#_1-get-node-js}

Descárguelo de [nodejs.org](https://nodejs.org) e instálelo como cualquier otro programa (elija la
versión «LTS»). Si ya tiene Node.js 20 o una versión más reciente, omita este paso.

También necesita Google Chrome o Microsoft Edge en su ordenador. La mayoría de la gente ya tiene uno.

## 2. Abra un terminal {#_2-open-a-terminal}

<PickTabs group="os" tabs="mac:macOS,windows:Windows,linux:Linux">
<template #mac>

Pulse <kbd>Cmd</kbd> + <kbd>Space</kbd>, escriba **Terminal** y pulse <kbd>Return</kbd>.

</template>
<template #windows>

Pulse la tecla <kbd>Windows</kbd>, escriba **Terminal** (o **PowerShell**) y pulse <kbd>Enter</kbd>.

</template>
<template #linux>

Pulse <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>T</kbd>, o abra **Terminal** desde sus aplicaciones.

</template>
</PickTabs>

## 3. Pegue esta línea {#_3-paste-this-line}

<CopyCommand />

Pulse <kbd>Enter</kbd>. La primera vez tarda un poco más mientras se descarga. Después, **Studio**
se abre en su navegador: elija un estilo de página, un encabezado y un pie de página, y vea cómo cambia el PDF real.
Pulse **Save** cuando le guste.

![Studio: las opciones a la izquierda, el PDF real a la derecha](/img/studio.png)

## Cree su primer PDF {#make-your-first-pdf}

En Studio, pulse **Add to my editor** para exportar desde VS Code, Zed, Cursor o Claude con una
sola tecla o una sola frase. [Ver todos los editores](/es/editors).

O exporte directamente desde el terminal. Ponga la ruta de su archivo al final:

<CopyCommand command="npx -y markdown-pdf-export report.md" />

El PDF aparece junto a su archivo, con el mismo nombre.

<details>
<summary>¿Algo va mal? Dos comandos que ayudan</summary>

**Comprobarlo todo.** Muestra la versión, el navegador, su archivo de ajustes y qué editores están configurados,
con la solución para todo lo que falte:

<CopyCommand command="npx -y markdown-pdf-export doctor" />

**Configurar mis editores.** Encuentra los editores de su ordenador y pregunta, uno por uno, si debe añadir el
comando de exportación y las herramientas de IA. [Más sobre los editores](/es/editors).

<CopyCommand command="npx -y markdown-pdf-export setup" />

</details>

[¿Algo no ha funcionado? Ayuda](/es/help){.more}
