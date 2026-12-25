# Corrigé 18.02 — Calculer un total sans état supplémentaire

## Solution commentée

> Cet exemple est une **solution pédagogique**. Certains fragments sont destinés à être intégrés dans un composant existant ; les imports et états communs sont réutilisés du cours. Pour une application autonome complète, voir le dossier `Projets/02 - ShopFlow/Code`.

```tsx
type Produit = { id: number; prix: number };
const produits: Produit[] = [{ id: 1, prix: 12 }, { id: 2, prix: 2 }];
const panier: Record<number, number> = { 1: 2, 2: 3 };
const total = produits.reduce((s, p) => s + p.prix * (panier[p.id] ?? 0), 0);
console.log(total); // 30
// Si panier[1] passe à 1, le total dérivé devient 18.
```

## Explication

Le premier total est 30 €, le second 18 €, sans `setTotal`. Ce résultat fonctionne parce que chaque responsabilité reste distincte et que la condition attendue est vérifiable.

**Piège à éviter :** Stocker le total dans un autre useState peut créer des incohérences.

## Retester soi-même

1. Reproduis le cas nominal indiqué dans l'énoncé.
2. Modifie une donnée pour provoquer un échec ou un état vide.
3. Refais l'exercice sans regarder ce corrigé ; compare le comportement final.

[[03 - Donnees et API/18 - Etat local global et serveur/TP/TP 02 - Calculer un total sans état supplémentaire|Retour au TP]] · [[03 - Donnees et API/18 - Etat local global et serveur/00 - Parcours|Parcours du chapitre]]
