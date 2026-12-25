---
title: "Corrigé 05-02 - Ordonner les tâches"
formation: SSIS
tags: [ssis, correction, chapitre-05]
---
# Corrigé 05-02 - Ordonner les tâches

**Consigne initiale :** [[Atelier 05-02 - Ordonner les tâches]].

## Démarche et résultat attendu

Sans contrainte, le moteur peut ordonnancer les tâches sans garantir « vider puis charger ». Avec un lien vert **Success**, le Data Flow n’est autorisé qu’après réussite du vidage.

## Vérification et piège à éviter

Avant de cocher l'atelier, relis la mission et vérifie le résultat sur **ton** instance SQL Server et **ton** exécution Visual Studio. Les résultats numériques donnés supposent le fichier `taux_change_tp.csv` fourni, une table vide au départ (ou vidée par le package CH05), et aucun autre chargement simultané. Si le résultat diffère, documente et explique l'écart au lieu de le masquer.

[[Atelier 05-02 - Ordonner les tâches|Retour à l'énoncé]] · [[Chapitre 05 - Organiser les traitements|Retour au cours]]
