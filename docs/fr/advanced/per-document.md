# Par document {#per-document}

Pour qui veut qu'un document ait une apparence différente des autres, ou imprimer des valeurs du document dans son en-tête et son pied de page.

Mettez un bloc d'en-tête YAML tout en haut du fichier Markdown :

```markdown
---
title: Quarterly report
author: Jane Smith
client: Acme Corp
pdf:
  orientation: landscape
  margin:
    top: 25mm
  header:
    left_text: "{client}"
    right_text: "{date:d MMMM yyyy}"
  footer:
    center_text: "Page {page} of {pages}"
---

# Results
```

Le bloc s'écrit en YAML entre deux lignes `---`. Il n'est pas imprimé dans le PDF.

## Le bloc pdf: {#the-pdf-block}

Les paramètres sous `pdf:` s'appliquent à ce document seulement. Ils l'emportent sur le fichier de paramètres et sur les
options de ligne de commande (voir [quel paramètre l'emporte](/fr/advanced/settings-file#which-setting-wins)).

Ces clés fonctionnent dans le bloc `pdf:` :

| Groupe | Clés |
|---|---|
| Page | `page_format`, `orientation`, `margin`, `scale`, `page_ranges`, `print_background` |
| Texte | `font_family`, `heading_font_family`, `include_default_styles`, `breaks`, `emoji` |
| Code | `highlight`, `highlight_style` |
| Maths et table des matières | `math`, `math_options`, `heading_anchors`, `toc`, `toc_options` |
| En-tête et pied de page | `header`, `footer`, `display_header_footer` |

Celles-ci ne fonctionnent que dans un fichier de paramètres, pas dans l'en-tête YAML : les préréglages `look`, `font`,
`heading_font` et `template`, et les chemins `stylesheet_path`, `output_directory` et
`assets_directory`. Pour une police, utilisez `font_family` avec une liste de polices CSS, comme
`font_family: "Georgia, serif"`. Chaque clé est décrite dans [Tous les paramètres](/fr/reference/settings).

## En-têtes et pieds de page dans l'en-tête YAML {#headers-and-footers-in-front-matter}

Un en-tête de page défini dans l'en-tête YAML est combiné avec celui de vos paramètres :

- Les clés de l'ensemble de clés, comme `height`, `color` ou `border_bottom`, remplacent la même clé des paramètres.
- Une zone (`left`, `center`, `right`) que vous définissez remplace toute cette zone. Les autres zones restent.
- `header: null` ou `footer: null` le retire pour ce document.

```yaml
pdf:
  header: null
  footer:
    center_text: "Draft, page {page}"
```

Utilisez la même forme que votre fichier de paramètres. Si le fichier de paramètres remplit une zone avec la forme structurée
(`left:`), une clé simple comme `left_text:` dans l'en-tête YAML ne la remplace pas ; écrivez-y aussi
`left:`. Chaque zone contient une seule clé simple : pour remplacer un texte par une image, utilisez la forme structurée. Voir
[En-tête et pied de page](/fr/advanced/header-footer).

Les chemins d'images dans l'en-tête YAML sont relatifs au fichier Markdown.

## Titre, auteur et date {#title-author-and-date}

| Champ | Sert à |
|---|---|
| `title` | `{title}` et le titre du PDF. Sans lui, le premier `# heading` est utilisé, puis le nom du fichier. |
| `author` | `{author}`. Une liste d'auteurs est jointe avec des virgules. Il remplace l'`author` de votre fichier de paramètres ; `author: none` n'imprime aucun auteur dans ce document. |
| `date` | Rien dans les en-têtes ou pieds de page : `{date}` imprime toujours la date de l'export. Utilisez un emplacement personnalisé pour une date fixe. |

## Emplacements personnalisés {#custom-variables}

Tout autre champ de premier niveau devient un emplacement du même nom :

```markdown
---
title: Service agreement
client: Acme Corp
project_code: ACM-2041
version: 3
release_date: 12 March 2026
pdf:
  footer:
    left_text: "{client}, {project_code}"
    right_text: "Version {version}, {release_date}"
---
```

Règles :

- Les noms ne tiennent pas compte de la casse : `Client:` est utilisé comme `{client}`.
- Utilisez uniquement des lettres, des chiffres et des tirets bas. `{project-code}` n'est pas reconnu ; écrivez
  `project_code`.
- Utilisez du texte simple ou des nombres comme valeurs. Les listes et les objets imbriqués s'impriment mal. Mettez entre guillemets les dates
  écrites comme `"2026-03-12"`, sinon YAML les transforme en une longue date avec l'heure.
- `title`, `author`, `date` et `pdf` sont réservés. Ne réutilisez pas les noms intégrés `page`,
  `pages`, `time`, `datetime` ou `filename`.
- Un emplacement sans champ correspondant est imprimé tel quel, accolades comprises. Vérifiez l'orthographe quand
  vous voyez `{clinet}` dans le PDF.

Les emplacements fonctionnent uniquement dans le texte de l'en-tête et du pied de page, pas dans le corps du document. La liste complète est dans
[Emplacements](/fr/reference/placeholders). Un exemple complet est dans
[Recettes](/fr/advanced/recipes#custom-variables).

## Conseils YAML {#yaml-tips}

Mettez entre guillemets une valeur qui commence par `{` ou `@`, ou qui contient `: ` ou ` #` :

```yaml
center_text: "{title}"        # right
center_text: {title}          # wrong: YAML reads this as an object
note: "Status: draft"         # right
```

Si le YAML lui-même est invalide, tout l'en-tête YAML est ignoré et l'export se fait avec vos
paramètres. Les problèmes dans le bloc `pdf:` sont écrits dans le journal de débogage : lancez l'export avec
`MARKDOWN_PDF_DEBUG=1` et lisez `markdown-pdf-debug.log` dans votre dossier temporaire.
