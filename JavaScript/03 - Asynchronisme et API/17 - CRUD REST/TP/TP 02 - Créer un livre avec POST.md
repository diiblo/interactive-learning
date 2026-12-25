# TP 17-02 — Créer un livre avec POST

**Difficulté :** Simple · **Durée conseillée :** 25 minutes

## Mission

Envoyer un nouveau livre en JSON et lire le code HTTP 201.

## Consignes précises

Valider titre, auteur et année ; ajouter Content-Type ; afficher l’identifiant retourné.

## Résultat attendu

Le serveur refuse un titre vide ; une création valide renvoie 201.

## Méthode de travail

1. Copier le fichier `Code/CH17-TP02-depart.js` dans ton espace personnel.
2. Décrire les données d'entrée et le résultat attendu avant d’écrire le code.
3. Faire fonctionner le cas nominal, puis un cas limite ou un échec.
4. Expliquer les branches d'erreur et la valeur affichée.
5. Consulter le corrigé seulement lorsque le comportement attendu est obtenu ou que tu as identifié ton blocage.

## Lancer et vérifier

**Node.js** : exécuter `node Code/CH17-TP02-depart.js` depuis le dossier du chapitre.

Pour comparer après essai : `node Code/CH17-TP02-solution.js`.



## Critères de validation

- [ ] Le serveur refuse un titre vide ; une création valide renvoie 201.
- [ ] Le code affiche un message compréhensible lorsque l’opération ne fonctionne pas.
- [ ] Je peux expliquer chaque méthode JS utilisée sans suivre le corrigé ligne par ligne.

## Indice, uniquement si nécessaire

<details><summary>Afficher un indice</summary>

Ne pas confondre validation navigateur et validation côté serveur.

</details>

[[03 - Asynchronisme et API/17 - CRUD REST/00 - Parcours|Retour au chapitre]] · [[03 - Asynchronisme et API/17 - CRUD REST/Corriges/Corrige 02 - Créer un livre avec POST|Ouvrir le corrigé]]
