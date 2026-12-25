# Démonstration guidée — Tableau de bord filtrable

1. Connecte-toi comme `demo@local.test` ; ouvre `/tableau-de-bord`.
2. Vérifie que les cartes affichent le **périmètre du compte membre** (6 projets, dont 3 actifs et 3 terminés).
3. Recherche `portfolio` : le tableau affiche un résultat, le compteur `totalFiltered` indique 1, mais le total général reste 6.
4. Vide la recherche, trie par effort décroissant ; le premier projet doit être celui qui a le plus d'heures.
5. Passe à la page suivante. Compare le numéro de page demandé dans l'onglet Réseau avec l'API.
6. Filtre à nouveau : la pagination revient à la première page.
7. Connecte-toi comme admin : les cartes couvrent désormais les 9 projets de la démonstration.
8. Coupe l'API, recharge : vérifie le message d'erreur et le bouton « Réessayer ».

**Question :** pourquoi l'indicateur `Total` ne diminue-t-il pas lorsque le tableau de projets est recherché ?

**Critère de réussite :** explique la différence entre `summary.total` (périmètre autorisé) et `totalFiltered` (résultats du filtre) et démontre qu'aucun projet d'autrui n'est renvoyé au compte membre.
