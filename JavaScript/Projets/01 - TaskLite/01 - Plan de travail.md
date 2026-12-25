# Plan de travail — TaskLite

## Jalons

### Jalon A — Modèle et règles métier
- [ ] Représenter les tâches sous la forme `{ id, titre, faite, priorite }`.
- [ ] Créer des fonctions sans DOM : `validerTitre`, `ajouterTache`, `modifierTitre`, `basculerTache`, `supprimerTache` et `selectionnerTaches`.
- [ ] Empêcher les identifiants dupliqués ; ne pas modifier les tableaux reçus.

### Jalon B — Interface
- [ ] Relier le formulaire, le filtre, le champ recherche et les boutons.
- [ ] Afficher les tâches sans `innerHTML` ; donner un nom accessible aux actions.
- [ ] Prévoir un état vide et un message `role="status"`.

### Jalon C — Persistance
- [ ] Charger la collection au lancement ; filtrer les objets invalides.
- [ ] Sauvegarder après chaque mutation, et avertir en cas d’échec.
- [ ] Tester une clé absente, une valeur JSON corrompue et une valeur JSON valide mais incorrecte.

### Jalon D — Recette
- [ ] Vérifier les 12 scénarios dans la [[Projets/01 - TaskLite/03 - Recette et evaluation|recette]].
- [ ] Tester l'application après rechargement et sur écran étroit.
- [ ] Expliquer pourquoi une validation côté navigateur ne protège pas une API distante.

**Attention :** `localStorage` ne synchronise pas automatiquement plusieurs utilisateurs ni plusieurs appareils.
