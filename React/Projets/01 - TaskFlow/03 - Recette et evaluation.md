# TaskFlow — Recette et évaluation

## Scénarios à exécuter

- [ ] Au premier lancement : 2 tâches de démonstration, 1 terminée.
- [ ] Ajout avec titre `ab` : refus visible ; titre `Réviser React` : accepté.
- [ ] Espaces autour du titre : supprimés au stockage.
- [ ] Filtre « À faire » : n'affiche pas les tâches terminées.
- [ ] Recherche : insensible à la casse, combinable au filtre de statut.
- [ ] Bascule terminé : compteur et liste changent immédiatement.
- [ ] Modifier le titre : la liste montre la nouvelle valeur.
- [ ] Supprimer : confirmation, disparition de la tâche et du détail.
- [ ] Actualiser : modifications conservées dans le même navigateur.
- [ ] URL `/taches/id-inconnu` : message « Tâche introuvable ».
- [ ] URL `/route-inconnue` : page 404 et lien vers l'accueil.
- [ ] Navigation Tab / Entrée / Espace et focus visibles.
- [ ] Largeur mobile : pas de débordement horizontal.
- [ ] `npm run build` : compilation réussie.

## Barème / 20

| Domaine | Points |
|---|---:|
| CRUD et validation métier | 6 |
| Reducer pur, Context et bonne portée d'état | 4 |
| Navigation (routes et détail) | 3 |
| Persistance et gestion d'erreurs | 3 |
| Accessibilité et mise en page responsive | 2 |
| Lecture du code, structure et README | 2 |

**Réussite visée :** 15/20, sans erreur bloquante sur les actions de base. Les tests automatisés seront étudiés aux chapitres 25–26 ; cette recette est manuelle.
