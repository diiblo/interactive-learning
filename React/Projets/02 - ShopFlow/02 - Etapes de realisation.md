# Étapes de réalisation — ShopFlow

N'ouvre la correction complète qu'après avoir franchi ces étapes. Travaille par petits commits ou sauvegardes.

## 1 — Contrats de données

Définis `Product`, `CartState`, `OrderInput` et les types de réponse. Affiche une première liste de produits statiques pour valider le rendu.

**Terminé lorsque :** TypeScript signale un identifiant de produit mal typé.

## 2 — API locale et état serveur

Construis `GET /api/products` et `POST /api/orders` dans `mock-api/server.mjs`. Consomme le premier avec `useQuery`. Ajoute le message de panne.

**Terminé lorsque :** l'arrêt du serveur déclenche un message d'erreur et non une liste vide trompeuse.

## 3 — Recherche et disposition

Ajoute `useState` pour la saisie, le filtre catégorie et une grille CSS responsive. Pense aux labels et aux états vides.

**Terminé lorsque :** à 360 px, la recherche et les cartes restent lisibles.

## 4 — Panier partagé

Écris un reducer pur avec `add`, `remove`, `clear` ; expose-le dans un Context. Sauvegarde seulement ids et quantités en local.

**Terminé lorsque :** le total et le compteur d'articles changent sans `setTotal`.

## 5 — Formulaire de commande

Crée un schéma Zod et un formulaire React Hook Form. Ajoute `aria-describedby`, message pour les champs invalides et gestion d'erreur HTTP. N'efface les champs et le panier qu'après succès.

**Terminé lorsque :** le formulaire invalide n'appelle pas l'API.

## 6 — Recette

Teste produit inexistant, quantités excessives, stock insuffisant, panne réseau, rechargement, clavier, erreurs et zoom.

**Terminé lorsque :** tu peux fournir une note de recette avec résultats observés, pas seulement une affirmation « ça marche ».
