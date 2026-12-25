# Corrigé 17.04 — Construire un filtre accessible

## Solution commentée

> Cet exemple est une **solution pédagogique**. Certains fragments sont destinés à être intégrés dans un composant existant ; les imports et états communs sont réutilisés du cours. Pour une application autonome complète, voir le dossier `Projets/02 - ShopFlow/Code`.

```tsx
const [terme, setTerme] = useState('');
const [categorie, setCategorie] = useState('Toutes');
const visibles = produits.filter(p =>
  p.nom.toLocaleLowerCase('fr').includes(terme.toLocaleLowerCase('fr')) &&
  (categorie === 'Toutes' || p.categorie === categorie)
);
return <section aria-label="Recherche de produits">
  <label htmlFor="filtre-nom">Nom</label>
  <input id="filtre-nom" type="search" value={terme}
    onChange={e => setTerme(e.target.value)} />
  <label htmlFor="filtre-categorie">Catégorie</label>
  <select id="filtre-categorie" value={categorie}
    onChange={e => setCategorie(e.target.value)}>
    <option>Toutes</option><option>Bureau</option><option>Livres</option>
  </select>
  {visibles.length === 0 ? <p>Aucun résultat.</p> : <ul>{visibles.map(p => <li key={p.id}>{p.nom}</li>)}</ul>}
</section>;
```

## Explication

Les labels restent visibles et le message d’état vide est explicite. Ce résultat fonctionne parce que chaque responsabilité reste distincte et que la condition attendue est vérifiable.

**Piège à éviter :** Ne filtre pas `produits` en place avec `.splice()` ou `.sort()` mutateurs.

## Retester soi-même

1. Reproduis le cas nominal indiqué dans l'énoncé.
2. Modifie une donnée pour provoquer un échec ou un état vide.
3. Refais l'exercice sans regarder ce corrigé ; compare le comportement final.

[[03 - Donnees et API/17 - Interfaces responsives et accessibles/TP/TP 04 - Construire un filtre accessible|Retour au TP]] · [[03 - Donnees et API/17 - Interfaces responsives et accessibles/00 - Parcours|Parcours du chapitre]]
