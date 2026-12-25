# ReactLab V3 — Référence du lot 03

Continuation de **ReactLab V2** : événements, `useState`, formulaire contrôlé, partage d'état.

## Démarrer

Depuis ce dossier :

```bash
npm install
npm run dev
```

Pour construire :

```bash
npm run build
npm run preview
```

Ce laboratoire copie les éléments architecturaux du lot 02 et leur ajoute une interaction en mémoire. Les données ne sont **pas persistées** : recharger la page rétablit la liste du fichier `src/data/portfolio.js`.

## Recette manuelle

1. **Galerie :** 2 projets publiés initialement, 3 projets au total et 1 favori.
2. **Favoris :** « Ajouter aux favoris » augmente le total ; « Retirer » le réduit. `aria-pressed` reflète l'état.
3. **Recherche :** taper `port` affiche seulement le Portfolio ; taper `xyz` affiche l'état vide.
4. **Catégorie :** choisir Productivité ne montre pas le projet « Carnet de notes » tant qu'il reste non publié ; c'est normal. Les filtres se cumulent.
5. **Formulaire :** un titre de moins de 3 caractères et une description de moins de 10 caractères sont refusés avec messages ciblés. Une saisie valide ajoute une carte publiée et efface le formulaire.
6. **Suppression :** supprimer une carte modifie la liste et le total sans rechargement.
7. **Accessibilité :** utiliser Tab, Entrée, Espace ; vérifier les labels et focus visibles sur petit écran.
8. **Actualisation :** un rechargement annule les changements effectués, car il n'y a ni API ni stockage navigateur.

## Architecture

- `App.jsx` est la source de vérité : tableau `projets`, critères `recherche`, `categorie`, `favorisSeulement`.
- `ProjectToolbar.jsx` affiche les filtres contrôlés : valeurs descendantes et callbacks remontants.
- `ProjectGallery.jsx` et `ProjectCard.jsx` affichent les données et remontent les actions favori / suppression.
- `ProjectForm.jsx` garde localement le brouillon et transmet **un projet validé** via `onAjouter`.
- `src/data/portfolio.js` contient les données de départ ; les autres composants du lot 02 restent réutilisés.

**Note :** aucun projet binaire, `node_modules` ou fichier généré `dist` n'est livré. Le code est pédagogique et doit être exécuté dans ton environnement.
