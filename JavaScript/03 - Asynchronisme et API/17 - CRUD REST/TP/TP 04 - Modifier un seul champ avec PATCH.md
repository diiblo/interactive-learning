# TP 17-04 — Modifier un seul champ avec PATCH

**Difficulté :** Intermédiaire · **Durée conseillée :** 35 minutes

## Mission

Mettre à jour uniquement le statut de lecture d’un livre.

## Consignes précises

Créer un livre, envoyer PATCH {statut:"termine"}, puis vérifier que titre et auteur restent.

## Résultat attendu

Le statut change sans effacer les autres propriétés.

## Méthode de travail

1. Copier le fichier `Code/CH17-TP04-depart.js` dans ton espace personnel.
2. Décrire les données d'entrée et le résultat attendu avant d’écrire le code.
3. Faire fonctionner le cas nominal, puis un cas limite ou un échec.
4. Expliquer les branches d'erreur et la valeur affichée.
5. Consulter le corrigé seulement lorsque le comportement attendu est obtenu ou que tu as identifié ton blocage.

## Lancer et vérifier

**Node.js** : exécuter `node Code/CH17-TP04-depart.js` depuis le dossier du chapitre.

Pour comparer après essai : `node Code/CH17-TP04-solution.js`.



## Critères de validation

- [ ] Le statut change sans effacer les autres propriétés.
- [ ] Le code affiche un message compréhensible lorsque l’opération ne fonctionne pas.
- [ ] Je peux expliquer chaque méthode JS utilisée sans suivre le corrigé ligne par ligne.

## Indice, uniquement si nécessaire

<details><summary>Afficher un indice</summary>

PATCH doit refuser tout champ métier inconnu.

</details>

[[03 - Asynchronisme et API/17 - CRUD REST/00 - Parcours|Retour au chapitre]] · [[03 - Asynchronisme et API/17 - CRUD REST/Corriges/Corrige 04 - Modifier un seul champ avec PATCH|Ouvrir le corrigé]]
