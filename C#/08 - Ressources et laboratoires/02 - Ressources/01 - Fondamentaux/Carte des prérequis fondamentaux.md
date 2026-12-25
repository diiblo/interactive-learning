# Carte des prérequis — C# fondamentaux

Chaque numéro désigne une leçon qui **enseigne réellement** la notion avant d'en demander l'usage dans un atelier.

| Chapitre | Compétences nouvellement enseignées | S'appuie sur |
|---|---|---|
| 01 | SDK, terminal, créer/compiler/exécuter | Aucun |
| 02 | `Write` / `WriteLine`, `ReadLine`, chaînes interpolées, `??` | 01 |
| 03 | `string`, `int`, `bool`, `decimal`, affectation, `const`, `int.Parse` sur texte garanti | 02 |
| 04 | opérations, cast décimal, `%`, arrondis simples, pourcentage | 03 |
| 05 | `if`, `else`, `switch`, comparaisons, logique, `int.TryParse`, `out` | 04 |
| 06 | `while`, `for`, `do while`, `break`, `continue`, accumulation | 05 |
| 07 | méthodes locales, paramètres, `return`, `void`, portée | 06 |
| 08 | `Trim`, recherche, `Contains`, formats numériques et cultures | 07 |
| 09 | `DateOnly`, `TimeSpan`, `DateTime`, `DateTimeOffset`, parsing de date | 08 |

## Déblocages des projets

- Après **chapitre 04** : [[Projet 01 - Calculer un devis de matériel]], [[Étape 01 - Calculer le coût d'une intervention]]
- Après **chapitre 05** : [[Projet 02 - Appliquer un tarif de cinéma]], [[Étape 02 - Qualifier la priorité d'une intervention]]
- Après **chapitre 06** : [[Étape 03 - Piloter un menu Helpdesk]]
- Après **chapitre 07** : [[Étape 04 - Extraire des règles métier en méthodes]]
- Après **chapitre 08** : [[Projet 03 - Normaliser des références de tickets]]
- Après **chapitre 09** : [[Étape 05 - Normaliser et dater un ticket]]

## Règles bloquantes pour les exercices

Un exercice n'introduit pas des conditions avant le chapitre 05, des boucles avant le chapitre 06, des méthodes écrites par l'apprenant avant le chapitre 07, le formatage explicite avant le chapitre 08, ni des dates avant le chapitre 09.

**Volontairement reportés :** tableaux, listes, LINQ, POO, fichiers et accès aux bases de données. Ce report évite les prérequis cachés.
