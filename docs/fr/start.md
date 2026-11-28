---
description: "Créez votre premier PDF à partir de Markdown en trois étapes : installez Node.js, ouvrez un terminal, collez une ligne."
title: Bien démarrer
---

# Bien démarrer {#get-started}

<p class="lead">Trois étapes, environ cinq minutes. Vous n'avez rien d'autre à installer que Node.js.</p>

::: tip Vous utilisez VS Code ?
Installez plutôt l'[extension Markdown PDF Export](https://marketplace.visualstudio.com/items?itemName=matinfo-tech.markdown-pdf-export) : ni Node.js, ni terminal. Le PDF
apparaît à côté de votre Markdown pendant que vous tapez, et **Concevoir les pages** ouvre Studio dans l'éditeur. Elle
est aussi sur [Open VSX](https://open-vsx.org/extension/matinfo-tech/markdown-pdf-export). Dans Cursor, elle ajoute l'aperçu mais pas les outils du chat : voir
[Cursor](/fr/editors#cursor).
:::

## 1. Installez Node.js {#_1-get-node-js}

Téléchargez-le sur [nodejs.org](https://nodejs.org) et installez-le comme n'importe quel autre programme (choisissez la
version « LTS »). Si vous avez déjà Node.js 20 ou plus récent, passez cette étape.

Il vous faut aussi Google Chrome ou Microsoft Edge sur votre ordinateur. La plupart des gens en ont déjà un.

## 2. Ouvrez un terminal {#_2-open-a-terminal}

<PickTabs group="os" tabs="mac:macOS,windows:Windows,linux:Linux">
<template #mac>

Appuyez sur <kbd>Cmd</kbd> + <kbd>Space</kbd>, tapez **Terminal** et appuyez sur <kbd>Return</kbd>.

</template>
<template #windows>

Appuyez sur la touche <kbd>Windows</kbd>, tapez **Terminal** (ou **PowerShell**) et appuyez sur <kbd>Enter</kbd>.

</template>
<template #linux>

Appuyez sur <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>T</kbd>, ou ouvrez **Terminal** depuis vos applications.

</template>
</PickTabs>

## 3. Collez cette ligne {#_3-paste-this-line}

<CopyCommand />

Appuyez sur <kbd>Enter</kbd>. La première fois prend un peu plus de temps, le temps du téléchargement. Ensuite, **Studio**
s'ouvre dans votre navigateur : choisissez un style de page, un en-tête et un pied de page, et regardez le vrai PDF changer.
Appuyez sur **Enregistrer** (*Save*) quand le résultat vous plaît.

![Studio : les choix à gauche, le vrai PDF à droite](/img/studio.png)

## Créez votre premier PDF {#make-your-first-pdf}

Dans Studio, appuyez sur **Ajouter à mon éditeur** (*Add to my editor*) pour exporter depuis VS Code, Zed, Cursor ou Claude en une
touche ou en une phrase. [Voir tous les éditeurs](/fr/editors).

Ou exportez directement depuis le terminal. Mettez le chemin de votre fichier à la fin :

<CopyCommand command="npx -y markdown-pdf-export report.md" />

Le PDF apparaît à côté de votre fichier, avec le même nom.

<details>
<summary>Un problème ? Deux commandes qui aident</summary>

**Tout vérifier.** Affiche la version, le navigateur, votre fichier de paramètres et les éditeurs configurés,
avec la solution pour tout ce qui manque :

<CopyCommand command="npx -y markdown-pdf-export doctor" />

**Configurer mes éditeurs.** Trouve les éditeurs sur votre ordinateur et demande, un par un, s'il faut y ajouter la
commande d'export et les outils IA. [Plus sur les éditeurs](/fr/editors).

<CopyCommand command="npx -y markdown-pdf-export setup" />

</details>

[Quelque chose n'a pas marché ? Aide](/fr/help){.more}
