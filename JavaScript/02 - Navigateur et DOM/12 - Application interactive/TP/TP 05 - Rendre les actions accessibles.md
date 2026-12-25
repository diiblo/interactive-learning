# TP 05 — Rendre les actions accessibles

> **Chapitre 12 · Atelier 5/6 · 25 à 65 min · Travail individuel**

## Mission

Créer des boutons identifiables et annoncer les résultats.

## Préparation

1. Relire [[02 - Navigateur et DOM/12 - Application interactive/01 - Cours|le cours]].
2. Ouvrir [[02 - Navigateur et DOM/12 - Application interactive/Code/CH12-TP05-index.html|la page de départ]] avec le serveur local (`node Ressources/Tests/serveur-local.cjs`).
3. Modifier [[02 - Navigateur et DOM/12 - Application interactive/Code/CH12-TP05-depart.js|le script à compléter]]. Ne pas consulter la solution avant d'essayer.

## Consignes

1. Ajouter une tâche depuis un formulaire labelisé.
2. Créer un bouton `Terminer` et un bouton `Supprimer` avec `aria-label` incluant le titre.
3. Mettre à jour `role="status"` après chaque action.
4. Remettre le focus sur la saisie après ajout.

## Critères d'acceptation

- [ ] Les boutons sont accessibles au clavier.
- [ ] Une suppression annonce la tâche concernée.
- [ ] Les textes utilisateur ne passent pas par `innerHTML`.

## Vérifications supplémentaires

- Essayer une entrée limite ou invalide ; observer console F12.
- Recharger la page lorsqu'une sauvegarde est prévue.
- Expliquer en deux phrases la différence entre **état**, **rendu** et **validation**.

> [!tip]- Indice
> Commence par l’état JavaScript et une seule fonction de rendu ; conserve les identifiants.

## Travail rendu

- Un script de départ complété, une capture si nécessaire et trois cas de test notés.
- Une phrase expliquant ce que tu as corrigé après le premier essai.

**Après l'essai :** [[02 - Navigateur et DOM/12 - Application interactive/Corriges/Corrige 05 - Rendre les actions accessibles|voir le corrigé]].
