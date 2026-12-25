# Corrigé 21.06 — Assembler tableau de bord, filtres et pagination

## Solution de référence

Le code suivant illustre la partie essentielle de la solution. Lorsque c'est un fragment, replace-le dans le fichier mentionné dans l'énoncé : les imports et types des fichiers voisins sont conservés.

```tsx
const [search,setSearch]=useState('');
const [sort,setSort]=useState('title');
const [page,setPage]=useState(1);
useEffect(()=>setPage(1),[search,sort]);
const query=useQuery({
 queryKey:['dashboard',user?.id,search,sort,page],
 queryFn:({signal})=>api.dashboard({search,sort,page,signal}),
});
// Afficher successivement chargement, erreur, puis summary/items.
// Boutons pagination désactivés aux bornes ; table avec caption.
```

## Pourquoi cette solution ?

La clé de cache correspond aux paramètres. L’API impose le périmètre de sécurité avant de renvoyer les statistiques.

## Comment la vérifier ?

Teste page 2, filtre sans résultat, API indisponible, puis deux rôles.

## Piège fréquent

Ne mélange pas une pagination serveur avec un tri uniquement local.

## Aller plus loin

1. Modifie les données de l'exercice ; prédis le résultat avant de lancer.
2. Reviens à une version sans le code ci-dessus et refais le TP.
3. Compare avec les fichiers complets dans `Ressources/Code/ReactLab-Lot07` lorsque le TP implique plusieurs composants.

[[04 - Applications metier/21 - Tableaux de bord et donnees/TP/TP 06 - Assembler tableau de bord, filtres et pagination|Retour au TP]] · [[04 - Applications metier/21 - Tableaux de bord et donnees/00 - Parcours|Parcours du chapitre]]
