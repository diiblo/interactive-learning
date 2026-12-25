# TP 03 — Afficher une contrainte personnalisée

> **Chapitre 10 · Atelier 3/6 · 25 à 65 min · Travail individuel**

## Mission

Utiliser la validation HTML native et effacer les erreurs.

## Préparation

1. Relire [[02 - Navigateur et DOM/10 - Validation et stockage/01 - Cours|le cours]].
2. Ouvrir [[02 - Navigateur et DOM/10 - Validation et stockage/Code/CH10-TP03-index.html|la page de départ]] avec le serveur local (`node Ressources/Tests/serveur-local.cjs`).
3. Modifier [[02 - Navigateur et DOM/10 - Validation et stockage/Code/CH10-TP03-depart.js|le script à compléter]]. Ne pas consulter la solution avant d'essayer.

## Consignes

1. Valider un e-mail requis avec `type="email"`.
2. Exiger une adresse terminée par `@exemple.test`.
3. Utiliser `setCustomValidity`, puis `reportValidity`.
4. Effacer le message personnalisé à la frappe.

## Critères d'acceptation

- [ ] `abc` est refusé.
- [ ] Une adresse valide du mauvais domaine est refusée.
- [ ] Une adresse `@exemple.test` passe.

## Vérifications supplémentaires

- Essayer une entrée limite ou invalide ; observer console F12.
- Recharger la page lorsqu'une sauvegarde est prévue.
- Expliquer en deux phrases la différence entre **état**, **rendu** et **validation**.

> [!tip]- Indice
> Contrôle d’abord les données avant de changer le tableau ou le stockage.

## Travail rendu

- Un script de départ complété, une capture si nécessaire et trois cas de test notés.
- Une phrase expliquant ce que tu as corrigé après le premier essai.

**Après l'essai :** [[02 - Navigateur et DOM/10 - Validation et stockage/Corriges/Corrige 03 - Afficher une contrainte personnalisée|voir le corrigé]].
