# Projet 01 — Gestionnaire de contacts CLI

**Moment :** après le chapitre 06 · **Niveau :** synthèse des chapitres 01 à 06 · **Durée indicative :** 4 à 7 heures.

## Contexte
Une association souhaite enregistrer et retrouver rapidement ses contacts à partir d'un programme en ligne de commande. La première version fonctionne **en mémoire** ; la sauvegarde dans les fichiers sera traitée plus tard au chapitre 16.

## Cahier des charges
Créer un projet Cargo `carnet_contacts` proposant un menu en boucle :
1. Ajouter un contact.
2. Lister les contacts.
3. Rechercher par nom (sans distinguer majuscules/minuscules simples).
4. Modifier l'email ou le téléphone.
5. Supprimer un contact à partir de son identifiant.
6. Quitter.

### Modèle de données attendu
- `Contact { id: u32, nom: String, email: Option<String>, telephone: Option<String> }`
- `Carnet { contacts: Vec<Contact>, prochain_id: u32 }`
- Méthodes sur `Carnet` pour ajouter, rechercher, modifier et supprimer.

### Contraintes
- Un identifiant unique ne doit jamais être réutilisé durant une session.
- Le nom ne doit pas être vide après `trim()`.
- Une information facultative peut être absente (`None`) plutôt qu'une chaîne vide.
- La recherche par nom doit fonctionner avec un nom partiel ; ne pas paniquer en l'absence de résultat.
- Une saisie non numérique pour l'identifiant doit produire un message clair, sans arrêter le programme.
- Les données disparaissent à la fermeture : comportement volontaire de cette version.

## Étapes recommandées
1. Construire le `struct Contact`, puis un exemple de données statique.
2. Implémenter `Carnet::ajouter` et la liste.
3. Ajouter une recherche par sous-chaîne via `to_lowercase()` et `contains()`.
4. Gérer la modification et la suppression par identifiant.
5. Brancher le menu (`loop` + `match`) et la lecture `stdin`.
6. Ajouter des tests simples sur les méthodes métier.

## Critères d'acceptation
- [ ] Trois ajouts successifs créent trois IDs distincts.
- [ ] La liste affiche correctement les contacts et leurs données facultatives.
- [ ] Une recherche sur un fragment du nom retrouve le bon contact.
- [ ] Une modification par ID change uniquement la fiche ciblée.
- [ ] Une suppression retire exactement le contact ciblé.
- [ ] Un ID inexistant ne provoque pas de panic.
- [ ] Le menu continue jusqu'à « Quitter ».
- [ ] Au moins 4 tests automatiques passent avec `cargo test`.

## Grille d'évaluation (/100)
| Critère | Points |
|---|---:|
| Modèle `struct`, `Option`, encapsulation | 20 |
| Ajout, liste, recherche | 25 |
| Modification et suppression | 20 |
| Validation et erreurs de saisie | 15 |
| Clarté, découpage en fonctions, lisibilité | 10 |
| Tests et cas limites | 10 |

## Livrable
Un dossier Cargo exécutable + un fichier `README.md` contenant les commandes et un court bilan des difficultés.

**Après ton premier essai :** [[Projet 01 - Pistes et correction]].
