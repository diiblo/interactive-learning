---
title: "Corrigé 19-03 - Valider le fichier avec Script Task"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-19]
---

# Corrigé 19-03 - Valider le fichier avec Script Task

**Enoncé :** [[Atelier 19-03 - Valider le fichier avec Script Task]] · **Cours :** [[Chapitre 19 - Exécuter des opérations avancées]]

## Démarche attendue

Le script normalise les chemins (`Path.GetFullPath`) et vérifie l’extension et l’existence avant que `SQL_PurgerFichier` soit autorisée à démarrer.

## Relecture des étapes

1. Ajoute un Script Task `SCR_ControleFichier` en tête du Foreach.
2. Configure `User::FichierCourant` et `User::DossierEntree` en `ReadOnlyVariables`.
3. Implémente `07 - Ressources/19-21 - Automatisation et déploiement/CSharp/ScriptTask_ControleFichier.cs`.
4. Teste avec `taux_lot_A.csv` puis un nom hors répertoire et note le statut obtenu.

## Points de contrôle

**Preuve attendue :** A réussit ; un fichier hors répertoire est refusé sans purger de lignes.

**Piège à éviter :** Un CSV avec seul en-tête passe le précontrôle de taille ; ce cas est capturé par `SQL_VerifierNombre`.

## Si le résultat diffère

Comparer, dans cet ordre, le fichier/dossier réellement utilisé, les paramètres et la portée des variables, les liaisons entre tâches, les droits de connexion et la sortie d’exécution. Ne coche pas l’atelier tant que l’écart n’est pas compris ; un texte de corrigé ne vaut pas exécution.

[[Atelier 19-03 - Valider le fichier avec Script Task|Revenir à l'atelier]] · [[Chapitre 19 - Exécuter des opérations avancées|Cours]].
