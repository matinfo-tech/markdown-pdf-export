# Navigateur {#browser}

Pour qui veut choisir le navigateur qui dessine le PDF, ou voit « No usable Chrome/Chromium browser found ».

Le PDF est dessiné par un navigateur basé sur Chromium qui tourne en arrière-plan. Votre navigateur par défaut ne
change pas, et rien n'est téléchargé sauf si vous le demandez.

## Quel navigateur est utilisé {#which-browser-is-used}

Sans aucun paramètre, le premier qui démarre est utilisé :

1. Google Chrome
2. Microsoft Edge
3. Chromium téléchargé avec `install-browser`

Firefox et Safari ne peuvent pas dessiner le PDF. Si vous les utilisez, installez Chrome ou Edge à côté, ou
téléchargez Chromium une fois :

```sh
npx -y markdown-pdf-export install-browser
```

Le téléchargement fait environ 200 Mo et n'a lieu qu'une fois. Depuis un assistant, demandez-lui d'installer le navigateur :
il appelle l'outil `install_browser_markdown_pdf`, donc aucun terminal n'est nécessaire.

## Choisir un navigateur {#choose-a-browser}

Définissez `MARKDOWN_PDF_BROWSER` pour n'essayer qu'un seul navigateur :

| Valeur | Navigateur |
|---|---|
| `chrome` | Google Chrome |
| `msedge` | Microsoft Edge |
| `chrome-beta`, `chrome-dev`, `chrome-canary` | un canal de préversion de Chrome |
| `msedge-beta`, `msedge-dev`, `msedge-canary` | un canal de préversion d'Edge |
| `chromium` | le Chromium installé par `install-browser` |
| un chemin de fichier | ce programme de navigateur |

```sh
MARKDOWN_PDF_BROWSER=msedge npx -y markdown-pdf-export report.md
```

Les autres navigateurs basés sur Chromium (Brave, Vivaldi, une version de Chromium) fonctionnent avec le chemin du programme,
mais ne sont pas testés par le projet. Sous macOS :

```sh
MARKDOWN_PDF_BROWSER="/Applications/Brave Browser.app/Contents/MacOS/Brave Browser" \
  npx -y markdown-pdf-export report.md
```

Dans une tâche d'éditeur ou une entrée d'assistant, définissez-le dans le bloc `env` (dans les tâches VS Code, à l'intérieur de
`options`) :

```json
"env": { "MARKDOWN_PDF_BROWSER": "msedge" }
```

## Vérifier quel navigateur est utilisé {#check-which-browser-is-used}

```sh
npx -y markdown-pdf-export doctor
```

La ligne « Browser » indique si un navigateur a été trouvé, et sa version. `doctor --json` affiche aussi
`launch_options` : `{"channel":"chrome"}` pour Chrome, `{"channel":"msedge"}` pour Edge,
`{"channel":"chromium"}` pour le Chromium téléchargé, `{"executablePath":"..."}` pour un chemin.

## « No usable Chrome/Chromium browser found » {#no-usable-chrome-chromium-browser-found}

Le message liste chaque navigateur essayé et la raison de son échec. Corrigez-le de l'une de ces façons :

1. Installez Google Chrome ou Microsoft Edge.
2. Lancez `npx -y markdown-pdf-export install-browser`.
3. Définissez `MARKDOWN_PDF_BROWSER` sur un navigateur basé sur Chromium.

Si `MARKDOWN_PDF_BROWSER` est défini, vérifiez-le d'abord : seul ce navigateur est essayé, donc un mauvais chemin donne
cette erreur même quand Chrome est installé.
