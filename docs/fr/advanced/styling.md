# Mise en forme {#styling}

Pour qui veut changer l'apparence du corps du document : style de page, polices, couleurs du code, CSS personnel et sauts de page.

Le changement le plus rapide, dans votre [fichier de paramètres](/fr/advanced/settings-file) :

```json
{
  "look": "report",
  "font": "serif",
  "heading_font": "geometric",
  "highlight_style": "atom-one-light.css"
}
```

## Styles de page {#page-styles}

`look` choisit un style tout prêt pour l'ensemble du document :

| Valeur | Description |
|---|---|
| `clean` | Par défaut. Style GitHub, neutre. |
| `report` | Titres avec empattement, filet de titre marqué. Rapports d'entreprise. |
| `academic` | Texte avec empattement, justifié, peu de couleur, marges de 25 mm, code en noir et blanc. |
| `compact` | Dense et petit, marges de 10 mm. Plus de texte par page. |
| `technical` | Blocs de code encadrés, touches de bleu, couleurs du code Atom One clair. |

Un style de page est une feuille de style plus quelques paramètres. Les clés que vous écrivez à côté l'emportent, donc
`"look": "academic", "margin": {"top": "20mm"}` garde le style académique avec une marge du haut plus petite.

### Couleur du thème {#theme-colour}

`report` et `technical` ont une couleur d'accent. `accent_color` la remplace :

```json
{
  "look": "technical",
  "accent_color": "#2e7d32"
}
```

| Style | Ce qui change |
|---|---|
| `technical` | le filet sous le titre, les titres de section, la barre à côté des blocs de code, le code dans le texte et les en-têtes de tableau (une teinte claire) |
| `report` | le filet sous le titre, la barre à côté des citations |

La valeur est `#rgb` ou `#rrggbb`. Les autres styles n'ont pas d'accent et l'ignorent. Dans votre propre CSS,
`var(--accent)`, `var(--accent-strong)` (plus foncée) et `var(--accent-soft)` (teinte claire) donnent les
mêmes couleurs.

## Polices {#fonts}

| Clé | Définit |
|---|---|
| `font` | la police du texte, par un nom de préréglage |
| `heading_font` | la police des titres (h1 à h6), par un nom de préréglage |
| `font_family` | la police du texte, sous forme de liste de polices CSS |
| `heading_font_family` | la police des titres, sous forme de liste de polices CSS |

Les noms de préréglage sont `sans`, `serif`, `book`, `humanist`, `geometric`, `office`, `mono` et `system` (voir
[Fichier de paramètres](/fr/advanced/settings-file)). Pour toute autre police :

```json
{
  "font_family": "\"Source Sans 3\", \"Segoe UI\", Arial, sans-serif",
  "heading_font_family": "Georgia, serif"
}
```

La police doit être installée sur l'ordinateur qui crée le PDF. Mettez une police courante en dernier, comme
police de secours. Une police que vous choisissez l'emporte toujours sur la police du style de page.

`office` a besoin d'Aptos ou de Calibri installée comme police normale. Sous Windows, Calibri l'est toujours ; Aptos est fournie
avec les versions récentes d'Office. Sur un Mac, Office garde ses polices pour lui, donc le PDF se rabat sur Segoe UI ou
Arial, sauf si vous installez les fichiers de la police. Sous Linux, la police libre Carlito a les mêmes chasses que
Calibri.

L'en-tête et le pied de page utilisent la police du texte, sauf si vous leur donnez un `font_family`.

## Votre propre CSS {#your-own-css}

```json
{
  "stylesheet_path": "pdf.css"
}
```

Le chemin est relatif au fichier de paramètres. En ligne de commande, `--stylesheet-path pdf.css` est
relatif au fichier Markdown.

Votre feuille de style est ajoutée après les styles intégrés, donc vos règles l'emportent :

```css
h1 { color: #0b4f8a; border-bottom: 2px solid #0b4f8a; }
table { font-size: 0.9em; }
th { background: #f0f4f8; }
blockquote { border-left-color: #0b4f8a; }
a { color: inherit; text-decoration: underline; }
```

Un style de page est aussi une feuille de style, et une seule feuille de style est utilisée : `stylesheet_path` remplace la
feuille de style du style de page. Utilisez l'un ou l'autre.

Les styles sont ajoutés dans cet ordre (le dernier l'emporte) :

1. La feuille de style intégrée.
2. La feuille de style des maths, quand `math` est activé.
3. Le thème de couleurs du code.
4. Votre feuille de style, ou celle du style de page.
5. Les polices que vous avez choisies.

### Partir d'une page blanche {#start-from-a-blank-page}

```json
{
  "include_default_styles": false,
  "stylesheet_path": "my-print.css"
}
```

Avec `include_default_styles` à `false`, la feuille de style intégrée est laissée de côté et seul votre CSS
(plus les couleurs du code) s'applique. Les titres, les tableaux et les blocs de code utilisent alors les valeurs par défaut
brutes du navigateur, tant que vous ne leur donnez pas de style.

Les couleurs de fond sont imprimées par défaut ; mettez `"print_background": false` pour économiser l'encre.

## Couleurs du code {#code-colours}

`highlight_style` choisit le thème de couleurs des blocs de code. Il prend le nom de fichier de n'importe quel thème
[highlight.js](https://highlightjs.org/examples). En voici quelques-uns :

| Clair | Sombre |
|---|---|
| `github.css` (par défaut) | `github-dark.css` |
| `atom-one-light.css` | `atom-one-dark.css` |
| `vs.css` | `vs2015.css` |
| `xcode.css` | `monokai.css` |
| `ascetic.css` (noir et blanc) | `nord.css`, `tokyo-night-dark.css` |

L'autocomplétion de `$schema` les liste tous. Les thèmes sombres assombrissent aussi le fond des blocs de code.

Le code n'est coloré que si le bloc nomme son langage après les accents graves d'ouverture, par exemple
`python`. Mettez `"highlight": false` pour imprimer tout le code d'une seule couleur.

## Sauts de page {#page-breaks}

Mettez l'une de ces lignes là où une nouvelle page doit commencer. Elles font toutes la même chose :

```markdown
<div class="page-break"></div>
<!-- page-break -->
<hr class="page-break">
```

Les autres noms acceptés pour les classes et les commentaires sont :
`page`, `pagebreak`, `page_break`, `new-page`, `newpage` et
`break-page`. 

Un simple `<div style="page-break-after: always"></div>` fonctionne aussi. 

Pour couper
*avant* un élément, utilisez plutôt `<div class="page-break-before"></div>`.

Ces sauts de page fonctionnent même quand `include_default_styles` est désactivé. Pour plus de contrôle, utilisez du CSS dans votre propre
feuille de style :

```css
h1 { break-before: page; }               /* each h1 starts a new page */
h2 { break-after: avoid; }               /* keep a heading with its text */
table, pre, figure { break-inside: avoid; }
```

Une table des matières créée avec `[[toc]]` est suivie d'un saut de page. Voir [Contenu](/fr/advanced/content).

Format du papier, orientation et marges : voir [Tous les paramètres](/fr/reference/settings).
