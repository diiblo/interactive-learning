# Corrigé 18.05 — Persister uniquement quantités et identifiants

## Solution commentée

> Cet exemple est une **solution pédagogique**. Certains fragments sont destinés à être intégrés dans un composant existant ; les imports et états communs sont réutilisés du cours. Pour une application autonome complète, voir le dossier `Projets/02 - ShopFlow/Code`.

```tsx
function charger(): Record<number, number> {
  try {
    const obj: unknown = JSON.parse(localStorage.getItem('shopflow-panier') || '{}');
    if (!obj || Array.isArray(obj) || typeof obj !== 'object') return {};
    return Object.fromEntries(Object.entries(obj).filter(([id, q]) =>
      /^\d+$/.test(id) && typeof q === 'number' && Number.isInteger(q) && q > 0 && q <= 99));
  } catch { return {}; }
}
const [quantites, dispatch] = useReducer(reducer, undefined, charger);
useEffect(() => {
  localStorage.setItem('shopflow-panier', JSON.stringify(quantites));
}, [quantites]);
```

## Explication

Un JSON invalide ne casse pas l’application, et seuls les ids et quantités persistent. Ce résultat fonctionne parce que chaque responsabilité reste distincte et que la condition attendue est vérifiable.

**Piège à éviter :** Le stockage local est modifiable par l’utilisateur ; le backend ne doit jamais lui faire confiance.

## Retester soi-même

1. Reproduis le cas nominal indiqué dans l'énoncé.
2. Modifie une donnée pour provoquer un échec ou un état vide.
3. Refais l'exercice sans regarder ce corrigé ; compare le comportement final.

[[03 - Donnees et API/18 - Etat local global et serveur/TP/TP 05 - Persister uniquement quantités et identifiants|Retour au TP]] · [[03 - Donnees et API/18 - Etat local global et serveur/00 - Parcours|Parcours du chapitre]]
