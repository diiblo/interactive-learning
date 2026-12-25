# TP 05 — Construire une fiche accessible

> **Chapitre 08 · Atelier 5/6 · Durée indicative : 30 min · Apprentissage par la pratique**

## Mission

Mettre à jour des attributs et des données associées aux éléments.

## Préparer le travail

1. Revoir [[02 - Navigateur et DOM/08 - Manipuler le DOM/01 - Cours|le cours]] si besoin.
2. Ouvre [[02 - Navigateur et DOM/08 - Manipuler le DOM/Code/CH08-TP05-index.html|la page de départ]] dans le navigateur. Elle charge automatiquement le script [[02 - Navigateur et DOM/08 - Manipuler le DOM/Code/CH08-TP05-depart.js|à compléter]]. Recharge la page après chaque modification (F12 pour la console).
3. Essaie seul avant de consulter le corrigé.

## Consignes

1. Sélectionne l’image `#visuel` et le texte `#legende`.
2. Remplace `alt` par une description du produit.
3. Affecte `data-id` au conteneur avec `dataset.id`.
4. Affiche le libellé dans `#legende`.

## Critères de réussite

- [ ] L’image dispose d’un `alt` descriptif.
- [ ] Le conteneur contient `data-id="42"`.
- [ ] La légende est visible.

## Cas à vérifier

- L’attribut `alt` décrit le contenu, pas « image ».

## Indice (à ouvrir seulement après un essai)

> [!tip]- Indice
> Utilise `setAttribute("alt", ...)` ou la propriété `.alt`.

## Défi facultatif

Rends `#visuel` décoratif seulement si le texte adjacent fournit toute l’information.

## Autoévaluation

- [ ] J'ai terminé sans regarder la solution.
- [ ] Je sais expliquer mon choix de méthode.
- [ ] J'ai vérifié les cas proposés.

**Après avoir essayé :** [[02 - Navigateur et DOM/08 - Manipuler le DOM/Corriges/Corrige 05 - Construire une fiche accessible|ouvrir le corrigé]].
