---
title: "Corrigé 09-06 - Auditer le chargement et la variante"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-09]
---

# Corrigé 09-06 - Auditer le chargement et la variante

**Énoncé :** [[Atelier 09-06 - Auditer le chargement et la variante]].

## Démarche corrigée

Après CH09 fichier de base : WEB=3, Autres=4, Métier=3, Quarantaine=0, Techniques=2, total=12, pas de numéro apparaissant deux fois. Variante avec ligne 13 ` eur `, ` web ` : la Derived Column nettoie `EUR`/`WEB`, WEB passe à 4, total 13. Rebasculer sur fichier de base pour conserver le dossier de preuves cohérent.

## Vérification et piège

Le script `03_audit_ch09.sql` vérifie un état attendu de 12 lignes ; ne changer les seuils qu’après documenter le jeu de test retenu.

**Important :** les nombres attendus concernent le **CSV de base** (12 données) ; les tables de ce package doivent avoir été vidées au début de l'exécution. Aucune exécution SSIS réelle n'a été réalisée ici : confronte ces résultats aux tiens.

[[Atelier 09-06 - Auditer le chargement et la variante|Revoir l'atelier]] · [[Chapitre 09 - Conditional Split et règles métier|Retour au cours]]
