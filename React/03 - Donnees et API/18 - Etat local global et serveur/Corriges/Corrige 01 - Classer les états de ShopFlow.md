# Corrigé 18.01 — Classer les états de ShopFlow

## Solution commentée

> Cet exemple est une **solution pédagogique**. Certains fragments sont destinés à être intégrés dans un composant existant ; les imports et états communs sont réutilisés du cours. Pour une application autonome complète, voir le dossier `Projets/02 - ShopFlow/Code`.

```markdown
| Donnée | Source de vérité | Outil |
|---|---|---|
| Recherche | Page Catalogue | useState |
| Produits et stock | API locale | useQuery |
| Panier (ids et quantités) | Brouillon côté client | Context + useReducer |
| Total affiché | Prix du catalogue × quantités | Calcul dérivé |
| Coordonnées en saisie | Formulaire | React Hook Form |
| Confirmation de commande | API | Résultat POST /api/orders |
```

## Explication

Aucune donnée n’est stockée deux fois par facilité. Ce résultat fonctionne parce que chaque responsabilité reste distincte et que la condition attendue est vérifiable.

**Piège à éviter :** Le serveur doit recalculer prix et stock ; le navigateur n’est pas source de confiance.

## Retester soi-même

1. Reproduis le cas nominal indiqué dans l'énoncé.
2. Modifie une donnée pour provoquer un échec ou un état vide.
3. Refais l'exercice sans regarder ce corrigé ; compare le comportement final.

[[03 - Donnees et API/18 - Etat local global et serveur/TP/TP 01 - Classer les états de ShopFlow|Retour au TP]] · [[03 - Donnees et API/18 - Etat local global et serveur/00 - Parcours|Parcours du chapitre]]
