# Corrigé pédagogique — TaskLite

> Consulte cette note après avoir développé ta version. La **solution exécutable** est dans `Solution/index.html`.

## Architecture retenue

```text
Solution/
  index.html     # structure sémantique
  style.css      # interface responsive et focus visible
  src/
    modele.mjs   # mutations immuables et validation
    stockage.mjs # accès à localStorage + contrôle de structure
    vue.mjs      # construction DOM sûre
    main.mjs     # écouteurs, coordination, messages
```

La fonction `ajouterTache` renvoie une nouvelle collection. `selectionnerTaches` renvoie des tâches filtrées sans modifier la source. Le fichier `vue.mjs` ne lit pas `localStorage` et ne décide pas des règles métier.

## Points importants

1. **Identifiants :** `id = Math.max(0, ...taches.map(t => t.id)) + 1` convient pour ce projet local. Une véritable application partagée utiliserait une génération d'identifiants côté serveur.
2. **Validation :** `titre.trim()` puis 3 à 80 caractères, vérification de la priorité et contrôle des objets chargés.
3. **Sécurité DOM :** `textContent` et `createTextNode`, jamais `innerHTML` avec du texte utilisateur.
4. **Stockage :** un `try/catch` à la lecture et à l'écriture ; une mutation visible reste possible même si la sauvegarde échoue, mais le message l'indique.
5. **Actions filtrées :** l'élément ciblé est trouvé par son `id` ; un indice de liste visible ne conviendrait pas.

## Code source

Les fichiers complets du corrigé sont dans `Solution/src/`. Lance les tests métier depuis la racine du coffre : `node Ressources/Tests/test-lot04.cjs`.

**Après le corrigé :** retourner au [[Projets/01 - TaskLite/03 - Recette et evaluation|tableau de recette]] et refaire les cas difficiles sans regarder la solution.
