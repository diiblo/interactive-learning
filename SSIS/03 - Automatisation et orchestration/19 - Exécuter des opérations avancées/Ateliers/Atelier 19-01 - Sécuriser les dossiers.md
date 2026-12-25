---
title: "Atelier 19-01 - Sécuriser les dossiers"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-19]
---

# Atelier 19-01 - Sécuriser les dossiers

**Durée indicative :** 20–35 min · **Cours :** [[Chapitre 19 - Exécuter des opérations avancées]]

## Situation

Le traitement de laboratoire doit ignorer les archives.

## Manipulations à réaliser

1. Crée les dossiers `Entree`, `Archive` et `Tests` sous `C:\SSIS-Lab\19-21`.
2. Copie uniquement les trois `taux_lot_*.csv` dans `Entree`.
3. Dans Foreach File Enumerator, cible `Entree`, le masque `taux_lot_*.csv`, sans parcours de sous-répertoires.
4. Vérifie le mappage index 0 vers `User::FichierCourant` et explique pourquoi `Archive` doit être ailleurs.

## Résultat à produire

Liste des trois noms affichés et preuve que l’archive est hors de la source.

## Critères de validation

- [ ] Manipulation réalisée dans Visual Studio/SSDT ou SSMS, ou limite d’environnement documentée.
- [ ] Preuve conservée (résultat SQL, journal SSIS, fichier, capture ou rapport de déploiement).
- [ ] Je peux expliquer le résultat et les risques d'une relance.

**Ne consulte le corrigé qu'après tentative :** [[Corrigé 19-01 - Sécuriser les dossiers]] · [[Chapitre 19 - Exécuter des opérations avancées|Retour au cours]].
