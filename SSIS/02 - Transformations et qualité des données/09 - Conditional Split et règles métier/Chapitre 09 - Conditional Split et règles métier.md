---
title: "Chapitre 09 - Conditional Split et règles métier"
formation: SSIS
suivi_parcours: ssis-v3
type: cours
tags: [ssis, cours, chapitre-09]
---

# Chapitre 09 — Conditional Split et règles métier

> **Situation :** les données sont typées, normalisées et accompagnées d'un motif de rejet. Le besoin n'est plus seulement de détecter les anomalies : il faut **séparer les flux** pour livrer les bons taux aux bonnes tables et conserver les lignes à examiner.

## Objectif observable

Créer `CH09_TrierLignes.dtsx`, ajouter un **Conditional Split** et produire : **3 WEB**, **4 autres canaux valides**, **3 rejets métier**, **0 ligne de quarantaine** et **2 rejets techniques** sur le CSV de base. Prouver qu'aucune des **12** lignes n'est perdue ou comptée deux fois.

## 1. À quoi sert Conditional Split ?

Ce composant dirige **chaque ligne d'entrée vers une seule sortie**. Il teste les conditions dans l'**ordre affiché** : le premier test vrai gagne. La **sortie par défaut est obligatoire** ; elle reçoit toutes les lignes qui ne satisfont aucune condition.

**Attention :** il ne s'agit ni de la branche `Failure` d'une tâche du **Control Flow**, ni de la **sortie rouge d'erreur** d'une transformation. Le Conditional Split réalise du **routage métier** de lignes qui ont déjà été converties.

## 2. Architecture cible

```text
[Flat File Source] → [Data Conversion] → [Derived 1] → [Derived 2] → [Conditional Split]
                            |                                   |        |       |        |
                            |                                   |        |       |        +→ Quarantaine
                            |                                   |        |       +→ RejetsMetier
                            |                                   |        +→ TauxValidesAutres
                            |                                   +→ TauxValidesWeb
                            +-- erreur technique → RejetsTechniques
```

Chaque sortie est branchée sur **sa propre OLE DB Destination**, toutes reliées à **SSIS_Lab**. L'absence de sortie métier ne provoque pas automatiquement une erreur : un Data Viewer et des contrôles de comptage sont indispensables.

## 3. Préparer le package et les sorties (10 min)

1. Copie `CH08_NettoyerEnrichir.dtsx` en `CH09_TrierLignes.dtsx` pour garder le Data Conversion et les deux Derived Column.
2. Remplace le SQL d'initialisation par les **cinq** `TRUNCATE` du bloc CH09 de `07 - Ressources/07-09 - Qualité et conversions/SQL/01_nettoyage_avant_chargement.sql` : `TauxValidesWeb`, `TauxValidesAutres`, `RejetsMetier`, `TauxQuarantaine` et `RejetsTechniques`. **Ne vide pas `TauxEnrichis` ni `TauxConvertis`** lors de l'exécution CH09.
3. Débranche la destination `TauxEnrichis` (sans supprimer les transformations déjà construites). Ajoute **Conditional Split**, puis quatre destinations OLE DB.
4. Garde la **sortie d'erreur** de Data Conversion vers `RejetsTechniques`.

## 4. Configurer les règles dans l'ordre (15 min)

Ouvre le Conditional Split, saisis **exactement** ces règles, dans cet ordre :

| Ordre | Nom de sortie | Condition SSIS |
|---|---|---|
| 1 | `RejetsMetier` | `MotifRejet != "OK"` |
| 2 | `ValidesWeb` | `MotifRejet == "OK" && CanalNet == "WEB"` |
| 3 | `ValidesAutres` | `MotifRejet == "OK" && (CanalNet == "API" || CanalNet == "PARTNER")` |
| Défaut | `Quarantaine` | aucune condition ; sortie par défaut |

L'ordre est une **règle de priorité** : si des conditions se recoupent, c'est la première vraie qui décide. Notre version évite volontairement le recouvrement pour rendre le comportement lisible ; l'atelier 09-02 le mettra en évidence.

Dans les **Mappings** des quatre destinations, utilise les huit champs enrichis : `LigneI4`, `CodeDeviseNet`, `DateSQL`, `MoyenNum`, `ClotureNum`, `CanalNet`, `EcartTaux`, `MotifRejet`. Chaque table possède les mêmes colonnes fonctionnelles. Ne mappe pas `DateChargement` (remplie automatiquement).

## 5. Vérifier les cinq issues (15 min)

Exécute `07 - Ressources/07-09 - Qualité et conversions/SQL/03_audit_ch09.sql` **après** le package CH09. Pour le fichier de base :

| Sortie | Lignes | Identifiants |
|---|---:|---|
| `TauxValidesWeb` | 3 | 1, 4, 5 |
| `TauxValidesAutres` | 4 | 2, 3, 8, 9 |
| `RejetsMetier` | 3 | 6, 7, 12 |
| `TauxQuarantaine` | 0 | aucune |
| `RejetsTechniques` | 2 | 10, 11 |
| **Total** | **12** | 12 numéros distincts |

Si un volume n'est pas conforme, ne change pas la table « attendue » à l'aveugle. Vérifie si le CSV sélectionné est la **variante**, si la tâche SQL de purge a réellement été exécutée, si la source lit la bonne en-tête, si le routage suit le bon ordre, et si des données sont restées de tests précédents.

> Un package peut finir avec succès tout en routant tout dans une mauvaise destination si les conditions sont mal écrites. Le contrôle SQL **fait partie du test**.

## 6. Tester la variante sans détruire les preuves

Crée une **copie** du package CH09 et pointe-la sur `07 - Ressources/07-09 - Qualité et conversions/CSV/taux_change_07_09_variante.csv`. Elle ajoute la ligne 13 avec `CodeDevise = " eur "` et `Canal = " web "`. Après nettoyage par `TRIM` + `UPPER`, cette ligne rejoint **ValidesWeb**.

**Résultat de la variante :** WEB **4**, Autres **4**, Métier **3**, Quarantaine **0**, Techniques **2**, total **13**. Le script d'audit signale volontairement un **écart** car ses références chiffrées correspondent au fichier de base ; compare alors avec les valeurs documentées ici. Relance enfin le CSV de base pour restaurer l'état validé.

## 7. Résumé

- Data Conversion = **types** ; Derived Column = **nouvelles valeurs** ; Conditional Split = **décision de routage**.
- `ErrorCode` et `ErrorColumn` caractérisent le **rejet technique**, `MotifRejet` explique une **règle métier**.
- La sortie par défaut sert à **capturer l'inattendu** et non à jeter les lignes.
- La somme des lignes et l'absence de doublons sont des **invariants contrôlés**.

## 8. Exercices et défi

[[Atelier 09-01 - Séparer les rejets métier]] · [[Atelier 09-02 - Tester la priorité des conditions]] · [[Atelier 09-03 - Router les taux WEB]] · [[Atelier 09-04 - Router les autres canaux]] · [[Atelier 09-05 - Ne perdre aucune ligne]] · [[Atelier 09-06 - Auditer le chargement et la variante]]

Pour consolider les trois chapitres : [[Défi 07-09 - Qualifier un lot de taux]]. Ce **défi de progression** n'est **pas** le projet 02 de fin de partie II : le programme se poursuit au chapitre 10.

[[Chapitre 08 - Derived Column, expressions et NULL|← Précédent]] · [[Chapitre 07 - Comprendre les types de données SSIS|Sommaire]]
