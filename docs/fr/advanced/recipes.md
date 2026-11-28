# Recettes {#recipes}

Pour qui veut partir d'un en-tête et d'un pied de page tout prêts.

Chaque recette ci-dessous est un modèle fourni avec le paquet. Vous pouvez l'utiliser de deux façons :

- Version courte : ajoutez `"template": "<name>"` à votre [fichier de paramètres](/fr/advanced/settings-file). Les clés que vous écrivez
  à côté l'emportent, vous pouvez donc changer une ligne du modèle.
- Copie complète : lancez `npx -y markdown-pdf-export init --template <name>` pour écrire tout le modèle dans
  votre fichier de paramètres et le modifier. Ajoutez `--project` pour écrire plutôt `.markdown-pdf.json` dans le dossier
  courant, et `--force` pour remplacer un fichier existant.

Comment fonctionnent les clés : [En-tête et pied de page](/fr/advanced/header-footer).

## Minimal {#minimal}

Les numéros de page en bas, et rien d'autre. Bien pour des notes et des brouillons.

<LayoutDiagram template="minimal" />

<<< @/../templates/minimal.json

Pour l'utiliser : `"template": "minimal"` dans le fichier de paramètres, ou `npx -y markdown-pdf-export init --template minimal`.

## Simple {#simple}

Le titre et la date en haut, « Page x of y » en bas. Bien pour la plupart des documents.

<LayoutDiagram template="simple" />

<<< @/../templates/simple.json

Pour l'utiliser : `"template": "simple"` dans le fichier de paramètres, ou `npx -y markdown-pdf-export init --template simple`.

## Entreprise {#corporate}

Le logo de l'entreprise, le titre et la date en toutes lettres en haut, avec un filet bleu. Pour les rapports et les lettres envoyés à l'extérieur.

<LayoutDiagram template="corporate" />

<<< @/../templates/corporate.json

Mettez votre logo dans `assets/company-logo.svg` à côté du fichier de paramètres, ou changez `left_image`.

Pour l'utiliser : `"template": "corporate"` dans le fichier de paramètres, ou `npx -y markdown-pdf-export init --template corporate`.

## Académique {#academic}

L'auteur et le titre en petites italiques en haut, le numéro de page centré en bas, un texte de style Times et
des marges de 25 mm. Pour les articles et les thèses. Indiquez `author` dans l'en-tête YAML.

<LayoutDiagram template="academic" />

<<< @/../templates/academic.json

Pour l'utiliser : `"template": "academic"` dans le fichier de paramètres, ou `npx -y markdown-pdf-export init --template academic`. Combinez-le avec `"look": "academic"` pour le
style de corps assorti.

## Deux logos {#two-logos}

Votre logo à gauche, celui d'un partenaire à droite, le titre entre les deux, et un pied de page
« Confidential ». Pour les projets communs et les accords.

<LayoutDiagram template="two-logo" />

<<< @/../templates/two-logo.json

Mettez `our-logo.svg` et `partner-logo.svg` dans un dossier `assets` à côté du fichier de paramètres, et changez
« Company Name » dans `left_text`.

Pour l'utiliser : `"template": "two-logo"` dans le fichier de paramètres, ou `npx -y markdown-pdf-export init --template two-logo`.

## Emplacements personnalisés {#custom-variables}

Imprimez dans l'en-tête et le pied de page des valeurs propres à chaque document, comme le nom d'un client ou un numéro de version.
Écrivez la mise en page une fois dans le fichier de paramètres :

```json
{
  "margin": { "top": "25mm", "bottom": "20mm" },
  "header": {
    "height": "15mm",
    "padding": "0 15mm",
    "border_bottom": "1px solid #ddd",
    "left_text": "{client}",
    "center_text": "{title}",
    "right_text": "{project_code}"
  },
  "footer": {
    "height": "10mm",
    "padding": "0 15mm",
    "font_size": "8px",
    "color": "#666",
    "left_text": "Version {version}, {status}",
    "right_text": "Page {page} of {pages}"
  }
}
```

Remplissez ensuite les valeurs dans l'en-tête YAML de chaque document :

```markdown
---
title: Website redesign proposal
client: Acme Corp
project_code: ACM-2041
version: "1.2"
status: Draft
---

# Website redesign proposal
```

L'en-tête affiche « Acme Corp », le titre et « ACM-2041 » ; le pied de page affiche « Version 1.2, Draft » et les
numéros de page. Dans un document où l'un de ces champs manque, l'emplacement s'affiche tel qu'il est écrit : donnez donc à chaque
document les mêmes champs.

Les règles pour les noms des champs (lettres, chiffres et traits de soulignement ; sans distinction de casse ; noms réservés) se trouvent
dans [Par document](/fr/advanced/per-document#custom-variables).
