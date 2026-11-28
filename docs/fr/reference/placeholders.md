# Emplacements {#placeholders}

Pour qui écrit le texte d'un en-tête ou d'un pied de page et a besoin du nom exact d'un emplacement ou d'un symbole de format de date.

```json
{
  "header": { "left_text": "{title}", "right_text": "{date:d MMMM yyyy}" },
  "footer": { "center_text": "Page {page} of {pages}" }
}
```

## Syntaxe {#syntax}

| Forme | Exemple | Signification |
|---|---|---|
| `{name}` | `{title}` | Remplacée par la valeur. |
| `{name:format}` | `{date:dd.MM.yyyy}` | Date ou heure dans votre propre format. Seulement pour `date`, `time` et `datetime`. |

Les noms ne tiennent pas compte de la casse. Les noms n'utilisent que des lettres, des chiffres et des traits de soulignement.

Les emplacements fonctionnent dans le texte de l'en-tête et du pied de page : les clés simples `left_text`, `center_text` et
`right_text`, le `content` d'un élément `text` et le `format` des éléments `page_number` et `total_pages`.
Les emplacements ne sont pas remplacés dans le corps du document.

## Emplacements intégrés {#built-in-placeholders}

| Emplacement | Imprime | Exemple |
|---|---|---|
| `{page}` | Numéro de la page courante. | `3` |
| `{pages}` | Nombre total de pages. | `12` |
| `{title}` | Le `title` de l'en-tête YAML ; à défaut, le premier `# heading` ; à défaut, le nom du fichier sans extension. | `Annual report` |
| `{author}` | L'`author` de l'en-tête YAML ; à défaut, l'`author` du fichier de paramètres ; sinon vide. Une liste est jointe avec des virgules. `author: none` dans l'en-tête YAML n'imprime rien. | `Jane Smith` |
| `{filename}` | Nom du fichier Markdown, avec l'extension. | `report.md` |
| `{date}` | Date de l'export, au format `yyyy-MM-dd`. | `2026-06-14` |
| `{time}` | Heure de l'export, au format `HH:mm:ss`. | `14:30:05` |
| `{datetime}` | Date et heure de l'export, au format `yyyy-MM-dd HH:mm:ss`. | `2026-06-14 14:30:05` |

`{date}` est toujours le jour de l'export. Le champ `date:` de l'en-tête YAML ne le change pas ; pour
imprimer une date fixe, utilisez un emplacement personnalisé comme `release_date`.

La date et l'heure utilisent l'horloge et le fuseau horaire de l'ordinateur qui crée le PDF. Les noms des mois et des jours
sont en anglais.

## Emplacements personnalisés {#custom-variables}

Tout autre champ de premier niveau de l'en-tête YAML du document devient un emplacement :

```markdown
---
title: Service agreement
client: Acme Corp
contract_no: "2026-117"
---
```

`{client}` imprime `Acme Corp` et `{contract_no}` imprime `2026-117`.

| Règle | Détail |
|---|---|
| Noms | Lettres, chiffres et traits de soulignement. `{contract-no}` n'est pas reconnu. |
| Casse | `Client:` et `CLIENT:` donnent tous deux `{client}`. |
| Valeurs | Du texte ou des nombres. Mettez entre guillemets les dates et les codes qui ressemblent à des nombres. |
| Réservés | `title`, `author`, `date` et `pdf` sont lus par l'outil, et ne servent pas d'emplacements personnalisés. Évitez `page`, `pages`, `time`, `datetime` et `filename` : la valeur intégrée l'emporte. |
| Manquant | Un emplacement sans champ correspondant est imprimé tel qu'il est écrit, accolades comprises. |

Il n'y a pas d'échappement pour les accolades littérales : tout `{word}` dans le texte d'un en-tête est lu comme un emplacement.

