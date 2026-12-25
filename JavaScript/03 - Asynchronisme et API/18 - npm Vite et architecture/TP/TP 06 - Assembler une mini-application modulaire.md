# TP 18-06 — Assembler une mini-application modulaire

**Difficulté :** Mini-défi · **Durée conseillée :** 45 minutes

## Mission

Assembler catalogue, formulaire et boutons à partir des modules précédents.

## Consignes précises

Vite vanilla ; services isolés ; état de chargement ; CRUD ; tests ; construire le bundle.

## Résultat attendu

Un utilisateur peut créer et supprimer un livre depuis le navigateur ; npm run build produit dist/.

## Méthode de travail

1. Copier le fichier `Code/CH18-TP06-depart.js` dans ton espace personnel.
2. Décrire les données d'entrée et le résultat attendu avant d’écrire le code.
3. Faire fonctionner le cas nominal, puis un cas limite ou un échec.
4. Expliquer les branches d'erreur et la valeur affichée.
5. Consulter le corrigé seulement lorsque le comportement attendu est obtenu ou que tu as identifié ton blocage.

## Lancer et vérifier

**Navigateur** : lancer `node Ressources/Tests/api-lot06.cjs` depuis la racine du coffre, puis ouvrir l’URL :

`http://127.0.0.1:5616/f/03%20-%20Asynchronisme%20et%20API/18%20-%20npm%20Vite%20et%20architecture/Code/CH18-TP06-index.html`

Le fichier `-corrige.html` charge la solution seulement après l’essai.

Pour ce TP, le projet Vite du chapitre sert de contexte ; la page HTML du coffre peut servir de référence structurelle, mais la démonstration finale doit être faite dans Vite.

Un module commun `Code/lib/booksApi.js` est fourni pour illustrer la séparation entre HTTP et DOM.

## Critères de validation

- [ ] Un utilisateur peut créer et supprimer un livre depuis le navigateur ; npm run build produit dist/.
- [ ] Le code affiche un message compréhensible lorsque l’opération ne fonctionne pas.
- [ ] Je peux expliquer chaque méthode JS utilisée sans suivre le corrigé ligne par ligne.

## Indice, uniquement si nécessaire

<details><summary>Afficher un indice</summary>

Le projet BookShelf fournit un exemple complet avec cette même architecture.

</details>

[[03 - Asynchronisme et API/18 - npm Vite et architecture/00 - Parcours|Retour au chapitre]] · [[03 - Asynchronisme et API/18 - npm Vite et architecture/Corriges/Corrige 06 - Assembler une mini-application modulaire|Ouvrir le corrigé]]
