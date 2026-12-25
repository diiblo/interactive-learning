---
title: "Défi 07-09 - Qualifier un lot de taux"
formation: SSIS
suivi_parcours: ssis-v3
type: defi
tags: [ssis, defi, integration]
---

# Défi 07-09 — Qualifier un lot de taux

**Ce défi est un exercice d'intégration des chapitres 07, 08 et 09, pas le projet 02 de fin de partie II.** Ne regarde la solution indicative qu'après ton propre essai.

## Contexte

Le service financier fournit `taux_change_07_09.csv` (12 lignes). Il souhaite des taux utilisables mais aussi la **traçabilité** des erreurs. Crée un seul package `DEFI_07_09_QualiteTaux.dtsx` sur la base de tes acquis.

## Cahier des charges

1. Source CSV : 6 colonnes lues comme texte, en-tête exclue, délimiteur virgule.
2. Conversion : numéro entier, date `DATE`, deux décimaux `DECIMAL(12,4)` ; conserver la ligne d'origine en cas d'échec.
3. Nettoyage : code devise et canal en majuscules, sans espaces ; distinguer NULL et chaîne vide.
4. Enrichissement : `EcartTaux = taux de clôture - taux moyen` et motif explicite.
5. Tri : rejets métier ; lignes WEB valides ; lignes API/PARTNER valides ; quarantaine ; rejets techniques.
6. Exécution répétable : nettoyer **seulement** les cinq tables cibles avant chargement, sans toucher aux résultats des chapitres précédents.
7. Vérification : aucun des 12 numéros n'apparaît plus d'une fois dans les cinq destinations.

## Résultats attendus (CSV de base)

| Sortie | Volume | Numéros |
|---|---:|---|
| WEB valide | 3 | 1, 4, 5 |
| API/PARTNER valides | 4 | 2, 3, 8, 9 |
| Métier | 3 | 6, 7, 12 |
| Quarantaine | 0 | — |
| Technique | 2 | 10, 11 |

**À rendre :** package `.dtsx` développé localement, copie des règles et expressions, capture des sorties, fichier de résultats du SQL `03_audit_ch09.sql`, bilan d'une seconde exécution, et un court commentaire sur l'ordre des conditions.

## Définition de terminé

- [ ] Les cinq comptes forment **12** après une première exécution.
- [ ] Une deuxième exécution ne crée pas de doublons.
- [ ] Chaque anomalie conserve ses colonnes source ou son motif.
- [ ] Le résultat de la variante a été expliqué (13 lignes, 4 WEB).

<details>
<summary>Solution indicative — ouvrir après réalisation</summary>

Pipeline attendu : Flat File Source → Data Conversion → Derived 1 (normaliser) → Derived 2 (écart/motif) → Conditional Split → quatre destinations. Sortie rouge de Data Conversion → table technique. Les expressions exactes figurent dans [[Chapitre 08 - Derived Column, expressions et NULL]] et les règles dans [[Chapitre 09 - Conditional Split et règles métier]]. L'audit doit compter 3, 4, 3, 0, 2 et zéro doublon ; la variante donne 4, 4, 3, 0, 2.

</details>

[[Chapitre 07 - Comprendre les types de données SSIS|Retour au lot]]
