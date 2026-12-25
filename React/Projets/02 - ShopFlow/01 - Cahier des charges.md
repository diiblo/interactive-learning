# Cahier des charges — ShopFlow

## Contexte et objectif

Une petite boutique souhaite montrer son catalogue et permettre de **simuler** une commande. L'application doit rester utilisable sur mobile et afficher les erreurs utiles. Aucun compte client, paiement ou envoi d'email n'est demandé.

## Fonctionnalités obligatoires

| ID | Fonctionnalité | Critère de réception |
|---|---|---|
| F01 | Charger les produits depuis GET /api/products | Chargement, liste, état vide et panne traités |
| F02 | Rechercher par nom et filtrer par catégorie | Résultats réactifs, sans mutation du tableau reçu |
| F03 | Ajouter / retirer des quantités | Le panier affiche les bons articles et quantités ; impossible de passer sous zéro |
| F04 | Voir le total estimatif | Total dérivé des prix du catalogue, format euros |
| F05 | Garder le panier au rechargement | Seuls IDs + quantités sont enregistrés localement |
| F06 | Valider la commande | Nom, email, adresse, confirmation : erreurs claires et liées aux champs |
| F07 | Envoyer une simulation | POST /api/orders, retour d'un identifiant ; vider le panier seulement au succès |
| F08 | Gérer les échecs | Réseau coupé, stock insuffisant, validation rejetée : panier conservé |
| F09 | Utiliser l'app au clavier et sur mobile | Pas de débordement à 360 px, focus visible, labels |

## Données

- `Product` : `id`, `name`, `category`, `description`, `priceCents`, `stock`.
- `Cart` : dictionnaire `{idProduit: quantite}` dans Context + reducer.
- `Order` : coordonnées validées, liste `{productId, quantity}`, total **recalculé par le serveur**, identifiant de commande simulée.

## Règles importantes

- Le frontend ne décide **jamais** du prix final de la commande. Le serveur utilise son catalogue.
- L'API refuse les articles inexistants, les quantités invalides et un stock insuffisant.
- Les données de commande sont **éphémères**, conservées en mémoire du serveur d'exemple et perdues au redémarrage. Ne pas renseigner de vraies données personnelles.
- `localStorage` ne contient pas de nom, email, adresse ou token.
- Aucun paiement réel ; le libellé **Commande simulée** reste visible.

## Non-objectifs

Comptes utilisateurs, stock persistant, facturation, paiement, administration, suivi réel de livraison. Ces besoins exigeraient un véritable backend, une base de données et des mesures de sécurité supplémentaires.
