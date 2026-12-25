# Correction guidée — ShopFlow

Cette correction explique **les décisions** ; elle ne remplace pas ton implémentation. Les fichiers exécutables sont dans `Code/`.

## Architecture retenue

```text
Code/
  mock-api/server.mjs       → GET produits, POST commande ; validation et prix côté serveur
  src/api/shop.ts           → Fetch et normalisation des erreurs
  src/types.ts              → contrat produit / commande
  src/state/cart.tsx        → Context, reducer pur, persistance limitée
  src/components/ProductCard.tsx → carte sémantique
  src/components/CheckoutForm.tsx → RHF, Zod, envoi et messages
  src/App.tsx               → Query, filtres locaux, panier et navigation simple
  src/styles.css            → mobile-first, focus et mise en page
```

## Pourquoi l'état est séparé

1. **Produits** : `useQuery({ queryKey: ['products'], queryFn: getProducts })`. Le catalogue peut changer sur le serveur.
2. **Filtre** : `useState`. La recherche est temporaire et ne concerne que la vue.
3. **Panier** : `useReducer` dans Context. Les cartes et le récapitulatif l'utilisent.
4. **Total** : calcul depuis les prix courants (`reduce`), pas une donnée persistée.
5. **Commande** : formulaire RHF validé par Zod, puis POST ; l'API recalcule le montant.

## Scénarios de correction

- Si un utilisateur falsifie `priceCents` dans une requête, le serveur l'ignore entièrement.
- Si la commande dépasse le stock, l'API renvoie HTTP 409 ; le panier ne se vide pas.
- Si le serveur refuse l'email, le message est affiché ; on ne simule pas le succès.
- Si `localStorage` est corrompu, le panier repart vide, sans planter.
- Un article déjà en rupture ne peut plus être ajouté depuis l'interface ; le backend contrôle quand même le stock.

## Aller plus loin après la recette

- Ajouter un test automatisé du reducer (chapitre 25).
- Ajouter une pagination et tester les cas de catalogue très long.
- Ajouter une vraie base de données et des transactions **uniquement** dans un projet backend ultérieur.
