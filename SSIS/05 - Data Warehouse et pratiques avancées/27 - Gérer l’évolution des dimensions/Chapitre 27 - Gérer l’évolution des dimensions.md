---
title: "Chapitre 27 - Gérer l’évolution des dimensions"
formation: SSIS
suivi_parcours: ssis-v3
type: cours
tags: [ssis, cours, chapitre-27]
---

# Chapitre 27 — Gérer l’évolution des dimensions

**Partie V — Data Warehouse et pratiques avancées** · **Durée indicative :** 3 h + 6 ateliers · **Prérequis :** [[Chapitre 26 - Alimenter un entrepôt décisionnel]].

## Situation professionnelle

Le service financier renomme la devise EUR à partir du **6 octobre 2026**. On veut conserver le libellé qui était **en vigueur à la date de l'observation** tout en affichant le nouveau libellé pour les faits ultérieurs. C'est un exemple pédagogique de **dimension à variation lente** (SCD) ; le changement fictif de libellé sert à pratiquer l'historisation, et **n'est pas** une annonce réelle concernant la devise EUR.

**Livrable :** distinguer Type 1 et Type 2, créer `DW27_DimDeviseHist`, gérer une nouvelle version de EUR, puis lier 21 faits à la version valable à la date de leur observation.

## 1. Déterminer ce qui doit être historisé (15 min)

| Comportement | Type 1 | Type 2 |
|---|---|---|
| Modification du libellé | écrase la valeur courante | crée une **nouvelle ligne** avec nouvelle clé de substitution |
| Ancien libellé récupérable | non | oui |
| Clé métier `EUR` | toujours EUR | EUR répété sur plusieurs versions |
| Référence des faits historiques | ancienne information perdue | ancienne clé `DeviseHistKey` conservée |

Un champ **fixe** (par exemple un code réglementaire qui ne devrait jamais varier) ne doit pas être traité comme un nouveau libellé sans décision métier. Le choix Type 1/Type 2 se fait **colonne par colonne**. Le composant **Slowly Changing Dimension** et son assistant existent dans SSDT, mais l'assistant ne remplace pas l'analyse métier et peut être lent sur de gros volumes (notamment si des OLE DB Command mettent à jour ligne par ligne).

## 2. Définir les bornes temporelles sans ambiguïté (20 min)

Nous adoptons **`ValidFrom` inclus et `ValidTo` exclu** :

```text
EUR | Euro                         | 1900-01-01 ≤ date < 2026-10-06 | non courant
EUR | Euro - libellé actualisé      | 2026-10-06 ≤ date             | courant
```

`ValidTo = NULL` désigne la version courante. Il ne doit y avoir **qu'une version courante par CodeDeviseNet** et **aucun chevauchement d'intervalles** ; une contrainte UNIQUE filtrée garantit l'unicité courante, mais **ne garantit pas seule** l'absence de chevauchements historiques. La procédure et les tests de chevauchement complètent cette protection dans le laboratoire.

## 3. Préparer le laboratoire Type 2 (20 min)

1. Crée les tables `DW27_DimDeviseHist` et `DW27_FactTaux` avec `07 - Ressources/25-27 - Fiabilité et Data Warehouse/SQL/10_27_creer_historique.sql` (aucune modification des tables DW26).
2. Initialise **six membres courants** (codes de référence) via `11_27_initialiser_dim.sql` : un EUR initial, cinq autres devises. Conserve des `DeviseHistKey` substituts (`IDENTITY`), distincts du code métier.
3. Dans SSDT, ajoute un Data Flow qui lit `07 - Ressources/25-27 - Fiabilité et Data Warehouse/CSV/Dimensions/devise_revision_27.csv` et détecte les changements par `CodeDeviseNet`. Le fichier contient EUR avec un nouveau libellé au `2026-10-06` et CHF sans changement (test de non-modification).
4. Utilise la transformation Slowly Changing Dimension pour **observer** ses sorties New/Changing/Historical/Unchanged sur une copie de travail, ou implémente une **procédure ensembliste contrôlée** pour industrialiser. Dans notre laboratoire, `12_27_procedure_type2.sql` montre une version SQL transactionnelle et précise les bornes temporelles.

