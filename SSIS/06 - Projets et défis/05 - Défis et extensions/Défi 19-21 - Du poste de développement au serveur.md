---
title: "Défi 19-21 - Du poste de développement au serveur"
formation: SSIS
suivi_parcours: ssis-v3
type: defi
tags: [ssis, defi]
---

# Défi 19–21 — Du poste de développement au serveur

**Objectif :** démontrer la différence entre « package bien conçu », « incident observable » et « projet exploitable sur serveur ».

1. Finalise le [[Projet 03 - Import automatisé multi-fichiers]] et relève **21** lignes en SQL, **3** archives et un `ExecutionId` partagé.
2. Dans une **copie de test**, provoque une erreur `Ligne=X`, journalise-la avec `OnError` ciblé (chapitre 20) et conserve l'état d'échec réel.
3. Sur **une instance de test équipée de SSIS**, compile en `.ispac`, déploie dans `SSISDB/SSIS_Formation/SSIS_Cursus` et consulte un rapport (chapitre 21).
4. Rédige un compte rendu en trois sections : **preuves SQL**, **erreur diagnostiquée**, **état de déploiement/exécution**. Si la machine ne dispose pas de SSISDB, note cette limitation au lieu de cocher l'étape comme terminée.

**Réussite :** chaque section est accompagnée d'une preuve que tu as réellement produite (capture, rapport, SQL, fichiers). Ne pas inventer de captures ni de statuts.

[[Chapitre 19 - Exécuter des opérations avancées|Index]] · [[Tableau de bord|Suivi]].
