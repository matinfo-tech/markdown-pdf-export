# Référence de l'en-tête et du pied de page {#header-and-footer-reference}

Pour qui a besoin de chaque clé du format de l'en-tête et du pied de page, y compris la forme structurée et chaque type d'élément.

Le guide avec des exemples est [En-tête et pied de page](/fr/advanced/header-footer).

## Forme {#shape}

`header` et `footer` prennent le même objet. Il a trois sortes de clés :

```json
{
  "header": {
    "height": "18mm",
    "padding": "0 15mm",
    "border_bottom": "1px solid #ddd",

    "left": { "type": "image", "src": "@/logo.svg", "height": "12mm" },
    "center": { "type": "title" },

    "right_text": "{date:d MMMM yyyy}"
  }
}
```

- Les clés de l'ensemble de clés donnent le style de tout l'en-tête ou de tout le pied de page.
- Les clés de zone (`left`, `center`, `right`) contiennent des éléments.
- Les clés simples (`left_text`, `right_image`, ...) sont un moyen rapide de remplir une zone avec un seul élément.

Le même objet fonctionne dans un fichier de paramètres, dans l'en-tête YAML sous `pdf:`, dans les options de ligne de commande `--header` et
`--footer`, et dans les arguments `header` et `footer` de l'outil pour assistant.

## Ensemble de clés {#area-keys}

| Clé | Valeur | Par défaut |
|---|---|---|
| `height` | Longueur CSS, par exemple `"15mm"` | s'adapte au contenu |
| `padding` | Marge intérieure CSS, par exemple `"0 15mm"` | `"0 10mm"` |
| `font_family` | Liste de polices CSS | la police du document (`font_family`), sinon la police du système |
| `font_size` | Taille CSS, par exemple `"9px"` | `"10px"` |
| `font_weight` | `"normal"`, `"bold"`, `600`, ... | |
| `font_style` | `"normal"`, `"italic"`, `"oblique"` | |
| `color` | Couleur CSS | |
| `background` | Fond CSS | |
| `border_bottom` | Bordure CSS, en-tête seulement | |
| `border_top` | Bordure CSS, pied de page seulement | |
| `style` | CSS supplémentaire pour l'en-tête ou le pied de page, par exemple `"letter-spacing: 1px"` | |
| `left`, `center`, `right` | un élément, une liste d'éléments, ou `null` | vide |

Les longueurs acceptent `mm`, `cm`, `in`, `pt` et `px`. La taille, la graisse, le style et la couleur de police définis sur l'en-tête ou le pied de page
s'appliquent à chaque élément qu'il contient, sauf si l'élément définit les siens.

## Disposition {#layout}

- `left` est aligné sur le bord gauche, `right` sur le bord droit.
- `center` est centré sur la page, quelle que soit la largeur des autres zones.
- Les éléments d'une liste sont placés côte à côte, à 4px d'écart, centrés verticalement.
- Une bordure s'arrête à la marge intérieure latérale, comme le texte. Un fond remplit toute la largeur.

## Clés simples {#flat-keys}

| Clé | Équivaut à |
|---|---|
| `left_text` | `"left": { "type": "text", "content": ... }` |
| `left_image` | `"left": { "type": "image", "src": ... }` |
| `left_image_height` | la `height` de cette image |
| `center_text`, `center_image`, `center_image_height` | la même chose pour `center` |
| `right_text`, `right_image`, `right_image_height` | la même chose pour `right` |

Règles :

- Une clé simple est ignorée quand la même zone est aussi définie avec `left`, `center` ou `right`.
- Une zone reçoit un seul élément des clés simples. Si `left_text` et `left_image` sont tous deux définis, le texte est
  affiché et l'image ne l'est pas.

## Types d'éléments {#element-types}

Chaque élément a un `type`. Les clés marquées « style » sont `font_size`, `color` et `style` (CSS supplémentaire).

### text {#text}

| Clé | Valeur |
|---|---|
| `content` | Obligatoire. Texte avec des [emplacements](/fr/reference/placeholders). |
| `font_weight` | `"bold"`, `600`, ... |
| `font_style` | `"normal"`, `"italic"`, `"oblique"` |
| style | `font_size`, `color`, `style` |

### image {#image}

