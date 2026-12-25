# TP 02-06 — Facture avec remise

**Niveau :** Avancé · **Chapitre :** [[02 - Variables, types et operateurs]]

## Situation et travail demandé
Déclarer prix unitaire, quantité, remise fixe et seuil de livraison gratuite. Calculer le sous-total, le total après remise et un booléen `livraison_gratuite`. Empêcher une remise plus élevée que le sous-total sans utiliser encore `if` (choisir `saturating_sub`).

## Critères de validation
Aucune valeur négative ; afficher clairement le booléen et le total.

## Démarche de résolution
1. Prédire le résultat et identifier les données.
2. Écrire une première version minimale dans `src/main.rs`.
3. Exécuter `cargo check`, puis `cargo run`.
4. Tester au moins deux variations de données (s'il y a des entrées).
5. Expliquer à voix haute pourquoi le programme fonctionne.

- [ ] Mon code compile.
- [ ] Le comportement respecte les critères.
- [ ] J'ai essayé une variante.
- [ ] Je peux expliquer ma solution.

> [!warning] Corrigé à consulter après l'essai
> [[Corrige 02-06 - Facture avec remise]]

Retour : [[02 - Index des TP]].
