# Corrigé 17.05 — Annoncer les états sans agresser le lecteur

## Solution commentée

> Cet exemple est une **solution pédagogique**. Certains fragments sont destinés à être intégrés dans un composant existant ; les imports et états communs sont réutilisés du cours. Pour une application autonome complète, voir le dossier `Projets/02 - ShopFlow/Code`.

```tsx
if (query.isPending) return <p role="status">Chargement des produits…</p>;
if (query.isError) return <p role="alert">Catalogue indisponible. Réessaie plus tard.</p>;
return <>
  <p role="status" aria-live="polite">{messageAjout}</p>
  {query.data.length === 0 ? <p>Aucun produit disponible.</p> :
    <ul>{query.data.map(p => <li key={p.id}>{p.nom}</li>)}</ul>}
</>;
```

## Explication

Une erreur est identifiée clairement ; un ajout réussi est annoncé de manière non intrusive. Ce résultat fonctionne parce que chaque responsabilité reste distincte et que la condition attendue est vérifiable.

**Piège à éviter :** Une mise à jour informative n’a pas toujours besoin d’une alerte urgente.

## Retester soi-même

1. Reproduis le cas nominal indiqué dans l'énoncé.
2. Modifie une donnée pour provoquer un échec ou un état vide.
3. Refais l'exercice sans regarder ce corrigé ; compare le comportement final.

[[03 - Donnees et API/17 - Interfaces responsives et accessibles/TP/TP 05 - Annoncer les états sans agresser le lecteur|Retour au TP]] · [[03 - Donnees et API/17 - Interfaces responsives et accessibles/00 - Parcours|Parcours du chapitre]]
