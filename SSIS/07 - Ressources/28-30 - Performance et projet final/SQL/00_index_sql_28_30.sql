/* ORDRE DES SCRIPTS DU LOT 28–30 — LAB SSIS_Lab uniquement.
00_28_diagnostic_lecture.sql : lecture du laboratoire.
01_28_preparer_benchmark.sql : création des objets DW28 (écriture DDL).
02_28_reset_benchmark.sql : vide UNIQUEMENT DW28_BenchLignes ; à faire AVANT chaque essai.
03_28_controles_lecture.sql : vérifie les 21 000 observations synthétiques.
04_28_procedure_mesure.sql : crée la procédure qui journalise tes mesures réelles.
05_29_droits_lecture.sql : vérifie le principal courant sans modifier les droits.
06_30_vue_analyse.sql : crée une vue de lecture DW30 (DDL).
07_30_analyses_lecture.sql : analyses en lecture seule.
08_30_recette_lecture.sql : contrôles finaux en lecture seule.
09_30_enregistrer_recette.sql : crée une table de test dont les résultats sont saisis uniquement après exécution.
10_30_controle_source_lecture.sql : diagnostic de source en lecture seule.
Scripts requis des chapitres 25–27 : voir le corrigé du Projet 05.
*/
