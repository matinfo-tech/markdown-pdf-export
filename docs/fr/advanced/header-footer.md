# En-tête et pied de page {#header-and-footer}

Pour qui veut des numéros de page, un titre, une date ou un logo sur chaque page, écrits à la main au lieu de passer par Studio.

Le plus petit pied de page qui fonctionne, dans votre [fichier de paramètres](/fr/advanced/settings-file) :

```json
{
  "footer": { "center_text": "Page {page} of {pages}" }
}
```

La même chose pour un seul document, dans son en-tête YAML :

```yaml
---
pdf:
  footer:
    center_text: "Page {page} of {pages}"
---
```

L'en-tête et le pied de page apparaissent dès que `header` ou `footer` est défini. Vous n'avez pas besoin de
`display_header_footer`.

## En-tête et pied de page ensemble {#header-and-footer-together}

```json
{
  "margin": { "top": "25mm", "bottom": "20mm" },
  "header": {
    "height": "15mm",
    "border_bottom": "1px solid #ddd",
    "left_text": "{title}",
    "right_text": "{date:d MMMM yyyy}"
  },
  "footer": {
    "height": "10mm",
    "font_size": "8px",
    "color": "#666",
    "center_text": "Page {page} of {pages}"
  }
}
```

Si vous définissez un en-tête sans pied de page, vous obtenez un petit pied de page centré `{page} / {pages}`. Pour avoir un
en-tête sans pied de page, définissez `"footer": null`.

## Trois zones {#three-zones}

Chaque en-tête et chaque pied de page a trois zones : gauche, centre et droite. La zone du centre reste au milieu
de la page, quel que soit le contenu des zones de gauche et de droite.

Remplissez une zone avec une clé simple :

| Clé | Met dans la zone |
|---|---|
| `left_text`, `center_text`, `right_text` | Du texte. Les emplacements comme `{title}` sont remplacés. |
| `left_image`, `center_image`, `right_image` | Une image (SVG, PNG ou JPG). |
| `left_image_height`, `center_image_height`, `right_image_height` | La hauteur de cette image, par exemple `"12mm"`. La largeur suit. |

