# TP 01 — Calculer des prix TTC

> **Chapitre 07 · Atelier 1/6 · Durée indicative : 30 min · Apprentissage par la pratique**

## Mission

Transformer une liste de prix hors taxe sans modifier les valeurs initiales.

## Préparer le travail

1. Revoir [[02 - Navigateur et DOM/07 - Methodes de tableaux/01 - Cours|le cours]] si besoin.
2. Ouvre [[02 - Navigateur et DOM/07 - Methodes de tableaux/Code/CH07-TP01-depart.js|le fichier de départ]], copie-le et complète-le. Lance `node CH07-TP01-depart.js` depuis le dossier de travail.
3. Essaie seul avant de consulter le corrigé.

## Consignes

1. Déclare le tableau de prix HT `[12, 25, 40]`.
2. Utilise `map` pour calculer les prix TTC à 20 %.
3. Affiche les deux tableaux avec `console.log`.

## Critères de réussite

- [ ] Le tableau initial reste `[12, 25, 40]`.
- [ ] Les montants TTC valent `14.4`, `30`, `48`.

## Cas à vérifier

- La transformation fonctionne aussi avec un tableau vide.

## Indice (à ouvrir seulement après un essai)

> [!tip]- Indice
> `map` retourne un **nouveau** tableau ; sa callback retourne la valeur transformée.

## Défi facultatif

Ajoute `toFixed(2)` uniquement au moment de l’affichage.

## Autoévaluation

- [ ] J'ai terminé sans regarder la solution.
- [ ] Je sais expliquer mon choix de méthode.
- [ ] J'ai vérifié les cas proposés.

**Après avoir essayé :** [[02 - Navigateur et DOM/07 - Methodes de tableaux/Corriges/Corrige 01 - Calculer des prix TTC|ouvrir le corrigé]].
