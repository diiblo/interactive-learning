# Chapitre 21 — Tableaux de bord, tableaux et graphiques

## Objectifs

Tu vas construire un tableau de bord professionnel simple : quatre indicateurs, un tableau filtrable et triable, une pagination et une visualisation accessible. L'exemple s'appuie sur des données de projets fictifs associées au compte connecté.

## 1. Définir les indicateurs avant de les afficher

Une carte de statistiques n'est utile que si son calcul est défini clairement. Pour notre tableau de bord :

- **Total** : nombre de projets accessibles à l'utilisateur.
- **Actifs** : nombre de projets dont le statut vaut `active`.
- **Terminés** : nombre de projets `done`.
- **Effort total** : somme des heures renseignées pour les projets accessibles.

Ces valeurs sont calculées **côté API** sur le périmètre autorisé. On ne télécharge pas l'intégralité des projets privés pour calculer une jolie carte frontend.

```ts
type Summary = { total:number; active:number; done:number; totalEffort:number };
```

## 2. Séparer données, requête et interface

Le module `src/api/client.ts` réalise la requête HTTP. Le composant `DashboardPage` utilise TanStack Query pour les états : chargement, erreur, succès et rafraîchissement.

```tsx
const query = useQuery({
  queryKey: ['dashboard', user?.id, search, sort, page],
  queryFn: ({ signal }) => api.dashboard({ search, sort, page, signal }),
  retry: 1,
});
```

**Pourquoi ces clés ?** Les résultats pour la page 1, la page 2 ou deux utilisateurs distincts ne doivent pas partager une entrée de cache. Le numéro et les critères de recherche appartiennent à la clé.

En production, lors d'une déconnexion ou d'un changement de compte dans le même onglet, on doit aussi **purger les caches de données sensibles**. Le laboratoire recharge les données et les requêtes protégées restent vérifiées par le serveur ; il n'est pas un modèle exhaustif de confidentialité du cache client.

## 3. Recherche et tri cohérents

Le champ de recherche est un état local contrôlé. Mais c'est l'API qui applique le filtre sur les projets autorisés :

```js
const accessible = PROJECTS.filter(p => p.ownerId === user.id);
const filtered = accessible.filter(p => p.title.toLowerCase().includes(search));
```

Pour un tri par effort décroissant :

```js
filtered.sort((a,b) => b.effort - a.effort || a.id - b.id);
```

Ne trie pas la seule page de résultats si l'objectif est de trier **tous** les projets. Le serveur doit d'abord filtrer et trier, puis paginer.

## 4. Paginer sans incohérence

Le serveur choisit une taille `pageSize=4`. Il calcule :

```js
const totalPages = Math.max(1, Math.ceil(filtered.length/pageSize));
const page = Math.min(Math.max(requestedPage,1),totalPages);
const items = filtered.slice((page-1)*pageSize, page*pageSize);
```

Le client désactive « Précédent » sur la page 1 et « Suivant » sur la dernière page. Quand la recherche ou le tri changent, on revient à la page 1 pour éviter de demander une page désormais inexistante.

**Piège classique :** un compteur « Total des projets » calcule souvent un nombre global, tandis que le tableau affiche une recherche filtrée. Il faut nommer les compteurs et afficher séparément `totalFiltered` : les deux nombres répondent à des questions différentes.

## 5. Des tableaux réellement utilisables

Utilise les éléments HTML adaptés : `<table>`, `<caption>`, `<thead>`, `<th scope="col">` et `<tbody>`. Ajoute un intitulé aux champs et des messages pour les listes vides. Pour une grande quantité de données, envisage pagination côté serveur et chargement progressif. Les tableaux riches pourront être réalisés avec une bibliothèque spécialisée plus tard.

## 6. Graphique accessible

Une barre colorée **seule** ne suffit pas : la couleur n'est pas une information fiable pour tout le monde. Ajoute des labels et une description textuelle :

```tsx
<div role="img" aria-label={`${active} projets actifs et ${done} terminés`}>
  <div className="bar" style={{ width:`${total?active/total*100:0}%` }} />
</div>
```

Dans un vrai graphique plus complexe, prévois une alternative sous forme de tableau et vérifie clavier, contraste et lecture à l'aide d'un lecteur d'écran.

## 7. États d'erreur et sécurité

- **Chargement** : `role="status"`, sans annoncer de succès avant la réponse.
- **Erreur** : un message compréhensible et une action « Réessayer ».
- **Aucun résultat** : « Aucun projet pour ce filtre » plutôt qu'un tableau vide mystérieux.
- **Déconnexion/403** : ne révèle pas les éléments protégés ; l'API reste la frontière de sécurité.

## À retenir

Un bon tableau de bord commence par une définition métier exacte des indicateurs. Recherche, tri, pagination et permission doivent être cohérents et, pour des données sensibles, appliqués au bon endroit sur le serveur.
