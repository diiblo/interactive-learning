# Démonstration — Des calculs dans un module

**Durée indicative : 25 min.** Créer `calcul.mjs`, `main.js`, `index.html`.

1. Dans `calcul.mjs`, exporter `prixTTC(prixHT, taux)`.
2. Dans `main.js`, importer la fonction avec `import { prixTTC } from './calcul.mjs'`.
3. Afficher `prixTTC(100, 0.2)` dans la console.
4. Ouvrir la page via le serveur local ; ne pas lancer l'HTML en `file://`.
5. Retirer `.mjs` de l'import : observer l'erreur réseau ; rétablir le chemin.
6. Ajouter une deuxième fonction `formatPrix` et constater que le fichier principal décrit maintenant le scénario, pas le détail du calcul.

**Question :** pourquoi les modules ne devraient-ils pas tous dépendre de `main.js` ?
