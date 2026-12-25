# TP 17-05 — Supprimer un livre et traiter 204

**Difficulté :** Avancé · **Durée conseillée :** 40 minutes

## Mission

Supprimer un livre créé pendant le TP.

## Consignes précises

Créer un livre, envoyer DELETE et vérifier 204 sans essayer d’appeler response.json().

## Résultat attendu

GET après suppression renvoie 404.

## Méthode de travail

1. Copier le fichier `Code/CH17-TP05-depart.js` dans ton espace personnel.
2. Décrire les données d'entrée et le résultat attendu avant d’écrire le code.
3. Faire fonctionner le cas nominal, puis un cas limite ou un échec.
4. Expliquer les branches d'erreur et la valeur affichée.
5. Consulter le corrigé seulement lorsque le comportement attendu est obtenu ou que tu as identifié ton blocage.

## Lancer et vérifier

**Node.js** : exécuter `node Code/CH17-TP05-depart.js` depuis le dossier du chapitre.

Pour comparer après essai : `node Code/CH17-TP05-solution.js`.



## Critères de validation

- [ ] GET après suppression renvoie 404.
- [ ] Le code affiche un message compréhensible lorsque l’opération ne fonctionne pas.
- [ ] Je peux expliquer chaque méthode JS utilisée sans suivre le corrigé ligne par ligne.

## Indice, uniquement si nécessaire

<details><summary>Afficher un indice</summary>

La réponse 204 n’a pas de corps à décoder.

</details>

[[03 - Asynchronisme et API/17 - CRUD REST/00 - Parcours|Retour au chapitre]] · [[03 - Asynchronisme et API/17 - CRUD REST/Corriges/Corrige 05 - Supprimer un livre et traiter 204|Ouvrir le corrigé]]
