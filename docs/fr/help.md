---
description: "Résolvez les problèmes courants de l'export de Markdown en PDF : navigateur introuvable, paramètres non utilisés, logo manquant."
title: Aide
---

# Aide {#help}

<p class="lead">Commencez ici : cette commande vérifie tout et vous dit quoi corriger.</p>

<CopyCommand command="npx -y markdown-pdf-export doctor" />

Quand tout va bien, elle affiche **Everything is ready**. Sinon, chaque ligne marquée d'une croix vous dit quoi
faire. Les problèmes les plus courants :

## « No usable Chrome/Chromium browser found » {#no-usable-chrome-chromium-browser-found}

Installez [Google Chrome](https://www.google.com/chrome/) ou Microsoft Edge, ou laissez l'outil télécharger
sa propre copie (environ 200 Mo, une seule fois) :

<CopyCommand command="npx -y markdown-pdf-export install-browser" />

## « npx: command not found » ou « node is not recognized » {#npx-command-not-found-or-node-is-not-recognized}

Node.js manque, ou le terminal était ouvert avant que vous l'installiez. Installez-le depuis
[nodejs.org](https://nodejs.org), puis fermez le terminal et ouvrez-en un nouveau.

## Le PDF n'utilise pas mon en-tête, mon pied de page ou mon style {#the-pdf-does-not-use-my-header-footer-or-style}

Lancez `doctor` et regardez la ligne **Settings** : elle indique quel fichier de paramètres est utilisé. Enregistrez à nouveau dans
[Studio](/fr/studio) si elle n'en indique aucun. Un fichier `.markdown-pdf.json` dans le dossier de votre projet l'emporte sur vos
propres paramètres pour les documents de ce dossier.

## Mon éditeur n'affiche pas la tâche, ou l'assistant ne peut pas exporter {#my-editor-does-not-show-the-task-or-the-assistant-cannot-export}

Redémarrez l'éditeur après avoir ajouté la tâche ou l'entrée de l'assistant. Dans Zed et VS Code, vérifiez que
l'assistant est en mode agent. Puis suivez à nouveau les étapes pour votre éditeur : [Votre éditeur](/fr/editors).

## Mon logo ou mon image n'apparaît pas {#my-logo-or-image-does-not-appear}

Utilisez du PNG, du JPG ou du SVG. Dans Studio, déposez à nouveau l'image sur une zone et appuyez sur **Enregistrer** (*Save*). Les images de votre
document sont cherchées à côté du fichier Markdown : `![Chart](images/chart.png)`.

## Une partie de mon HTML s'affiche comme du texte ou manque {#some-of-my-html-is-shown-as-text-or-missing}

Le HTML brut qui peut exécuter du code ou charger d'autres pages (`<script>`, `<iframe>`, `<object>`, `<meta>`,
`<link>`, `onclick`…) est retiré du document par défaut. Voir
[HTML brut et sécurité](/fr/advanced/content#raw-html-and-safety) pour la liste complète et pour savoir comment désactiver ce filtre
pour les documents en lesquels vous avez confiance.

## Le premier export est lent {#the-first-export-is-slow}

Le premier lancement télécharge l'outil, les suivants démarrent depuis un cache. Pour le démarrage le plus rapide, installez-le
une fois avec `npm install -g markdown-pdf-export` et utilisez `markdown-pdf-export` au lieu de
`npx -y markdown-pdf-export`.

## Toujours bloqué ? {#still-stuck}

[Ouvrez un ticket sur GitHub](https://github.com/matinfo-tech/markdown-pdf-export/issues) et collez ce
qu'affiche `doctor`.
