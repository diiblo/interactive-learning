# Projet 01 — Recette manuelle de Quote Builder

**Préparer :** `dotnet build` puis `dotnet watch run` dans `BlazorLab`, ouvrir `/devis`. Compléter la colonne « Observé » sur ton ordinateur ; le tableau n'est pas une preuve que les tests ont déjà été exécutés.

| Test | Manipulation | Attendu | Observé |
|---|---|---|---|
| R01 | Charger `/devis` | 3 produits et devis vide | À tester |
| R02 | Ajouter Audit, quantité 2 | Une ligne à 180 € HT | À tester |
| R03 | Ajouter Support, quantité 1 | Sous-total 220 € HT | À tester |
| R04 | Fixer remise 10 % | Remise 22 €, HT net 198 €, TVA 39,60 €, TTC **237,60 €** | À tester |
| R05 | Tenter une quantité 0 | Validation refusée | À tester |
| R06 | Tenter quantité 1001 | Validation refusée | À tester |
| R07 | Saisir un email incorrect | Formulaire client rejeté | À tester |
| R08 | Supprimer une ligne | Montants recalculés | À tester |
| R09 | Tout retirer puis confirmer avec un client valide | Message « ajoute au moins une ligne » | À tester |
| R10 | Cliquer recharger / F5 | Perte éventuelle d'état en mémoire expliquée | À tester |
| R11 | Utiliser un autre navigateur | Devis distinct, pas de fuite de données | À tester |
| R12 | `dotnet build` | Compilation sans erreur | À tester |

## Définition de terminé

- [ ] Code compilé sur le poste de l'apprenant.
- [ ] Contrôle quantité, email et devis vide effectivement observés.
- [ ] Contrôle chiffré 237,60 € validé.
- [ ] Bonnes explications sur le service scoped, la validation, les limites de mémoire.
- [ ] Code conservé dans Git.

[[80 - Projets/Projet 01 - Quote Builder/00 - Présentation|Sujet]] · [[80 - Projets/Projet 01 - Quote Builder/02 - Corrigé et architecture|Corrigé]] · [[01 - Tableau de bord|Suivi central]]