**Attention :** exécute la procédure seulement sur une instance de test. Le Type 2 est préparé **avant** le chargement des faits historisés. Sinon il faut pouvoir les reconstruire à partir de la date source.

## 4. Appliquer un changement et expliquer les résultats (25 min)

Exemple pédagogique après initialisation :

```sql
EXEC dbo.usp_DW27_AppliquerType2
    @CodeDevise = N'EUR',
    @Libelle = N'Euro - libellé actualisé',
    @DateEffet = '2026-10-06';
```

Attendu : **sept lignes** dans la dimension historique (6 initiales + 1 nouvelle EUR), **six courantes**, **deux versions EUR** sans chevauchement. Réexécuter **avec le même libellé** doit laisser **sept lignes** (idempotence de la mise à jour). Un changement rétroactif antérieur à la date de début de version courante doit être bloqué ou traité par une politique explicite de réécriture historique — **hors du périmètre de cette leçon**.

## 5. Relier les faits à la bonne version historique (35 min)

La clé Type 2 de chaque fait dépend de sa **date métier** (`TauxProjet03.DateTaux`), pas de la date de chargement SSIS :

```sql
JOIN dbo.DW27_DimDeviseHist d
  ON d.CodeDeviseNet = t.CodeDeviseNet
 AND t.DateTaux >= d.ValidFrom
 AND (d.ValidTo IS NULL OR t.DateTaux < d.ValidTo)
```

Dans `CH27_HistoriserDW.dtsx`, crée un Data Flow à partir de `TauxProjet03` et ajoute Lookup pour dates, canaux et version de devise (pour une recherche par intervalle, une requête SQL de source enrichie ou une jointure côté SQL peut être plus simple qu'un Lookup égalitaire direct). Redirige les **0 et plusieurs correspondances** en erreurs explicites : une ligne source doit résoudre **exactement une** version, ni aucune ni deux.

La solution SQL contrôlée figure dans `07 - Ressources/25-27 - Fiabilité et Data Warehouse/SQL/13_27_solution_faits_historises.sql`. Après chargement des CSV canoniques, attend **21 faits**, dont les observations EUR avant le 6/10 sont rattachées à l'ancienne version, et les EUR du 7 et du 8 à la nouvelle. Ne crée pas de nouvelles observations pour fabriquer un effet Type 2.

## 6. Tester la cohérence temporelle (20 min)

Exécute `07 - Ressources/25-27 - Fiabilité et Data Warehouse/SQL/14_27_controles_lecture.sql` :

- `COUNT(*)` de la dimension historique = **7** ; membres courants = **6** ; versions EUR = **2**.
- `COUNT(*)` des faits = **21** après chargement effectif.
- Versions se recouvrant pour une même devise : **0**.
- Faits sans version correspondant à leur date ou avec plus d'une version : **0**.
- Deuxième exécution du même snapshot : **aucune version supplémentaire**.

Exercice de lecture : un taux EUR au 3 octobre 2026 doit-il utiliser la clé courante après le 6 octobre ? **Non** : la bonne clé est celle de la période historique au 3 octobre.

## 7. Ce qui change en production

La gestion d'un flux Type 2 réel doit aussi prévoir : arrivées tardives, corrections rétroactives, changements multiples, granularité des horodatages, suppression logique, dimensions inférées, contrôles de concurrence et reprise des faits déjà chargés. Le cours propose **un seul changement chronologique**, reproductible et contrôlé. Pour de gros volumes, privilégie une comparaison ensembliste en staging et un mécanisme transactionnel plutôt que des mises à jour une par une.

**Ateliers :** [[Atelier 27-01 - Classer les attributs SCD]] · [[Atelier 27-02 - Créer une dimension historisée]] · [[Atelier 27-03 - Charger une photographie initiale]] · [[Atelier 27-04 - Appliquer le changement EUR]] · [[Atelier 27-05 - Résoudre la version des faits]] · [[Atelier 27-06 - Rejouer sans nouvelle version]].

**Suite :** [[Défi 26-27 - Alimenter et historiser le DW]] puis **Chapitre 28 — Optimiser les performances SSIS (prochain lot)** · [[Chapitre 25 - Rendre les ETL fiables et relançables]].
