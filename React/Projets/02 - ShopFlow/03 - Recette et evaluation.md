# Recette et évaluation — ShopFlow

**Consigne :** exécute les scénarios dans l'ordre et écris « OK / échec / non exécuté » avec une preuve (état affiché, code HTTP, capture si utile).

| Test | Action | Résultat attendu |
|---|---|---|
| T01 | Démarrer API et client | Produits chargés, pas d'erreur console bloquante |
| T02 | Chercher un mot absent | « Aucun résultat », sans erreur technique |
| T03 | Filtrer la catégorie Livres | Seuls les livres apparaissent |
| T04 | Ajouter deux produits puis retirer un exemplaire | Compteurs et total exacts |
| T05 | Actualiser la page | Le panier se retrouve (ids et quantités) |
| T06 | Envoyer formulaire vide | Erreurs visibles, aucune commande envoyée |
| T07 | Envoyer email mal formé | Message près du champ email |
| T08 | Envoyer des données valides | Numéro de commande simulée, panier vidé |
| T09 | Arrêter l'API et envoyer | Erreur affichée, panier et champs conservés |
| T10 | Dépasser stock via requête HTTP manuelle | HTTP 409 et aucune commande acceptée |
| T11 | Passer à 360 px / zoom 200 % | Aucun élément important inaccessible |
| T12 | Naviguer au clavier uniquement | Tous les contrôles atteignables, focus visible |

## Barème (sur 20)

- Catalogue, recherche, filtres et états API : **4 points**.
- Panier, reducer pur, total dérivé et persistance : **5 points**.
- Formulaire RHF + Zod et validation serveur : **5 points**.
- Responsive, clavier, messages accessibles : **3 points**.
- Gestion des pannes, README et recette : **3 points**.

**Validation recommandée :** 15/20 avec les tests T06, T08, T09 et T10 satisfaits. Si un de ces quatre scénarios échoue, corrige avant de passer au lot suivant.
