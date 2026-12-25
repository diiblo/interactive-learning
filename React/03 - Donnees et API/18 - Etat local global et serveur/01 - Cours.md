# Chapitre 18 — État local, état partagé et état serveur

## Objectifs

Éviter de mettre toutes les données dans un même Context. Identifier la source de vérité de chaque information et créer un panier partagé pour ShopFlow, sans dupliquer le catalogue distant.

## 1. Tableau de décision

| Donnée | Type d'état | Outil recommandé |
|---|---|---|
| Texte de recherche | Local à la page | `useState` |
| Champ `email` en cours de saisie | Formulaire | React Hook Form |
| Catalogue récupéré via HTTP | Serveur | TanStack Query |
| Quantités du panier | Partagé côté client | Context + `useReducer` |
| Montant total du panier | Dérivé | `reduce()` sur les articles et prix courants |
| Statut d'une commande créée | Serveur | Réponse de mutation puis requête/invalidation |

La clé est simple : **qui possède la vérité ?** Le catalogue est possédé par l'API, pas par React. Le panier est un brouillon d'interface côté utilisateur, pas une preuve de prix à payer. Le serveur recalculera le prix total.

## 2. État dérivé : ne pas le stocker séparément

```tsx
const [quantites, setQuantites] = useState<Record<number, number>>({});
// products vient de useQuery
const total = products.reduce((somme, produit) =>
  somme + produit.prix * (quantites[produit.id] ?? 0), 0);
```

Si tu stockes aussi `total` dans `useState`, tu risques d'oublier de le mettre à jour lors d'une suppression. Calcule-le à partir des informations d'origine. `useMemo` n'est utile que si ce calcul devient réellement coûteux.

## 3. Utiliser useReducer pour des transitions explicites

```ts
type Panier = Record<number, number>;
type Action =
  | { type: 'ajouter'; produitId: number }
  | { type: 'retirer'; produitId: number }
  | { type: 'vider' };

export function panierReducer(etat: Panier, action: Action): Panier {
  switch (action.type) {
    case 'ajouter': return { ...etat, [action.produitId]: (etat[action.produitId] ?? 0) + 1 };
    case 'retirer': {
      const copie = { ...etat };
      const nouveau = (copie[action.produitId] ?? 0) - 1;
      if (nouveau <= 0) delete copie[action.produitId];
      else copie[action.produitId] = nouveau;
      return copie;
    }
    case 'vider': return {};
  }
}
```

Le reducer est une **fonction pure** : il ne modifie pas l'état d'entrée, n'appelle pas le réseau et ne lit pas `localStorage`.

## 4. Context pour éviter de passer le panier partout

Un `PanierProvider` appelle `useReducer` puis publie les actions avec `createContext`. Dans les composants enfants, un hook `usePanier()` lit ce contexte et lance une erreur claire s'il manque le Provider. Conserve la **recherche** locale au catalogue : elle n'intéresse ni l'en-tête ni le paiement.

`Context` transmet une valeur dans l'arbre, **ce n'est pas un cache HTTP**. N'enregistre pas toutes les données de TanStack Query une deuxième fois dans Context.

## 5. Persister une petite donnée d'interface

```ts
function lirePanier(): Panier {
  try {
    const brut = localStorage.getItem('shopflow-panier');
    if (!brut) return {};
    const parsed: unknown = JSON.parse(brut);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return Object.fromEntries(Object.entries(parsed).filter(([id, q]) =>
      /^\d+$/.test(id) && typeof q === 'number' && Number.isInteger(q) && q > 0 && q <= 99)) as Panier;
  } catch { return {}; }
}
```

Dans un projet Vite rendu côté client, cette lecture est possible ; dans un environnement SSR, `localStorage` n'existe pas sur le serveur et doit être lu au bon moment. Ici, **ne persiste que les identifiants et quantités** : pas de coordonnées, secrets ni informations sensibles.

## 6. Pourquoi les données distantes restent dans Query

Deux navigateurs peuvent voir un prix différent à quelques secondes d'intervalle. TanStack Query permet d'invalider ou recharger les produits lorsque nécessaire. Le panier contient des **références aux produits**, pas des copies permanentes du prix. À la commande, le serveur vérifie les identifiants, le stock et le montant.

## 7. Éviter les erreurs fréquentes

- Copier `query.data` dans `useState` via `useEffect` alors qu'aucune modification locale n'est nécessaire.
- Créer un Context global pour le focus d'un seul composant.
- Modifier le tableau de produits reçu en place (`sort()` sans copie).
- Écrire dans `localStorage` directement depuis le reducer (effet de bord).
- Croire qu'un panier présent dans le navigateur constitue une commande validée.

## 8. Application finale du lot

Dans ShopFlow : la recherche et la catégorie restent **locales** ; les produits et résultats de commande viennent de **Query/API** ; le panier vit dans **Context + reducer**, avec sauvegarde locale des quantités. Après une commande simulée réussie, le panier se vide. Sur échec, il est conservé et l'utilisateur peut réessayer.

## À retenir

**État local = interaction ; état partagé = besoin de plusieurs composants ; état serveur = données distantes.** Ne duplique pas une information calculable.
