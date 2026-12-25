---
title: "Corrigé 19-01 - Sécuriser les dossiers"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-19]
---

# Corrigé 19-01 - Sécuriser les dossiers

**Enoncé :** [[Atelier 19-01 - Sécuriser les dossiers]] · **Cours :** [[Chapitre 19 - Exécuter des opérations avancées]]

## Démarche attendue

Trois fichiers seulement sont énumérés. L’archive se situe au même niveau que `Entree`, pas en dessous. Un chemin relatif n’est pas une preuve : inspecte sa valeur réelle.

## Relecture des étapes

1. Crée les dossiers `Entree`, `Archive` et `Tests` sous `C:\SSIS-Lab\19-21`.
2. Copie uniquement les trois `taux_lot_*.csv` dans `Entree`.
3. Dans Foreach File Enumerator, cible `Entree`, le masque `taux_lot_*.csv`, sans parcours de sous-répertoires.
4. Vérifie le mappage index 0 vers `User::FichierCourant` et explique pourquoi `Archive` doit être ailleurs.

## Points de contrôle

**Preuve attendue :** Liste des trois noms affichés et preuve que l’archive est hors de la source.

**Piège à éviter :** Un quatrième CSV présent accidentellement dans Entree et correspondant au masque sera lui aussi traité.

## Si le résultat diffère

Comparer, dans cet ordre, le fichier/dossier réellement utilisé, les paramètres et la portée des variables, les liaisons entre tâches, les droits de connexion et la sortie d’exécution. Ne coche pas l’atelier tant que l’écart n’est pas compris ; un texte de corrigé ne vaut pas exécution.

[[Atelier 19-01 - Sécuriser les dossiers|Revenir à l'atelier]] · [[Chapitre 19 - Exécuter des opérations avancées|Cours]].
