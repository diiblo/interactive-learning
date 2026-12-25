# TP 05 — Verifier si un nombre est premier

> **Chapitre 04 · Atelier 5/6 · Durée indicative : 35 min · Niveau : Approfondissement**

## Mission

Utiliser une boucle et `break` pour arrêter une recherche.

## Préparer le travail

1. Révise [[01 - Fondamentaux/04 - Boucles et repetitions/01 - Cours|le cours]] si nécessaire.
2. Ouvre le [[01 - Fondamentaux/04 - Boucles et repetitions/Code/CH04-TP05-depart.js|fichier de départ]] et fais-en une copie dans ton dossier personnel.
3. Complète le code sans consulter le fichier `solution.js`.
4. Exécute : `node ton-fichier.js`.

## Consignes

1. Déclare `nombre = 29` et une variable booléenne `estPremier`.
2. Pour les nombres inférieurs à 2, mets `estPremier` à `false`.
3. Teste les diviseurs de 2 jusqu’à la racine carrée du nombre (condition `d * d <= nombre`).
4. Si un diviseur exact existe, passe `estPremier` à `false` et exécute `break`.
5. Affiche `29 est premier`.

## Critères de réussite

- [ ] 29 est reconnu premier.
- [ ] 21 et 1 ne sont pas premiers.

## Scénarios à vérifier

- Avec nombre = 2, la réponse est premier.
- Avec nombre = 49, la réponse est non premier.

## Indice facultatif

> [!tip]- À lire uniquement après un premier essai
> Un diviseur exact satisfait `nombre % diviseur === 0`.

## Pour aller plus loin

Compter le nombre de diviseurs testés avant l’arrêt.

## Autoévaluation

- [ ] J’ai terminé le TP sans copier le corrigé.
- [ ] Je peux expliquer le déroulement du programme.
- [ ] J’ai testé au moins un cas différent.

**Correction :** [[01 - Fondamentaux/04 - Boucles et repetitions/Corriges/Corrige 05 - Verifier si un nombre est premier|Corrigé du TP 05]] · [[01 - Fondamentaux/04 - Boucles et repetitions/Code/CH04-TP05-solution.js|Code exécutable]].
