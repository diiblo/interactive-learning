# Projet 02 — Gestionnaire de fichiers CLI

> [!abstract] But
> Développer un outil de consultation et de recherche de fichiers, robuste, testable et organisé en modules.

**Prérequis :** [[10 - Option, Result et gestion des erreurs]], [[11 - Modules, crates et organisation du code]], [[12 - Iterateurs et closures]].

## Contexte
Une personne veut retrouver rapidement ses documents sans parcourir manuellement tous les sous-dossiers. Concevoir une commande `recherche` recevant un répertoire racine et une expression textuelle.

## Fonctionnalités obligatoires
1. Lister les fichiers et dossiers d’un répertoire choisi.
2. Rechercher récursivement les fichiers dont le nom contient une expression donnée, sans distinction majuscules/minuscules.
3. Afficher le chemin et la taille en octets des résultats accessibles.
4. Accepter un répertoire vide et une recherche sans résultat.
5. Ne pas paniquer si un chemin n’existe pas ou si un fichier est inaccessible : expliquer l’erreur et continuer selon le cas.
6. Séparer les commandes CLI, la logique de recherche et les accès disque en modules.

## Contraintes techniques
- Rust stable, bibliothèque standard autorisée sans dépendance obligatoire.
- Utiliser `Result` pour les erreurs récupérables, et non `unwrap` sur les accès fichiers.
- Utiliser au moins deux itérateurs/closures pertinents et expliquer où ils interviennent.
- Ajouter des tests unitaires sur la comparaison des noms et sur la gestion d’un répertoire temporaire.
- Ne jamais supprimer, renommer ou modifier un fichier de l’utilisateur.

## Interface souhaitée
```text
cargo run -- liste ./documents
cargo run -- recherche ./documents cours
```

## Jeu de test à créer
```text
documents/
  rust-notes.txt
  image.png
  cours/
    cours-rust.md
    sql.md
```

- Recherche `rust` : 2 fichiers attendus.
- Recherche `absent` : 0 fichier attendu.
- Chemin inconnu : message d’erreur sans panique.
- Répertoire vide : affichage cohérent.

## Jalons
- [ ] J1 — Créer le projet Cargo et parser les arguments
- [ ] J2 — Lister les entrées d’un dossier
- [ ] J3 — Recherche récursive et filtrage
- [ ] J4 — Gestion des erreurs et tests
- [ ] J5 — README, formatage, revue de code

## Grille d'évaluation /100
| Critère | Points |
|---|---:|
| Commandes CLI utilisables | 15 |
| Parcours récursif et filtrage exact | 25 |
| Gestion des erreurs sans panique | 20 |
| Organisation en modules et API claire | 15 |
| Tests (cas normaux et limites) | 15 |
| README et qualité du code | 10 |

## Remise attendue
Code Rust complet, `Cargo.toml`, README expliquant les commandes, preuves de tests et autoévaluation. **Pas de solution avant ta première implémentation.**

**Aide différée :** [[Projet 02 - Pistes et correction]].
