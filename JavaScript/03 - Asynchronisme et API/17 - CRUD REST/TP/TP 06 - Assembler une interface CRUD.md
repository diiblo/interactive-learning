# TP 17-06 — Assembler une interface CRUD

**Difficulté :** Mini-défi · **Durée conseillée :** 45 minutes

## Mission

Créer une page qui liste, crée, renomme et supprime des livres via l’API.

## Consignes précises

Formulaire titre/auteur/année, bouton de suppression confirmée ; afficher chaque erreur et actualiser la liste.

## Résultat attendu

Toute modification se répercute après la réponse HTTP ; pas de suppression optimiste non confirmée.

## Méthode de travail

1. Copier le fichier `Code/CH17-TP06-depart.js` dans ton espace personnel.
2. Décrire les données d'entrée et le résultat attendu avant d’écrire le code.
3. Faire fonctionner le cas nominal, puis un cas limite ou un échec.
4. Expliquer les branches d'erreur et la valeur affichée.
5. Consulter le corrigé seulement lorsque le comportement attendu est obtenu ou que tu as identifié ton blocage.

## Lancer et vérifier

**Navigateur** : lancer `node Ressources/Tests/api-lot06.cjs` depuis la racine du coffre, puis ouvrir l’URL :

`http://127.0.0.1:5616/f/03%20-%20Asynchronisme%20et%20API/17%20-%20CRUD%20REST/Code/CH17-TP06-index.html`

Le fichier `-corrige.html` charge la solution seulement après l’essai.



## Critères de validation

- [ ] Toute modification se répercute après la réponse HTTP ; pas de suppression optimiste non confirmée.
- [ ] Le code affiche un message compréhensible lorsque l’opération ne fonctionne pas.
- [ ] Je peux expliquer chaque méthode JS utilisée sans suivre le corrigé ligne par ligne.

## Indice, uniquement si nécessaire

<details><summary>Afficher un indice</summary>

Afficher les données avec textContent et ne jamais faire confiance à une saisie client.

</details>

[[03 - Asynchronisme et API/17 - CRUD REST/00 - Parcours|Retour au chapitre]] · [[03 - Asynchronisme et API/17 - CRUD REST/Corriges/Corrige 06 - Assembler une interface CRUD|Ouvrir le corrigé]]
