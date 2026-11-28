# Outils pour assistant {#assistant-tools}

Pour qui veut connecter un assistant IA à la main, ou savoir exactement ce qu'il peut demander au moteur d'export.

Le paquet comprend un serveur MCP, donc tout assistant compatible MCP peut exporter vos fichiers
Markdown. `npx -y markdown-pdf-export setup` affiche l'entrée pour chaque éditeur qu'il trouve, et `--write`
l'ajoute là où c'est sans risque. Voir [Éditeurs](/fr/editors) pour la version guidée.

## Enregistrer le serveur à la main {#register-the-server-by-hand}

Le serveur communique par l'entrée et la sortie standard. Tout client MCP peut le lancer avec :

- commande : `npx`
- arguments : `-y`, `markdown-pdf-export`, `mcp`

La plupart des clients (Claude Desktop, Cursor et beaucoup d'autres) utilisent ce JSON :

```json
{
  "mcpServers": {
    "markdown-pdf": {
      "command": "npx",
      "args": ["-y", "markdown-pdf-export", "mcp"]
    }
  }
}
```

| Client | Où le mettre |
|---|---|
| Claude Desktop | `claude_desktop_config.json` (macOS : `~/Library/Application Support/Claude/`, Windows : `%APPDATA%\Claude\`) |
| Cursor | `~/.cursor/mcp.json` |
| Zed | `settings.json`, sous `"context_servers"` au lieu de `"mcpServers"` |
| VS Code | lancez la commande ci-dessous |
| Claude Code | lancez la commande ci-dessous |

```sh
code --add-mcp '{"name":"markdown-pdf","command":"npx","args":["-y","markdown-pdf-export","mcp"]}'
claude mcp add --scope user markdown-pdf -- npx -y markdown-pdf-export mcp
```

Après `npm install -g markdown-pdf-export`, utilisez `"command": "markdown-pdf-export"` avec
`"args": ["mcp"]`. Si l'éditeur est lancé depuis le Dock ou le menu Démarrer et ne trouve pas `npx`, utilisez
le chemin complet de `npx` (ou de `node` et de `cli.mjs`) ; `setup` écrit ces chemins pour vous.

Dans les registres MCP, le serveur est listé sous le nom `io.github.matinfo-tech/markdown-pdf-export`.

Le serveur lit les mêmes [fichiers de paramètres](/fr/advanced/settings-file) que la ligne de commande. Un objet `env`
dans l'entrée peut définir `MARKDOWN_PDF_SETTINGS`, `MARKDOWN_PDF_BROWSER` ou
`MARKDOWN_PDF_DEBUG`, par exemple `"env": { "MARKDOWN_PDF_BROWSER": "msedge" }`.

## Les outils {#the-tools}

### export_markdown_pdf {#export-markdown-pdf}

Exporte un fichier Markdown en PDF et renvoie le chemin du PDF.

| Argument | Valeur |
|---|---|
| `input_path` | Obligatoire. Le fichier Markdown. Utilisez un chemin absolu : un chemin relatif part du dossier dans lequel le serveur a été lancé. |
| `output_path` | Le fichier PDF. Les chemins relatifs partent du dossier du fichier Markdown. |
| `page_format`, `orientation`, `margin`, `scale`, `page_ranges`, `print_background` | Mise en page. |
| `font_family`, `heading_font_family`, `stylesheet_path`, `include_default_styles` | Texte et CSS. |
| `highlight`, `highlight_style` | Couleurs du code. |
| `math`, `math_options`, `toc`, `toc_options`, `heading_anchors`, `breaks`, `emoji` | Contenu. |
| `header`, `footer`, `display_header_footer` | En-tête et pied de page, sous forme d'objets JSON. Ils remplacent ceux des paramètres. |
| `open_after_export` | Ouvre le PDF à la fin. |

Ce sont les [options de ligne de commande](/fr/advanced/cli#export-options) avec `_` au lieu de `-`. Tout
argument omis vient des fichiers de paramètres, et l'en-tête YAML du document l'emporte sur
tous. Les préréglages `look`, `font` et `template` ne sont pas des arguments de l'outil ; mettez-les dans le fichier
de paramètres.

### doctor_markdown_pdf {#doctor-markdown-pdf}

Indique si un navigateur a été trouvé et lequel, quels fichiers de paramètres ont été chargés, et les
paramètres effectifs. Argument facultatif : `input_path`, pour inclure les paramètres de projet de ce
document.

### install_browser_markdown_pdf {#install-browser-markdown-pdf}

Télécharge Chromium (environ 200 Mo), le navigateur qui dessine le PDF. L'assistant l'utilise quand ni
Chrome ni Edge n'est trouvé, après vous avoir demandé votre accord. Si un navigateur fonctionne déjà, rien n'est téléchargé,
sauf si `force` vaut `true`. Un long téléchargement continue en arrière-plan : l'outil répond
`installing`, et `doctor_markdown_pdf` indique quand il est terminé.

### open_studio_markdown_pdf {#open-studio-markdown-pdf}

Ouvre [Studio](/fr/studio) dans votre navigateur et renvoie son lien privé. Les choix que vous y enregistrez s'appliquent
au prochain export, sans redémarrer le serveur.

| Argument | Valeur |
|---|---|
| `file` | Un fichier Markdown à prévisualiser au lieu de l'exemple. |
| `project_folder` | Modifie le `.markdown-pdf.json` de ce dossier au lieu de vos paramètres utilisateur. |
| `open_browser` | `false` pour seulement renvoyer le lien. |

Studio tourne dans son propre processus et s'arrête tout seul quelques minutes après que vous avez fermé sa page.

## Exemples de demandes {#example-prompts}

```text
Export this file to PDF.
Export docs/guide.md to PDF in landscape on Letter paper, with a table of contents.
Export report.md with the monokai code theme and "Page {page} of {pages}" in the footer.
Export this file to PDF with maths, and save it as build/notes.pdf.
Run doctor_markdown_pdf and tell me which browser and settings are used.
Open Studio so I can design my pages.
Open Studio with report.md as the preview, for this project only.
```

L'assistant transforme votre demande en arguments d'outil. Tout le reste vient de vos fichiers de paramètres.

## Quand les outils n'apparaissent pas {#when-the-tools-do-not-show-up}

Vérifiez que `npx -y markdown-pdf-export --help` fonctionne dans un terminal, puis redémarrez le serveur depuis la
liste des serveurs du client, ou redémarrez l'éditeur. Pour « No usable Chrome/Chromium browser found », voir
[Navigateur](/fr/advanced/browser). Plus d'aide : [Aide](/fr/help).
