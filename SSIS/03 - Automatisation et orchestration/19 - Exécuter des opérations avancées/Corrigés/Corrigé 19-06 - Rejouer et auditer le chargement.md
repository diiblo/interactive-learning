---
title: "Corrigé 19-06 - Rejouer et auditer le chargement"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-19]
---

# Corrigé 19-06 - Rejouer et auditer le chargement

**Enoncé :** [[Atelier 19-06 - Rejouer et auditer le chargement]] · **Cours :** [[Chapitre 19 - Exécuter des opérations avancées]]

## Démarche attendue

Chaque itération supprime uniquement les lignes de son fichier puis recharge les données ; la nouvelle exécution ajoute des lignes de journal, pas des doublons cible.

## Relecture des étapes

1. Lance une première fois les trois CSV du dossier Entree.
2. Exécute `02_controles_projet03.sql` et relève les résultats.
3. Relance le même package sans modifier les fichiers.
4. Exécute les contrôles à nouveau, compare les `ExecutionId` et les trois archives.

## Points de contrôle

**Preuve attendue :** A=7, B=8, C=6, cible totale=21 aux deux exécutions ; ID différent.

**Piège à éviter :** Si total=42, `SQL_PurgerFichier` n’a pas été exécuté sur la même valeur exacte de FichierSource.

## Si le résultat diffère

Comparer, dans cet ordre, le fichier/dossier réellement utilisé, les paramètres et la portée des variables, les liaisons entre tâches, les droits de connexion et la sortie d’exécution. Ne coche pas l’atelier tant que l’écart n’est pas compris ; un texte de corrigé ne vaut pas exécution.

[[Atelier 19-06 - Rejouer et auditer le chargement|Revenir à l'atelier]] · [[Chapitre 19 - Exécuter des opérations avancées|Cours]].
