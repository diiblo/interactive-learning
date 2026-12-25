# Démonstration — Un panier sans sources de vérité multiples

1. Sur papier, écris : recherche = local, produits = API, panier = partagé, total = dérivé.
2. Implémente un reducer `ajouter`, `retirer`, `vider` sans mutation.
3. Enveloppe l'app avec `PanierProvider` et lis le panier depuis l'en-tête et la page catalogue.
4. Affiche les prix à partir de `useQuery`, pas de copies figées dans le reducer.
5. Calcule les montants avec `reduce()` ; modifie une quantité et constate la mise à jour.
6. Sauvegarde seulement identifiants et quantités dans `localStorage`.
7. Envoie `POST /api/orders` : sur erreur, conserve le panier ; sur succès, vide-le.

**Question :** pourquoi le prix final doit-il être recalculé côté serveur ?