Plus de détails dans [Par document](/fr/advanced/per-document#custom-variables).

## Formats de date {#date-formats}

Écrivez le format après deux-points : `{date:d MMMM yyyy}`. Les mêmes chaînes de format sont utilisées par la
clé `format` d'un élément `date`. Les formats suivent les règles du
[format de date-fns](https://date-fns.org/docs/format).

Exemples pour le dimanche 14 juin 2026, 14:30:05 :

| Format | Résultat |
|---|---|
| `yyyy-MM-dd` | `2026-06-14` |
| `dd/MM/yyyy` | `14/06/2026` |
| `MM/dd/yyyy` | `06/14/2026` |
| `dd.MM.yyyy` | `14.06.2026` |
| `d MMMM yyyy` | `14 June 2026` |
| `MMMM d, yyyy` | `June 14, 2026` |
| `EEEE, MMMM d, yyyy` | `Sunday, June 14, 2026` |
| `QQQ yyyy` | `Q2 2026` |
| `'Week' I, yyyy` | `Week 24, 2026` |
| `HH:mm` | `14:30` |
| `h:mm a` | `2:30 PM` |
| `MMM d 'at' h:mm a` | `Jun 14 at 2:30 PM` |

### Symboles {#tokens}

| Symbole | Signification | Résultat |
|---|---|---|
| `yyyy` | Année | `2026` |
| `yy` | Année, 2 chiffres | `26` |
| `Q` | Trimestre | `2` |
| `QQQ` | Trimestre, court | `Q2` |
| `QQQQ` | Trimestre, long | `2nd quarter` |
| `M` | Mois | `6` |
| `MM` | Mois, 2 chiffres | `06` |
| `MMM` | Mois, nom court | `Jun` |
| `MMMM` | Mois, nom complet | `June` |
| `I` | Numéro de semaine ISO | `24` |
| `w` | Numéro de semaine (les semaines commencent le dimanche) | `25` |
| `d` | Jour du mois | `14` |
| `dd` | Jour du mois, 2 chiffres | `14` |
| `do` | Jour du mois, ordinal | `14th` |
| `E`, `EEE` | Jour de la semaine, nom court | `Sun` |
| `EEEE` | Jour de la semaine, nom complet | `Sunday` |
| `EEEEE` | Jour de la semaine, une lettre | `S` |
| `H` | Heure, de 0 à 23 | `14` |
| `HH` | Heure, 2 chiffres | `14` |
| `h` | Heure, de 1 à 12 | `2` |
| `hh` | Heure, de 1 à 12, 2 chiffres | `02` |
| `m`, `mm` | Minutes | `30` |
| `s`, `ss` | Secondes | `5`, `05` |
| `a` | AM ou PM | `PM` |
| `aaa` | am ou pm | `pm` |
| `xxx` | Décalage horaire | `+02:00` |
| `O` | Fuseau horaire, forme GMT | `GMT+2` |

### Texte littéral {#literal-text}

Mettez les mots entre guillemets simples pour que leurs lettres ne soient pas lues comme des symboles. Écrivez deux guillemets simples pour
une apostrophe :

| Format | Résultat |
|---|---|
| `'Printed on' d MMMM yyyy` | `Printed on 14 June 2026` |
| `'Q'Q yyyy` | `Q2 2026` |
| `h 'o''clock'` | `2 o'clock` |

Le texte en dehors des accolades n'a pas besoin de guillemets simples : `"Printed on {date:d MMMM yyyy}"` donne le même résultat que
la première ligne.

### Erreurs courantes {#common-mistakes}

| Faux | Juste | Pourquoi |
|---|---|---|
| `YYYY` | `yyyy` | `YYYY` est une année basée sur les semaines. Il fait échouer le format. |
| `DD` | `dd` | `DD` est le jour de l'année. Il fait échouer le format. |
| `mm/dd/yyyy` | `MM/dd/yyyy` | `mm` correspond aux minutes, `MM` au mois. |

Un format invalide affiche un avertissement et revient à `yyyy-MM-dd`.

### Formats nommés {#named-formats}

Au lieu d'un motif, utilisez l'un de ces noms, par exemple `{date:us-long}` :

| Nom | Motif | Exemple |
|---|---|---|
| `iso` | `yyyy-MM-dd` | `2026-06-14` |
| `iso-time` | `HH:mm:ss` | `14:30:00` |
| `iso-datetime` | `yyyy-MM-dd HH:mm:ss` | `2026-06-14 14:30:00` |
| `us` | `MM/dd/yyyy` | `06/14/2026` |
| `us-long` | `MMMM d, yyyy` | `June 14, 2026` |
| `us-short` | `M/d/yy` | `6/14/26` |
| `eu` | `dd/MM/yyyy` | `14/06/2026` |
| `eu-long` | `d MMMM yyyy` | `14 June 2026` |
| `eu-short` | `d/M/yy` | `14/6/26` |
| `eu-dot` | `dd.MM.yyyy` | `14.06.2026` |
| `full` | `EEEE, MMMM d, yyyy` | `Sunday, June 14, 2026` |
| `medium` | `MMM d, yyyy` | `Jun 14, 2026` |
| `short` | `M/d/yy` | `6/14/26` |
| `year` | `yyyy` | `2026` |
| `month` | `MMMM` | `June` |
| `day` | `d` | `14` |
