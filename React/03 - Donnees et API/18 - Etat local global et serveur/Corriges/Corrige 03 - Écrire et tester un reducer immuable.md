# Corrigé 18.03 — Écrire et tester un reducer immuable

## Solution commentée

> Cet exemple est une **solution pédagogique**. Certains fragments sont destinés à être intégrés dans un composant existant ; les imports et états communs sont réutilisés du cours. Pour une application autonome complète, voir le dossier `Projets/02 - ShopFlow/Code`.

```tsx
type Panier = Record<number, number>;
type Action = { type: 'ajouter' | 'retirer'; id: number } | { type: 'vider' };
function reducer(etat: Panier, action: Action): Panier {
  if (action.type === 'vider') return {};
  if (action.type === 'ajouter')
    return { ...etat, [action.id]: (etat[action.id] ?? 0) + 1 };
  const copie = { ...etat };
  if ((copie[action.id] ?? 0) <= 1) delete copie[action.id];
  else copie[action.id] -= 1;
  return copie;
}
const debut = { 1: 1 };
console.log(reducer(debut, { type: 'retirer', id: 1 })); // {}
console.log(debut); // {1:1}
```

## Explication

Le reducer ne modifie pas les entrées et ne contacte pas l’API. Ce résultat fonctionne parce que chaque responsabilité reste distincte et que la condition attendue est vérifiable.

**Piège à éviter :** Faire `etat[id]++` modifierait l’objet précédent.

## Retester soi-même

1. Reproduis le cas nominal indiqué dans l'énoncé.
2. Modifie une donnée pour provoquer un échec ou un état vide.
3. Refais l'exercice sans regarder ce corrigé ; compare le comportement final.

[[03 - Donnees et API/18 - Etat local global et serveur/TP/TP 03 - Écrire et tester un reducer immuable|Retour au TP]] · [[03 - Donnees et API/18 - Etat local global et serveur/00 - Parcours|Parcours du chapitre]]
