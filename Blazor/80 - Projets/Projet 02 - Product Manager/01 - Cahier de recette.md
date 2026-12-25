---
type: recette
projet: 2
tags: [blazor, projet, test]
---
# Recette — Product Manager

| ID | Manipulation | Résultat attendu | Validé |
|---|---|---|---|
| PM-01 | Créer les migrations puis `database update` | 2 tables, clé étrangère, 2 catégories | [ ] |
| PM-02 | Charger la page sans produit | Message « aucun produit » | [ ] |
| PM-03 | Ajouter Souris / 29.90 / 12 / Matériel | ID SQL non nul, ligne visible | [ ] |
| PM-04 | Recharger complètement le navigateur | Ligne conservée | [ ] |
| PM-05 | Changer le stock à 7 | Même ID, stock 7 | [ ] |
| PM-06 | Nom vide | Validation, aucun INSERT | [ ] |
| PM-07 | Prix -1 | Validation, aucune mutation | [ ] |
| PM-08 | Catégorie 999 côté service | Rejet de règle métier | [ ] |
| PM-09 | Cliquer « Supprimer » puis « Annuler » | Produit toujours visible | [ ] |
| PM-10 | Supprimer puis confirmer | Ligne réellement absente | [ ] |
| PM-11 | Chercher « souris » et « clavier » | Filtre respectivement trouvé et vide | [ ] |
| PM-12 | Arrêter SQL Server puis actualiser | Message d’erreur sans chaîne de connexion | [ ] |

> Complète les cases après exécution réelle. L’archive ne simule pas ces tests.

**SQL de contrôle :**
```sql
SELECT p.Id, p.Nom, p.Prix, p.Stock, c.Nom AS Categorie
FROM dbo.Produits AS p
JOIN dbo.Categories AS c ON p.CategorieId=c.Id
ORDER BY p.Id;
```

[[80 - Projets/Projet 02 - Product Manager/00 - Présentation|Énoncé]] · [[80 - Projets/Projet 02 - Product Manager/02 - Corrigé et architecture|Corrigé]]
