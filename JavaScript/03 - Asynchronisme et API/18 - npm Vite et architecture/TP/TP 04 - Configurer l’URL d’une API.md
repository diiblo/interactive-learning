# TP 18-04 — Configurer l’URL d’une API

**Difficulté :** Intermédiaire · **Durée conseillée :** 35 minutes

## Mission

Définir l’adresse de l’API à un seul endroit, sans mettre de secret dans le frontend.

## Consignes précises

Lire import.meta.env.VITE_API_URL (Vite) et appliquer une adresse locale par défaut.

## Résultat attendu

Le code marche avec ou sans .env local ; aucun mot de passe ne se trouve dans le bundle.

## Méthode de travail

1. Copier le fichier `Code/CH18-TP04-depart.js` dans ton espace personnel.
2. Décrire les données d'entrée et le résultat attendu avant d’écrire le code.
3. Faire fonctionner le cas nominal, puis un cas limite ou un échec.
4. Expliquer les branches d'erreur et la valeur affichée.
5. Consulter le corrigé seulement lorsque le comportement attendu est obtenu ou que tu as identifié ton blocage.

## Lancer et vérifier

**Navigateur** : lancer `node Ressources/Tests/api-lot06.cjs` depuis la racine du coffre, puis ouvrir l’URL :

`http://127.0.0.1:5616/f/03%20-%20Asynchronisme%20et%20API/18%20-%20npm%20Vite%20et%20architecture/Code/CH18-TP04-index.html`

Le fichier `-corrige.html` charge la solution seulement après l’essai.

Ce TP doit s’exécuter dans un **projet Vite** pour bénéficier de `import.meta.env` (ne pas lancer directement `node`).



## Critères de validation

- [ ] Le code marche avec ou sans .env local ; aucun mot de passe ne se trouve dans le bundle.
- [ ] Le code affiche un message compréhensible lorsque l’opération ne fonctionne pas.
- [ ] Je peux expliquer chaque méthode JS utilisée sans suivre le corrigé ligne par ligne.

## Indice, uniquement si nécessaire

<details><summary>Afficher un indice</summary>

Une variable VITE_ est exposée au client : jamais de secret.

</details>

[[03 - Asynchronisme et API/18 - npm Vite et architecture/00 - Parcours|Retour au chapitre]] · [[03 - Asynchronisme et API/18 - npm Vite et architecture/Corriges/Corrige 04 - Configurer l’URL d’une API|Ouvrir le corrigé]]
