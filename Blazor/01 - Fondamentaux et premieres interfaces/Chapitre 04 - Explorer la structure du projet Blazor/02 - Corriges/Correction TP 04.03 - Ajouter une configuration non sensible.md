---
type: corrige
parcours: blazor
chapitre: 4
partie: 1
atelier: 3
tags: [blazor, corrige, lot-02]
---

# Corrigé — TP 04.03 : Ajouter une configuration non sensible

> Une correction de référence, à adapter à l’état de ton projet. Elle n’est pas une attestation d’exécution sur ton poste.

## Solution et explication

Exemple du fragment à fusionner dans l’objet racine :
```json
"CarnetDev": { "NomAffiche": "Mon laboratoire Blazor" }
```
Cette valeur devient disponible dans la configuration, mais aucun composant ne l’affiche tant qu’il n’y accède pas.

## Vérifications à effectuer

1. JSON valide ; pas de propriété racine en double.

2. Les réglages existants sont conservés.

3. Tu sais distinguer configuration et affichage.

## Point à retenir

Ne colle pas une deuxième paire d’accolades racine dans un JSON déjà existant.

## Retour sur l’atelier

Explique pourquoi le changement produit l’effet attendu. Si une erreur subsiste, corrige-la avant l’atelier suivant.

[[01 - Fondamentaux et premieres interfaces/Chapitre 04 - Explorer la structure du projet Blazor/01 - Ateliers/TP 04.03 - Ajouter une configuration non sensible|Revenir au TP]] · [[01 - Fondamentaux et premieres interfaces/Chapitre 04 - Explorer la structure du projet Blazor/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
