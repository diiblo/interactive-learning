---
title: "Corrigé 29-02 - Tester le ProtectionLevel"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-29]
---

# Corrigé 29-02 — Tester le ProtectionLevel

**Exercice :** [[Atelier 29-02 - Tester le ProtectionLevel]] · **Base du scénario :** `SSIS_Lab`, sauf les paramètres de catalogue SSISDB.

## Démarche attendue

1. `DontSaveSensitive` ne fournit pas lui-même les valeurs requises à l’exécution.
2. `EncryptSensitiveWithUserKey` dépend du compte Windows ayant enregistré le package.
3. Si un test utilise un mot de passe fictif, ne le laisse pas dans un document partagé.

## Résultat cible

Package cloné portable sans secret sauvegardé dans son contenu, et exécution documentée.

## Vérification avant validation

1. Vérifie que la cible et l’environnement correspondent à ceux de l’atelier.
2. Lis les compteurs/erreurs et compare-les au résultat attendu.
3. Note un écart et sa cause si le résultat diffère : **aucune réussite ne peut être déduite du seul corrigé**.

**Retour :** [[Atelier 29-02 - Tester le ProtectionLevel]] · [[Chapitre 29 - Personnaliser et sécuriser les traitements]].
