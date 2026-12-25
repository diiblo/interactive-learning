# Corrigé 18.06 — Relier Query, reducer et formulaire dans ShopFlow

## Solution commentée

> Cet exemple est une **solution pédagogique**. Certains fragments sont destinés à être intégrés dans un composant existant ; les imports et états communs sont réutilisés du cours. Pour une application autonome complète, voir le dossier `Projets/02 - ShopFlow/Code`.

```tsx
// Plan des responsabilités :
// 1. Catalogue.tsx -> useQuery({ queryKey: ['products'], queryFn: ... })
// 2. PanierProvider -> useReducer(panierReducer, ...) pour ids/quantités
// 3. CheckoutForm.tsx -> useForm({ resolver: zodResolver(schema) })
// 4. Une mutation POST /api/orders envoie { customer, items }.
// 5. L’API vérifie à nouveau les données et recalcule les prix.
// 6. Seulement en cas de succès : afficher l'identifiant, vider le panier.
// Consulte la solution complète dans Projets/02 - ShopFlow/Code/src.
// Test réseau hors ligne : panier inchangé et message d'échec explicite.
```

## Explication

Recherche et panier restent utilisables, API indisponible est annoncé, succès vide le panier. Ce résultat fonctionne parce que chaque responsabilité reste distincte et que la condition attendue est vérifiable.

**Piège à éviter :** Ne déclenche pas le vidage du panier avant la réponse du serveur.

## Retester soi-même

1. Reproduis le cas nominal indiqué dans l'énoncé.
2. Modifie une donnée pour provoquer un échec ou un état vide.
3. Refais l'exercice sans regarder ce corrigé ; compare le comportement final.

[[03 - Donnees et API/18 - Etat local global et serveur/TP/TP 06 - Relier Query, reducer et formulaire dans ShopFlow|Retour au TP]] · [[03 - Donnees et API/18 - Etat local global et serveur/00 - Parcours|Parcours du chapitre]]
