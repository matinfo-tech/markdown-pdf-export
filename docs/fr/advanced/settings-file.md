# Fichier de paramètres {#settings-file}

Pour qui veut modifier ses paramètres à la main, garder des paramètres différents par projet, ou comprendre quel paramètre l'emporte.

Un fichier de paramètres est un petit fichier JSON. Celui-ci est complet :

```json
{
  "$schema": "https://markdown-pdf.matinfo.tech/schema/settings.schema.json",
  "look": "report",
  "font": "serif",
  "template": "simple"
}
```

Studio et `init` écrivent ce fichier pour vous, et `init --from` installe un fichier que vous avez téléchargé. Chaque export le lit : la ligne de commande, les tâches des éditeurs et
les outils pour assistant IA.

## Où il se trouve {#where-it-lives}

| Système | Chemin |
|---|---|
| macOS, Linux | `~/.config/markdown-pdf-export/settings.json` (ou `$XDG_CONFIG_HOME/markdown-pdf-export/settings.json` quand `XDG_CONFIG_HOME` est défini) |
| Windows | `%APPDATA%\markdown-pdf-export\settings.json` |

Le fichier est facultatif. Sans lui, les valeurs par défaut intégrées sont utilisées (A4, marges de 15 mm, ni en-tête ni
pied de page).

Pour utiliser un autre fichier à la place, définissez `MARKDOWN_PDF_SETTINGS` avec le chemin d'un fichier ou avec du JSON écrit directement dans la variable. Le fichier
utilisateur n'est alors pas lu du tout :

```sh
MARKDOWN_PDF_SETTINGS=~/work/pdf-settings.json npx -y markdown-pdf-export report.md
```

## Le créer avec init {#create-it-with-init}

```sh
npx -y markdown-pdf-export init
```

Dans un terminal, `init` demande un style de page, une police, un en-tête et un pied de page, le format du papier et un
logo facultatif. Avec des options, il ne demande rien :

```sh
npx -y markdown-pdf-export init --look report --font serif --template simple
npx -y markdown-pdf-export init --template corporate --project
```

| Option | Effet |
|---|---|
| `--look <name>` | Préréglage de style de page (voir ci-dessous). |
| `--font <name>` | Préréglage de police (voir ci-dessous). |
| `--template <name>` | Préréglage d'en-tête et de pied de page. Par défaut : `minimal`. |
| `--project` | Écrit `.markdown-pdf.json` dans le dossier courant au lieu du fichier utilisateur. |
| `--force` | Écrase un fichier existant. Sans cette option, `init` refuse. |
| `--list` | Affiche les noms des modèles et s'arrête. |

Avec `--look` ou `--font`, `init` écrit la forme courte montrée en haut de cette page. Avec
`--template` seul, il copie le modèle entier pour que vous puissiez modifier chaque ligne.

### Installer un fichier que vous avez déjà {#install-a-file-you-already-have}

Si vous avez conçu vos paramètres dans [Concevoir en ligne](/fr/online), ou si un collègue vous a donné un fichier de paramètres,
`init --from` le vérifie et le place là où l'outil le cherche :

```sh
npx -y markdown-pdf-export init --from ~/Downloads/settings.json
npx -y markdown-pdf-export init --from ~/Downloads/settings.json --project
```

| Comportement | Détail |
|---|---|
| Destination | Le fichier utilisateur, ou `.markdown-pdf.json` dans le dossier courant avec `--project`. |
| Vérification | Le fichier doit être un objet JSON. Un JSON invalide arrête la commande avec une erreur et rien n'est écrit. Un nom de préréglage inconnu (comme `"look": "fancy"`) affiche un avertissement ; le fichier est quand même installé. |
| Contenu | Copié tel qu'il est écrit (rien n'est réécrit). Une marque d'ordre des octets est retirée. |
| Fichier existant | Refusé sauf si vous ajoutez `--force`. Avec `--force`, l'ancien fichier est gardé à côté sous le nom `settings.json.bak`. |
| Logo | Les chemins d'images sont relatifs au fichier de destination. Si un logo mentionné par le fichier n'existe pas, `init` indique où le mettre, par exemple `…/markdown-pdf-export/assets/logo.png`. |

`--from` ne peut pas être combiné avec `--look`, `--font` ou `--template`.

## Paramètres de projet {#project-settings}

Mettez un fichier `.markdown-pdf.json` dans un dossier de projet pour changer les paramètres des documents qu'il contient.
Il utilise les mêmes clés que le fichier utilisateur.

```json
{
  "template": "corporate",
  "page_format": "Letter"
}
```

Pour chaque document, l'outil cherche le `.markdown-pdf.json` le plus proche dans le dossier du document,
puis dans chaque dossier parent. Seul le plus proche est utilisé. Il est combiné avec le fichier utilisateur clé
par clé : les clés que vous définissez remplacent les mêmes clés du fichier utilisateur, et les objets imbriqués comme `margin` ou
`header` sont fusionnés. Pour retirer quelque chose que le fichier utilisateur définit, comme son en-tête, écrivez
`"header": null`.

