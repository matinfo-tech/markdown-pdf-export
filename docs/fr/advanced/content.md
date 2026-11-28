# Contenu {#content}

Pour qui écrit des maths ou des diagrammes, veut une table des matières, ou se demande comment les emoji et les retours à la ligne sont traités.

Chaque fonction ci-dessous s'active dans votre [fichier de paramètres](/fr/advanced/settings-file), dans
l'[en-tête YAML](/fr/advanced/per-document) d'un document sous `pdf:`, ou pour un seul export avec une option de ligne de commande.

## Maths {#maths}

```json
{ "math": true }
```

Ou `math: true` sous `pdf:` dans l'en-tête YAML, ou `--math` pour un seul export. Écrivez ensuite du LaTeX entre
des signes dollar :

```markdown
The area of a circle is $A = \pi r^2$.

$$
\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}
$$
```

`$...$` donne des maths dans la ligne, `$$...$$` un bloc centré. Les formules sont dessinées avec
[KaTeX](https://katex.org/docs/supported) ; ses polices sont intégrées au PDF.

`math_options` définit des raccourcis (`macros`) et ce qui se passe en cas d'erreur LaTeX. Par défaut,
l'erreur est imprimée en rouge et l'export continue ; `throw_on_error` l'arrête à la place.

```json
{
  "math": true,
  "math_options": {
    "macros": { "\\RR": "\\mathbb{R}", "\\eps": "\\varepsilon" },
    "throw_on_error": false,
    "error_color": "#cc0000"
  }
}
```

En JSON, chaque barre oblique inverse s'écrit deux fois.

## Table des matières {#table-of-contents}

```json
{
  "toc": true,
  "toc_options": { "level": [2, 3], "list_type": "ol" }
}
```

Mettez ensuite `[[toc]]` seul sur une ligne, là où la liste doit apparaître :

```markdown
# Annual report

[[toc]]

## Introduction
## Results
### By region
```

La table des matières contient un lien vers chaque titre et elle est suivie d'un saut de page. `toc_options` est
facultatif : par défaut, ce sont les niveaux 1 à 3 en liste à puces (`"ul"`) ; `"ol"` numérote les entrées.

## Liens vers les titres {#links-to-headings}

Chaque titre reçoit un identifiant, ce qui vous permet d'y faire un lien à l'intérieur du PDF :

```markdown
See [the results](#results) and [regional figures](#by-region).
```

L'identifiant est le texte du titre en minuscules, sans la ponctuation, avec des traits d'union à la place des espaces :
`## Q3: Next steps` devient `#q3-next-steps`. Les lettres accentuées sont conservées. Les titres répétés reçoivent
`-1`, `-2` : `#notes`, `#notes-1`, `#notes-2`.

Pour désactiver les identifiants, mettez `"heading_anchors": false` (ou passez `--no-heading-anchors`). La
table des matières (`toc`) en a besoin et les réactive.

## Emoji {#emoji}

Les codes courts d'emoji sont activés par défaut : `:tada:` imprime l'emoji cotillons, dessiné avec la police
d'emoji de l'ordinateur. Les emoji tapés directement fonctionnent aussi. Mettez `"emoji": false` pour imprimer les codes courts en
texte brut.

## Diagrammes {#diagrams}

Un bloc de code marqué `mermaid` est dessiné comme un diagramme [Mermaid](https://mermaid.js.org/intro/) :
organigrammes, diagrammes de séquence, diagrammes de Gantt, diagrammes de classes et d'états, diagrammes circulaires, et le reste.

````markdown
```mermaid
flowchart LR
  A[Draft] --> B{Reviewed?}
  B -->|yes| C[Publish]
  B -->|no| A
```
````

Les diagrammes sont activés par défaut et dessinés hors ligne, en graphiques vectoriels qui restent nets quand on zoome. Un
diagramme plus large que la page est réduit pour tenir, et un diagramme n'est jamais coupé sur deux pages.

Si un diagramme contient une erreur, il est imprimé comme un bloc de code et l'export continue. La
ligne de commande affiche l'erreur ; les assistants la reçoivent dans `diagram_errors`. Pour imprimer chaque bloc `mermaid`
comme du code, mettez `"mermaid": false` (ou passez `--no-mermaid`).

## Listes de tâches, notes de bas de page et alertes {#task-lists-footnotes-and-alerts}

Elles suivent la syntaxe de GitHub et sont toujours activées.

```markdown
- [x] Draft written
- [ ] Reviewed

The figures are provisional.[^1]

[^1]: Final numbers come out in March.

> [!WARNING]
> Back up your data before upgrading.
```

- Les **listes de tâches** s'impriment sous forme de cases cochées ou vides.
- Les **notes de bas de page** sont numérotées dans l'ordre d'utilisation et regroupées à la fin du document, avec un lien
  de retour vers l'endroit où chacune a été citée.
- Les **alertes** sont `[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]` et `[!CAUTION]`. Le marqueur doit
  être seul sur la première ligne de la citation, comme sur GitHub ; sinon, cela reste une citation ordinaire.

## Retours à la ligne {#line-breaks}

Par défaut, Markdown réunit les lignes d'un paragraphe. Pour terminer une ligne, finissez-la par deux espaces ou une
barre oblique inverse. Pour que chaque nouvelle ligne soit un retour à la ligne, comme dans un message de chat, mettez `"breaks": true`.

## Autres détails de Markdown {#other-markdown-details}

- Le HTML dans le Markdown est conservé, donc `<div>`, `<br>` ou `<sup>` fonctionnent, à part les quelques balises
  listées dans [HTML brut et sécurité](#raw-html-and-safety). Utilisez-le là où Markdown n'a pas de syntaxe :
  `H<sub>2</sub>O`, `x<sup>2</sup>`, `<mark>highlighted</mark>`, ou
  `<img src="chart.png" width="300">` pour une image à une taille fixée.
- Les adresses web écrites telles quelles deviennent des liens.
- Les guillemets droits deviennent des guillemets courbes, et `--` et `...` deviennent des tirets et des points de suspension.
- Les images du document sont relatives au fichier Markdown.
- Les blocs de code sont colorés quand ils nomment un langage ; voir [Mise en forme](/fr/advanced/styling#code-colours).

## HTML brut et sécurité {#raw-html-and-safety}

Un fichier Markdown n'est pas toujours écrit par vous : il peut venir d'un projet cloné, d'un téléchargement ou d'un
assistant. Pour qu'un document ne puisse pas exécuter de code ni lire de fichiers pendant son impression, le HTML brut est
filtré par défaut (`"sanitize": "safe"`) :

- `<script>`, `<iframe>`, `<object>`, `<applet>`, `<frameset>`, `<noembed>` et `<noframes>` sont
  retirés avec leur contenu.
- `<embed>`, `<frame>`, `<meta>`, `<base>`, `<link>`, `<form>`, `<title>`, `<textarea>`, `<xmp>` et
  `<plaintext>` sont affichés comme du texte.
- Les gestionnaires d'événements comme `onclick` ou `onerror` ne font rien, et les liens `javascript:`, `vbscript:` et
  `data:` (autres que `data:image/...`) deviennent `#`.
- La page est imprimée avec JavaScript désactivé et une Content Security Policy qui bloque
  les scripts, les cadres et les plugins.

Tout le reste est conservé : `<div>`, `<span>`, `<img>`, `<sup>`, `<br>`, les sauts de page, les `style=""` en ligne
et les blocs `<style>`. Les blocs de code ne sont jamais modifiés. Quand quelque chose est retiré, la ligne de commande
le signale, et l'outil pour assistant le liste dans `removed_html`.

Pour les documents de confiance qui ont besoin de l'ancien comportement, désactivez le filtre dans un fichier de paramètres
(vos paramètres utilisateur ou le `.markdown-pdf.json` du projet) :

```json
{ "sanitize": "none" }
```

ou pour un seul export en ligne de commande : `--sanitize none`. L'en-tête YAML et l'outil pour assistant
ne peuvent pas le désactiver, donc un document ou une demande ne peut pas se déverrouiller lui-même.
