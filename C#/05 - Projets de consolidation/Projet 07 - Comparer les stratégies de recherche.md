---
title: "Projet 07 — Comparer les stratégies de recherche"
type: consolidation
parcours: collections-csharp
ordre: 7
debloque_apres: 14
obligatoire: false
tags: [csharp, projet, algorithmique]
---
# Projet 07 — Comparer les stratégies de recherche

**Accessible après :** [[Chapitre 14 - Résoudre des problèmes avec des algorithmes simples]]. **Facultatif**, 45 à 70 minutes.

## Situation

Deux inventaires contiennent les mêmes identifiants mais pas dans le même ordre :

```csharp
int[] nonTries = { 410, 205, 330, 120, 270 };
int[] tries = { 120, 205, 270, 330, 410 };
```

## Travail demandé

1. Implémenter `RechercheLineaire(int[] valeurs, int cible)` et l'utiliser sur `nonTries`.
2. Implémenter `RechercheDichotomique(int[] valeursTriees, int cible)` et l'utiliser sur `tries`.
3. Ajouter à chacune des méthodes un **compteur local de comparaisons** avec la cible et l'afficher avec `Console.WriteLine` juste avant de retourner le résultat. Une seule comparaison avec la cible par tour suffit à compter un essai (ne compte pas séparément les tests `==` et `<` sur le même milieu).
4. Tester `270`, `999` et une collection vide dans chaque méthode.
5. Expliquer pourquoi il serait incorrect d'appliquer directement la dichotomie à `nonTries`.

**Attendus :** indice `4` dans `nonTries` et indice `2` dans `tries` pour la valeur 270 ; `-1` si la cible manque.

## Vérifier

Le compteur de comparaisons est un instrument pédagogique, **pas une mesure du temps réel**. Définis clairement quand tu l'incrémentes et applique exactement la même règle aux deux méthodes.

> [!tip]- Piste facultative
> Utilise les méthodes modèles du chapitre 14. En cas de doute, vérifie d'abord les indices à la main, puis ajoute seulement le compteur.

- [ ] Deux recherches testées, indices justifiés, conditions de tri respectées. #suivi-csharp-collections

[[00 - Sommaire des collections et de l'algorithmique|Sommaire]]