Avec les clés simples, une zone contient un seul élément. Si vous définissez à la fois `left_text` et `left_image`, seul le texte est
affiché. Pour un logo et du texte dans la même zone, ou pour des styles différents par élément, utilisez la
[forme structurée](#structured-form).

## Ensemble de clés {#area-keys}

Ces clés mettent en forme tout l'en-tête ou tout le pied de page :

| Clé | Exemple | Par défaut |
|---|---|---|
| `height` | `"15mm"` | s'adapte au contenu |
| `padding` | `"0 15mm"` (haut et bas, gauche et droite) | `"0 10mm"` |
| `font_family` | `"Georgia, serif"` | la police du document |
| `font_size` | `"9px"`, `"8pt"` | `"10px"` |
| `font_weight` | `"bold"`, `600` | |
| `font_style` | `"italic"` | |
| `color` | `"#666"` | |
| `background` | `"#f5f5f5"` | |
| `border_bottom` | `"1px solid #ddd"` (en-tête seulement) | |
| `border_top` | `"1px solid #ddd"` (pied de page seulement) | |
| `style` | tout CSS supplémentaire, `"letter-spacing: 1px"` | |

Les tailles utilisent les unités CSS : `mm`, `cm`, `in`, `pt` ou `px`. Une bordure s'arrête à la marge intérieure latérale, comme le
texte.

## Laisser de la place dans la marge {#leave-room-in-the-margin}

L'en-tête est dessiné dans la marge du haut de la page et le pied de page dans la marge du bas. Rendez chaque
marge plus grande que la hauteur de ce qu'elle contient, sinon l'en-tête chevauche le texte, comme dans l'exemple
ci-dessus (en-tête de 15 mm, marge du haut de 25 mm). La marge par défaut est de 15 mm de chaque côté, assez pour un
pied de page de 10 mm.

## Images et logos {#images-and-logos}

Les images sont intégrées au PDF, donc le PDF fonctionne partout. Le SVG donne le résultat le plus net. Les fichiers de plus de
500 Ko affichent un avertissement ; réduisez-les.

D'où part le chemin :

| Écrit comme | Cherché |
|---|---|
| `"logo.svg"` dans un fichier de paramètres | à côté de ce fichier de paramètres |
| `"logo.svg"` dans l'en-tête YAML ou dans une option `--header` | à côté du fichier Markdown |
| `"~/brand/logo.svg"` | à partir de votre dossier personnel |
| `"/Users/me/brand/logo.svg"`, `"C:\\brand\\logo.svg"` | exactement là |
| `"@/logo.svg"` | dans `assets_directory` |

### Le dossier assets {#the-assets-folder}

`assets_directory` désigne un dossier pour les images partagées. Définissez-le une fois dans un fichier de paramètres ; il est relatif
à ce fichier. Écrivez ensuite `@/` devant le nom de l'image n'importe où, y compris dans l'en-tête YAML :

```json
{
  "assets_directory": "assets",
  "header": {
    "left_image": "@/company-logo.svg",
    "left_image_height": "14mm",
    "right_text": "{title}"
  }
}
```

Avec ceci dans le fichier utilisateur, le logo est `~/.config/markdown-pdf-export/assets/company-logo.svg`.
Les modèles `corporate` et `two-logo` fonctionnent ainsi.

Une image manquante, ou `@/` sans `assets_directory`, affiche un avertissement dans le terminal et le PDF est
créé sans l'image.

## Emplacements {#placeholders}

Le texte peut contenir `{page}`, `{pages}`, `{title}`, `{author}`, `{filename}`, `{date}`, `{time}`,
`{datetime}`, une date dans votre propre format comme `{date:d MMMM yyyy}`, et tout champ personnalisé de
l'en-tête YAML comme `{client}`. Chaque emplacement et chaque format de date sont listés dans
[Emplacements](/fr/reference/placeholders).

## Forme structurée {#structured-form}

Les clés simples sont une façon courte d'écrire les zones. La forme complète permet de mettre plusieurs éléments dans une zone et
de mettre en forme chacun :

```json
{
  "header": {
    "height": "18mm",
    "padding": "0 15mm",
    "left": [
      { "type": "image", "src": "@/logo.svg", "height": "12mm" },
      { "type": "text", "content": "Acme Corp", "font_weight": "bold" }
    ],
    "center": { "type": "title", "font_size": "11px" },
    "right": { "type": "date", "format": "MMMM d, yyyy", "color": "#888" }
  }
}
```

Une zone est un élément, une liste d'éléments, ou `null` pour une zone vide. Types d'éléments : `text`, `image`, `title`,
`date`, `page_number`, `total_pages` et `spacer`. Chaque type et ses clés sont listés dans la
[Référence de l'en-tête et du pied de page](/fr/reference/header-footer).

## Un seul export {#one-export-only}

En ligne de commande, `--header` et `--footer` prennent du JSON et remplacent l'en-tête ou le pied de page de vos
paramètres pour cet export :

```sh
npx -y markdown-pdf-export report.md --footer '{"right_text":"Draft, page {page}"}'
```

Un assistant IA peut passer les mêmes objets. L'en-tête YAML l'emporte toujours ; voir
[Par document](/fr/advanced/per-document#headers-and-footers-in-front-matter).

## Quand le résultat n'est pas bon {#when-it-looks-wrong}

| Problème | Solution |
|---|---|
| L'en-tête couvre les premières lignes du texte | Rendez `margin.top` plus grand que la `height` de l'en-tête. |
| Pas d'en-tête ni de pied de page du tout | Vérifiez que le fichier de paramètres est chargé : `npx -y markdown-pdf-export doctor`. |
| Le logo manque | Vérifiez les règles de chemin ci-dessus. Lancez l'export dans un terminal et lisez l'avertissement. |
| `{title}` est imprimé tel quel | En YAML, mettez la valeur entre guillemets : `"{title}"`. Vérifiez l'orthographe des champs personnalisés. |
| Le texte est trop petit ou trop grand | Définissez `font_size` sur l'en-tête ou le pied de page. |
| Un `left_text` dans l'en-tête YAML n'a aucun effet | Le fichier de paramètres utilise `left:` ; utilisez aussi `left:` dans l'en-tête YAML. |