| Clé | Valeur |
|---|---|
| `src` | Obligatoire. Fichier SVG, PNG ou JPG. Voir les règles de chemin ci-dessous. |
| `height` | Hauteur CSS, par exemple `"12mm"`. |
| `width` | Largeur CSS. Omettez-la pour garder les proportions. |
| `alt` | Texte alternatif. |
| `style` | CSS supplémentaire. |

```json
{ "type": "image", "src": "@/logo.svg", "height": "12mm" }
```

### title {#title}

Imprime le titre du document (le `title` de l'en-tête YAML, sinon le premier `# heading`, sinon le nom du fichier).

| Clé | Valeur |
|---|---|
| `fallback` | Texte utilisé quand le titre est vide. |
| `font_weight` | `"bold"`, `600`, ... |
| style | `font_size`, `color`, `style` |

### date {#date}

Imprime la date de l'export.

| Clé | Valeur |
|---|---|
| `format` | [Format de date](/fr/reference/placeholders#date-formats). Par défaut `yyyy-MM-dd`. |
| style | `font_size`, `color`, `style` |

```json
{ "type": "date", "format": "MMMM d, yyyy" }
```

### page_number et total_pages {#page-number-and-total-pages}

| Clé | Valeur |
|---|---|
| `format` | Texte autour du nombre, par exemple `"Page {page}"` ou `"{pages} pages"`. Par défaut : le nombre seul. |
| style | `font_size`, `color`, `style` |

Un élément `text` avec `"Page {page} of {pages}"` fait la même chose que les deux ensemble.

### spacer {#spacer}

Ajoute de l'espace entre les éléments d'une même zone.

| Clé | Valeur |
|---|---|
| `width` | Largeur fixe, par exemple `"5mm"`. Omettez-la pour remplir l'espace libre. |

## Chemins des images {#image-paths}

| `src` écrit | Cherché |
|---|---|
| en relatif, dans un fichier de paramètres | à côté de ce fichier de paramètres |
| en relatif, dans l'en-tête YAML ou une option | à côté du fichier Markdown |
| en commençant par `~/` | depuis le dossier personnel |
| en absolu | exactement à cet endroit |
| en commençant par `@/` | dans `assets_directory` |

Les images sont intégrées au PDF. Les fichiers de plus de 500 Ko affichent un avertissement. Une image manquante affiche un avertissement
et est laissée de côté.

## Comment les couches se combinent {#how-the-layers-combine}

1. Un `.markdown-pdf.json` de projet est fusionné dans le fichier utilisateur, clé par clé.
2. Un `header` ou un `footer` donné pour un seul export (option ou argument de l'outil) remplace celui des
   fichiers de paramètres.
3. L'en-tête YAML est combiné avec le résultat : les clés de l'ensemble de clés remplacent les mêmes clés, une clé de zone remplace
   toute la zone, et `null` supprime l'en-tête, le pied de page ou une zone.

L'en-tête et le pied de page sont affichés dès que l'un des deux est défini. Quand un en-tête est défini et pas le pied de page,
un pied de page par défaut imprime `{page} / {pages}` en 9px ; mettez `"footer": null` pour le supprimer.

## Exemple complet {#full-example}

Fichier de paramètres :

```json
{
  "assets_directory": "assets",
  "margin": { "top": "25mm", "bottom": "20mm" },
  "header": {
    "height": "18mm",
    "padding": "0 15mm",
    "border_bottom": "1px solid #ddd",
    "left": { "type": "image", "src": "@/logo.svg", "height": "12mm" },
    "center": { "type": "title", "font_weight": "bold" },
    "right": { "type": "date", "format": "d MMMM yyyy", "color": "#888" }
  },
  "footer": {
    "height": "10mm",
    "padding": "0 15mm",
    "font_size": "8px",
    "color": "#666",
    "left": { "type": "text", "content": "{author}" },
    "right": { "type": "page_number", "format": "Page {page} of {pages}" }
  }
}
```

Le même en-tête de page dans l'en-tête YAML :

```yaml
---
pdf:
  header:
    height: 18mm
    padding: 0 15mm
    border_bottom: "1px solid #ddd"
    left: { type: image, src: "@/logo.svg", height: 12mm }
    center: { type: title, font_weight: bold }
    right: { type: date, format: d MMMM yyyy }
---
```

Mettez entre guillemets les valeurs qui contiennent `#` ou commencent par `@` ou `{` : sinon, YAML les interprète autrement.