Pour modifier un fichier de projet dans Studio, lancez `npx -y markdown-pdf-export studio --project` dans ce dossier.

## Quel paramètre l'emporte {#which-setting-wins}

De la priorité la plus basse à la plus haute :

1. Les valeurs par défaut intégrées.
2. Le fichier utilisateur, ou `MARKDOWN_PDF_SETTINGS`, ou `--settings` en ligne de commande (chacun remplace le
   fichier utilisateur).
3. Le fichier de projet `.markdown-pdf.json` le plus proche.
4. Les options pour un seul export : les options de ligne de commande comme `--orientation landscape`, ou les arguments qu'un
   assistant IA passe à l'outil d'export.
5. Le bloc `pdf:` dans l'en-tête YAML du document. Voir [Par document](/fr/advanced/per-document).

## Préréglages courts {#short-presets}

Quatre clés règlent beaucoup de choses à la fois. Écrivez à côté d'elles les clés que vous voulez changer : les clés écrites dans
le même fichier l'emportent toujours sur un préréglage.

### look : le style de page {#look-the-page-style}

| Valeur | Description |
|---|---|
| `clean` | Par défaut. Style GitHub, neutre. |
| `report` | Titres avec empattement, filet de titre marqué. Rapports d'entreprise. |
| `academic` | Texte avec empattement, justifié, peu de couleur, marges de 25 mm. Articles et thèses. |
| `compact` | Dense et petit, marges de 10 mm. Plus de texte par page. |
| `technical` | Blocs de code encadrés, touches de bleu. Documents avec du code. |

Un style de page définit `stylesheet_path`, et certains styles de page définissent aussi `highlight_style` et `margin`. Voir
[Mise en forme](/fr/advanced/styling).

### font et heading_font : les polices {#font-and-heading-font-the-fonts}

`font` définit la police du texte, `heading_font` celle des titres (h1 à h6). Les deux acceptent les mêmes valeurs :

| Valeur | Utilise la première installée parmi |
|---|---|
| `sans` | la police d'interface du système, Segoe UI, Helvetica, Arial |
| `serif` | Georgia, Times New Roman, Times |
| `book` | Iowan Old Style, Palatino, Book Antiqua, Georgia |
| `humanist` | Seravek, Gill Sans, Ubuntu, Calibri, DejaVu Sans |
| `geometric` | Avenir, Montserrat, Corbel, Century Gothic |
| `office` | Aptos, Calibri, Carlito, Segoe UI, Arial (les polices de Microsoft Office) |
| `mono` | SF Mono, Menlo, Consolas |
| `system` | la police d'interface du système |

Pour toute autre police, utilisez `font_family` et `heading_font_family` avec une liste de polices CSS.

### template : l'en-tête et le pied de page {#template-the-header-and-footer}

Valeurs : `minimal`, `simple`, `corporate`, `academic`, `two-logo`. Chacune est montrée avec un dessin
dans [Recettes](/fr/advanced/recipes). Quand `template` et `look` définissent tous les deux les marges, le modèle l'emporte.

## Chemins dans un fichier de paramètres {#paths-inside-a-settings-file}

Les chemins relatifs d'un fichier de paramètres (`stylesheet_path`, `assets_directory`, images de l'en-tête et du pied de page)
sont relatifs au dossier de ce fichier de paramètres. Un logo placé à côté de votre fichier utilisateur peut s'écrire
`"logo.svg"`. Les chemins qui commencent par `~/` partent de votre dossier personnel.

Pour partager des images, définissez `assets_directory` une fois, puis écrivez `@/` devant le nom d'une image, par exemple
`"@/logo.svg"`. Cela fonctionne aussi dans l'en-tête YAML d'un document. Voir
[Le dossier assets](/fr/advanced/header-footer#the-assets-folder).

## Autocomplétion {#autocomplete}

Gardez la ligne `$schema` en haut. VS Code, Zed et les autres éditeurs dotés d'un serveur de langage JSON
complètent alors les clés, listent les valeurs autorisées et soulignent les erreurs.

Toutes les clés sont listées dans [Tous les paramètres](/fr/reference/settings).

## Vérifier ce qui est utilisé {#check-what-is-used}

```sh
npx -y markdown-pdf-export doctor docs/report.md
```

`doctor` liste les fichiers de paramètres qu'il a chargés, toute erreur JSON qu'ils contiennent, et le navigateur qu'il a trouvé. Avec un
fichier Markdown, il inclut le fichier de projet de ce document. `--json` affiche les paramètres
effectifs. Un nom de préréglage inconnu (par exemple `"look": "fancy"`) affiche un avertissement et est ignoré.
