---
type: recette
parcours: blazor
lot: 3
tags: [blazor, recette]
---
# Recette — CarnetDev V3 (chapitres 07 à 09)

> Le présent document donne les vérifications **à effectuer**. Il ne constitue pas un rapport de tests exécutés.

## Préparation

- [ ] Réutiliser le projet `BlazorLab` des chapitres 01–06.
- [ ] L'interactivité serveur fonctionne (compteur / clic réactifs).
- [ ] Aucune route existante n'a été supprimée.

## Actions (`/actions`)

- [ ] Compteur +1 × 3 = 3, puis reset = 0.
- [ ] Les boutons Lecture et Exercices changent la section.
- [ ] La position d'un clic s'affiche.
- [ ] Enter affiche la recherche et gère le champ vide.
- [ ] Le bouton de chargement est temporairement désactivé.

## Saisie (`/saisie`)

- [ ] Prénom et objectif réagissent à chaque frappe.
- [ ] La case « terminé » reflète son état.
- [ ] 20 minutes et Intermédiaire s'affichent après sélection.
- [ ] Le code court ne dépasse pas 8 caractères.
- [ ] Effacer réinitialise les valeurs.

## Objectifs (`/objectifs`)

- [ ] Titre et sous-titre viennent du parent.
- [ ] Le contenu de `CarteContenu` apparaît.
- [ ] Un clic modifie seulement la ligne concernée.
- [ ] Un nouvel objectif est ajouté avec un Id unique.
- [ ] Un objectif vide n'est pas ajouté.
- [ ] La saisie se vide après un ajout accepté.

## Vérification générale

- [ ] Les routes `/`, `/a-propos`, `/parcours` et `/lecture` sont toujours accessibles.
- [ ] `dotnet build` réussit : résultat réel à noter ci-dessous.
- [ ] Un commit Git conserve CarnetDev V3 si Git est configuré.

### Journal de recette (à remplir)

| Date | Test | Résultat réel | Anomalie / correctif |
|---|---|---|---|
| | | | |

[[01 - Tableau de bord|Revenir au suivi central]] · [[00 - Accueil|Accueil]]
