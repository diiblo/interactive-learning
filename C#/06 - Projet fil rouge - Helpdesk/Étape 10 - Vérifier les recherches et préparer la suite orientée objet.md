---
title: "Étape 10 — Vérifier les recherches et préparer la suite orientée objet"
type: jalon
parcours: collections-csharp
ordre: 10
debloque_apres: 14
obligatoire: true
tags: [csharp, fil-rouge, algorithmique]
---
# Étape 10 — Vérifier les recherches et préparer la suite orientée objet

**À réaliser après :** [[Chapitre 14 - Résoudre des problèmes avec des algorithmes simples]].

## Le besoin

Pour un contrôle rapide des identifiants numériques de tickets déjà triés, tu dois choisir et tester une stratégie de recherche. Cet exercice reste indépendant de la représentation en texte `INC-201` : l'extraction et la synchronisation des identifiants seront traitées plus tard avec des objets.

```csharp
int[] idsTries = { 201, 202, 205, 210, 215, 230 };
```

## À réaliser

1. Écrire la recherche dichotomique présentée au chapitre 14 sous forme de méthode.
2. Vérifier les identifiants 210, 201 et 230 ainsi que l'absence de 999.
3. Tester un tableau vide et un tableau à un seul élément.
4. Expliquer ce qui devient faux si la liste n'est plus triée.
5. Écrire trois idées de futures responsabilités d'une classe `Ticket` **en français uniquement** : par exemple données et comportements à regrouper. Il ne s'agit pas encore de coder une classe.

**Attendus :** indices `3`, `0`, `5`, `-1`. Aucun test ne doit lever d'exception.

> [!tip]- Indice facultatif
> Initialise `droite` à `Length - 1` et utilise la condition `gauche <= droite`. Pour le tableau vide, la boucle est naturellement ignorée.

## Recette de fin de partie

- Je sais choisir un tableau, une liste, un dictionnaire ou un ensemble selon le besoin.
- Je sais expliquer pourquoi les mêmes données ne doivent pas être dupliquées sans règle claire.
- Je peux calculer des indicateurs avec LINQ et argumenter le choix d'un algorithme.
- Je suis prêt à regrouper les données et comportements dans des classes, sujet de la **partie 3 — Programmation orientée objet**.

- [ ] Recherches et tests réussis, limites expliquées. #suivi-csharp-collections

[[Étape 09 - Produire les indicateurs du Helpdesk|← Précédente]] · [[00 - Sommaire des collections et de l'algorithmique|Sommaire]]
