---
description: "Studio : choisissez un style de page, des polices, un en-tête, un pied de page et un logo, et voyez le vrai PDF se mettre à jour à chaque clic."
title: Studio
---

# Studio {#studio}

<p class="lead">Concevez vos pages une fois. Studio montre le vrai PDF pendant que vous cliquez, puis chaque export utilise vos choix.</p>

<CopyCommand />

Depuis un assistant connecté à l'outil d'export, demandez plutôt « Ouvre Studio » : pas besoin de terminal.

![Studio : les choix à gauche, le vrai PDF à droite](/img/studio.png)

## Ce que vous choisissez {#what-you-choose}

**Style de page.** Sobre (*Clean*), Rapport (*Report*), Académique (*Academic*), Compact ou Technique (*Technical*). Chacun définit l'apparence des titres,
du texte, des tableaux et du code.

**Polices et papier.** Une police pour le texte et une pour les titres, le format du papier, portrait ou
paysage, les marges et les couleurs des blocs de code. Avec le style de page *Rapport* ou
*Technique*, *Couleur du thème* (*Theme colour*, repliée sous la police des titres) change la couleur du filet du titre,
des titres de section et des barres à côté du code et des citations.

**En-tête et pied de page.** Choisissez un point de départ, puis cliquez sur l'une des six zones de la petite page pour
la modifier. Tapez du texte, ou appuyez sur *Titre* (*Title*), *Page 1 sur 9* (*Page 1 of 9*), *Date* ou *Auteur* (*Author*) pour l'insérer. Pour ajouter un
logo, déposez une image sur une zone, puis réglez sa taille avec le curseur.

**Enregistrer** (*Save*). C'est tout. Les exports depuis votre éditeur, votre assistant IA et le terminal ont maintenant cette
apparence.

## L'ajouter à votre éditeur {#add-it-to-your-editor}

Appuyez sur **Ajouter à mon éditeur** (*Add to my editor*). Studio trouve VS Code, Zed, Cursor et Claude sur votre ordinateur et ajoute
la commande d'export pour vous, ou affiche ce qu'il faut coller. Plus de détails dans [Votre éditeur](/fr/editors).

## Bon à savoir {#good-to-know}

- Vos choix sont enregistrés dans un seul fichier de paramètres. La version précédente est gardée comme copie de secours à côté.
- Les logos sont copiés à côté du fichier de paramètres. Un logo que vous remplacez ou retirez est supprimé quand vous enregistrez.
- Une mise en page pour un seul projet : lancez Studio depuis le dossier du projet avec `--project`.
- Pour avoir l'aperçu de votre propre document au lieu de l'exemple : ajoutez `--file report.md`.
- Chaque section a un lien **Aide** (*Help*) vers sa page sur ce site. *Aller plus loin* (*Going further*), en bas, renvoie
  aux [paramètres par document](/fr/advanced/per-document) et à la
  [référence de l'en-tête et du pied de page](/fr/reference/header-footer).
- Studio tourne uniquement sur votre ordinateur et se ferme tout seul quelques minutes après que vous avez fermé la page.
  Rien n'est envoyé.

## Ce que Studio ne fait pas {#what-studio-does-not-do}

Trois zones en haut et trois en bas, chacune avec du texte ou un logo. Ce n'est pas un outil de mise en page libre :
rien à faire glisser sur la page, pas de polices web, une seule taille et une seule couleur de texte pour l'en-tête et le pied de page. S'il vous faut
plus, le fichier de paramètres le permet, et Studio garde ce que vous y écrivez à la main.

[Besoin de plus de contrôle ? Avancé](/fr/advanced/){.more}
