# Ligne de commande {#command-line}

Pour qui exporte depuis un terminal, un script ou une CI, et veut connaître chaque commande et chaque option.

```sh
npx -y markdown-pdf-export report.md
```

Cela écrit `report.pdf` à côté de `report.md` et affiche son chemin. `npx -y` télécharge le paquet la
première fois, puis le réutilise. Après `npm install -g markdown-pdf-export`, la commande est
simplement `markdown-pdf-export`. Node.js 20 ou plus récent est nécessaire.

## Commandes {#commands}

| Commande | Ce qu'elle fait |
|---|---|
| `markdown-pdf-export <file.md> [options]` | Exporte un fichier. |
| `markdown-pdf-export` | Dans un terminal : un petit menu (configurer un éditeur, ouvrir Studio, vérifier, aide). |
| `markdown-pdf-export studio [--project] [--file <doc.md>] [--no-project-settings] [--port <n>] [--no-open] [--embedded]` | Ouvre [Studio](/fr/studio). `--project` modifie `./.markdown-pdf.json` ; `--file` affiche l'aperçu de votre propre document (avec le `.markdown-pdf.json` qui se trouve près de lui, sauf avec `--no-project-settings`) ; `--no-open` affiche seulement le lien ; `--embedded` sert aux [éditeurs qui affichent Studio dans leur propre panneau](#studio-inside-an-editor). |
| `markdown-pdf-export init [--look <n>] [--font <n>] [--template <n>] [--project] [--force] [--list]` | Crée le fichier de paramètres. Voir [Fichier de paramètres](/fr/advanced/settings-file#create-it-with-init). |
| `markdown-pdf-export init --from <file> [--project] [--force]` | Installe un fichier de paramètres que vous avez déjà, comme celui de [Concevoir en ligne](/fr/online). Voir [Installer un fichier que vous avez déjà](/fr/advanced/settings-file#install-a-file-you-already-have). |
| `markdown-pdf-export setup [zed\|vscode\|cursor\|claude-code\|claude-desktop\|copilot-cli\|all] [--write\|--print]` | Configure la tâche d'export et les outils IA dans les éditeurs trouvés. Dans un terminal, la commande demande éditeur par éditeur et passe ce qui est déjà configuré. `--write` configure tout sans demander ; `--print` montre seulement ce qu'il faut ajouter. Les fichiers manquants sont créés et la commande propre à l'éditeur est lancée. Dans un fichier existant, seule la nouvelle entrée est ajoutée (les commentaires et la mise en forme sont conservés, une copie est enregistrée sous `<file>.markdown-pdf.bak`) ; un fichier illisible n'est pas touché et vous recevez l'extrait à coller. Dans Zed, elle ajoute aussi un raccourci clavier, ⌘K ⌘E (Ctrl+K Ctrl+E). |
| `markdown-pdf-export doctor [file.md] [--json]` | Affiche la version et vérifie Node, le navigateur, les fichiers de paramètres et ce qui est configuré dans chaque éditeur. |
| `markdown-pdf-export install-browser` | Télécharge Chromium (environ 200 Mo). Voir [Navigateur](/fr/advanced/browser). |
| `markdown-pdf-export mcp` | Fonctionne comme serveur d'outils pour assistant. Voir [Outils pour assistant](/fr/advanced/assistant-tools). |
| `markdown-pdf-export --help`, `--version` | Affiche l'aide ou la version. |

## Options d'export {#export-options}

Chaque option est aussi une clé de paramètres (écrite avec `_` au lieu de `-`). Une option donnée en ligne
de commande l'emporte sur les fichiers de paramètres ; l'en-tête YAML l'emporte sur les deux.

| Option | Valeur |
|---|---|
| `-o`, `--output`, `--output-path <file.pdf>` | Fichier de sortie. |
| `--page-format <name>` | `A4`, `Letter`, `Legal`, `Tabloid`, `Ledger`, `A0` à `A6`. |
| `--orientation <name>` | `portrait` ou `landscape`. |
| `--margin <size or json>` | `20mm` pour tous les côtés, ou `'{"top":"25mm"}'`. |
| `--scale <n>` | Zoom du contenu, `1` par défaut. |
| `--page-ranges <ranges>` | Pages à garder, par exemple `'1-5, 8'`. |
| `--print-background` | Imprime les couleurs de fond (activé par défaut). |
| `--font-family <css>` | Police du texte, sous forme de liste de polices CSS. |
| `--heading-font-family <css>` | Police des titres. |
| `--accent-color <#hex>` | Couleur du thème des styles `report` et `technical`. |
| `--stylesheet-path <file.css>` | Votre CSS, relatif au fichier Markdown. |
| `--include-default-styles` | Utilise la feuille de style intégrée (activé par défaut). |
| `--highlight` | Colore les blocs de code (activé par défaut). |
| `--highlight-style <theme.css>` | Thème de couleurs du code, par exemple `monokai.css`. |
| `--breaks` | Chaque nouvelle ligne est un retour à la ligne. |
| `--emoji` | Transforme les `:shortcodes:` en emoji (activé par défaut). |
| `--math` | Dessine les maths `$...$` avec KaTeX. |
| `--math-options <json>` | `'{"macros":{"\\RR":"\\mathbb{R}"}}'` |
| `--toc` | Remplace `[[toc]]` par une table des matières. |
| `--toc-options <json>` | `'{"level":[2,3],"list_type":"ol"}'` |
| `--no-heading-anchors` | Ne donne pas d'identifiant aux titres (les identifiants sont activés par défaut). |
| `--no-mermaid` | Imprime les blocs ` ```mermaid ` comme du code au lieu de diagrammes (les diagrammes sont activés par défaut). |
| `--header <json>`, `--footer <json>` | Remplace l'en-tête ou le pied de page, par exemple `'{"center_text":"Page {page}"}'`. |
| `--display-header-footer` | Affiche la zone d'en-tête et de pied de page. Inutile quand un en-tête ou un pied de page est défini. |
| `--open-after-export` | Ouvre le PDF à la fin. |
| `--settings <file.json or json>` | Utilise ces paramètres au lieu du fichier utilisateur. |
| `--sanitize <safe or none>` | HTML brut dans le document : `safe` (par défaut) ou `none`, voir [HTML brut et sécurité](/fr/advanced/content#raw-html-and-safety). |
| `--no-project-settings` | Ignore les fichiers `.markdown-pdf.json`. Pour les documents auxquels vous ne faites pas confiance : un fichier de projet peut désactiver la [sécurité du HTML brut](/fr/advanced/content#raw-html-and-safety). |
| `--watch` | Exporte à nouveau quand le fichier ou un fichier de paramètres change. |
| `--json` | Affiche le résultat en JSON au lieu du chemin du PDF, voir [Sortie et codes de sortie](#output-and-exit-codes). Pas avec `--watch`. |

Les options oui/non acceptent `--toc`, `--toc=true`, `--toc=false` et `--no-toc`. Dans un shell POSIX, les valeurs JSON ont besoin
de guillemets simples.

Ce que fait chaque option en détail : [Tous les paramètres](/fr/reference/settings).

### Où va le PDF {#where-the-pdf-goes}

Sans `-o`, le PDF va à côté du fichier Markdown, ou dans `output_directory` quand les paramètres
en définissent un (relatif au fichier Markdown). Un chemin `-o` relatif est lui aussi relatif au dossier du fichier
Markdown, et non au dossier courant. Les dossiers manquants sont créés.

### --settings {#settings}

`--settings` prend un fichier JSON ou du JSON écrit directement. Il remplace le fichier utilisateur (et
`MARKDOWN_PDF_SETTINGS`) ; un `.markdown-pdf.json` de projet s'applique toujours par-dessus. Il lit les mêmes
clés qu'un fichier de paramètres, préréglages `look`, `font`, `heading_font` et `template` compris.
Ajoutez `--no-project-settings` pour ignorer aussi le fichier de projet.

### --watch {#watch}

`npx -y markdown-pdf-export notes.md --watch` exporte une fois, puis à nouveau chaque fois que vous enregistrez le
fichier Markdown ou un fichier de paramètres qu'il utilise. Arrêtez avec Ctrl+C.

## Variables d'environnement {#environment-variables}

| Variable | Valeur |
|---|---|
| `MARKDOWN_PDF_SETTINGS` | Du JSON écrit directement ou le chemin d'un fichier JSON, utilisé au lieu du fichier de paramètres utilisateur. |
| `MARKDOWN_PDF_BROWSER` | `chrome`, `msedge`, `chromium`, ou le chemin d'un navigateur. Voir [Navigateur](/fr/advanced/browser). |
| `MARKDOWN_PDF_DEBUG` | `1` écrit `markdown-pdf-debug.log` dans le dossier temporaire ; un chemin de fichier écrit à cet endroit. |

## Sortie et codes de sortie {#output-and-exit-codes}

En cas de succès, la seule chose affichée sur la sortie standard est le chemin du PDF. Les messages et les erreurs vont sur
la sortie d'erreur standard.

Avec `--json`, la sortie standard est à la place un objet JSON, pour les scripts et les éditeurs :

```json
{
  "input_path": "/work/notes.md",
  "output_path": "/work/notes.pdf",
  "page_format": "A4",
  "sanitize": "safe",
  "removed_html": ["<script>"],
  "diagram_errors": [],
  "settings_files": ["/home/me/.config/markdown-pdf-export/settings.json"]
}
```

`removed_html` liste le HTML brut que le [mode sûr](/fr/advanced/content#raw-html-and-safety) a
retiré, `diagram_errors` les diagrammes Mermaid laissés sous forme de code, et `settings_files` les fichiers de paramètres
qui ont été utilisés. L'objet a quelques clés de plus (marges, orientation, échelle).

| Code | Signification |
|---|---|
| `0` | Succès. |
| `1` | L'export a échoué (fichier introuvable, pas de navigateur, erreur de rendu). `doctor` renvoie aussi `1` quand quelque chose doit être corrigé. |
| `2` | Mauvaise utilisation : option inconnue, valeur incorrecte, fichier manquant. |

## Studio dans un éditeur {#studio-inside-an-editor}

Une extension d'éditeur peut afficher [Studio](/fr/studio) dans son propre panneau au lieu d'un onglet de navigateur. Lancez-le
avec `markdown-pdf-export studio --embedded` : aucun navigateur ne s'ouvre, le lien privé est affiché sur la
sortie standard comme d'habitude, et les étapes *Ajouter à mon éditeur* (*Add to my editor*) sont désactivées.

L'extension garde pour elle le jeton de ce lien et envoie les requêtes `/api/...` de Studio pour le
compte de la page. Trois choses existent pour elle :

- **Quel document dessiner.** Le corps d'un `POST /api/preview` peut contenir
  `"source": { "file": "/absolute/doc.md", "text": "…" }` à côté de `settings`. `file` est le
  document à prévisualiser ; `text`, s'il est donné, est dessiné à la place du contenu du fichier sur le disque (texte
  pas encore enregistré). La réponse a un en-tête `X-Preview-Name`. Un Studio lancé sans `--embedded`
  refuse `source`.
- **Ce que l'aperçu a changé.** Chaque réponse d'aperçu a un en-tête `X-Preview-Report` :
  du JSON encodé en URL avec `removed_html` et `diagram_errors`, comme avec `--json` ci-dessus.
- **Points d'accroche de la page.** Un événement `studio:refresh` sur `window` redessine l'aperçu. Si
  `window.studioHost.showPdf(blob)` existe avant l'exécution du script de Studio, il est appelé avec chaque
  PDF, à la place des cadres du lecteur intégré, et renvoie une promesse.

## Scripts {#scripts}

Exporter chaque fichier Markdown d'un dossier dans `build/` :

```sh
mkdir -p build
for f in docs/*.md; do
  npx -y markdown-pdf-export "$f" -o "$PWD/build/$(basename "${f%.md}").pdf"
done
```

## CI {#ci}

GitHub Actions sous Ubuntu dispose déjà de Google Chrome, donc ceci suffit :

```yaml
- uses: actions/setup-node@v4
  with:
    node-version: 22
- run: npx -y markdown-pdf-export doctor || npx -y markdown-pdf-export install-browser
- run: npx -y markdown-pdf-export README.md -o "$PWD/dist/README.pdf"
```

`doctor` échoue quand aucun navigateur n'est trouvé, ce qui déclenche le téléchargement. Committez un
`.markdown-pdf.json` dans le dépôt pour que la CI utilise les mêmes paramètres que vous.
