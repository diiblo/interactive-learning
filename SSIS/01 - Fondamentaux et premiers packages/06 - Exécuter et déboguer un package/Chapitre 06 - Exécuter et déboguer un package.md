# Chapitre 06 — Exécuter et déboguer un package

> **Situation :** ton package fonctionne chez toi, puis échoue lorsqu'on déplace le CSV ou qu'une colonne change. Au lieu de modifier le package au hasard, il faut déterminer **où** et **pourquoi** l'échec se produit.

## Objectif observable

Exécuter `CH05_ChargerTaux.dtsx` dans Visual Studio, lire ses messages, observer les lignes avec un **Data Viewer**, placer un **breakpoint**, provoquer une panne contrôlée et produire un court compte rendu fondé sur des preuves.

## 1. Exécuter proprement

1. Ferme SSMS après sauvegarde de tes requêtes ; ouvre ton projet SSIS dans Visual Studio/SSDT.
2. Sélectionne `CH05_ChargerTaux.dtsx` comme package à lancer (clic droit → **Execute Package**, ou exécute le projet en t'assurant que c'est le bon package de démarrage).
3. Observe les couleurs d'exécution des tâches et l'onglet **Progress / Execution Results** selon l'interface et la version.
4. Cherche le nombre de lignes parcourant le Data Flow, puis vérifie **les données en base** (`SELECT COUNT(*)`).
5. Conserve les messages utiles : composant, gravité, description, chemin/connexion, code erreur éventuel, heure.

**Signe de réussite :** tout le traitement prévu s'est exécuté et le contrôle SQL final réussit. La seule couleur verte du designer ne suffit pas.

## 2. Comprendre les catégories d'erreurs

| Famille | Symptôme courant | Hypothèse à vérifier |
|---|---|---|
| Fichier | accès refusé / fichier introuvable | chemin, droits, partage réseau |
| Connexion | « login failed » / serveur introuvable | serveur, instance, compte, base ciblée |
| Métadonnées | colonne inexistante / troncature | délimiteur, largeur, mapping |
| Qualité de données | nombre incorrect / valeur invalide | entrée, contrôle SQL, format |
| Ordonnancement | contrôle exécuté trop tôt | flèches et contraintes de précédence |

Ne pas confondre **erreur de conception** (mauvais mapping) et **erreur d'environnement** (fichier absent sur une autre machine). Les chemins absolus `C:\...` sont pratiques au laboratoire mais devront être paramétrés ensuite.

## 3. Voir les lignes avec Data Viewer (10 min)

1. Ouvre l'onglet **Data Flow** du package.
2. Sur le chemin **bleu** entre `Flat File Source` et `OLE DB Destination`, active un **Data Viewer** (menu contextuel du chemin selon la version du designer).
3. Relance le package. À l'arrêt sur la visionneuse, vérifie que la grille contient les colonnes `AverageRate`, `CurrencyID`, `CurrencyDate`, `EndOfDayRate` et les lignes du CSV.
4. Continue le traitement à partir de la visionneuse ; compare avec la table SQL.

Le **Data Viewer** montre le contenu du pipeline **avant** l'écriture en base. Si les données sont correctes dans la visionneuse mais pas en destination, la connexion/destination/mappage mérite d'être examinée. Le Data Viewer est un outil de **développement**, pas un journal d'exécution déployé.

## 4. Arrêter l'exécution avec un breakpoint (10 min)

Dans **Control Flow**, sur la tâche `DFT_ImporterTaux` ou `SQL_VerifierVolume`, ouvre **Edit Breakpoints** / **Set Breakpoints** (intitulé dépendant de la version). Active la condition **OnPreExecute** (la tâche va démarrer). Relance : le débogueur doit s'interrompre avant la tâche concernée. Examine quelle tâche est sélectionnée, puis reprends l'exécution.

**Différence :** le Data Viewer inspecte **les lignes qui circulent** ; le breakpoint interrompt l'exécution **à un événement précis**. N'utilise pas un breakpoint pour vérifier un calcul de volume final : le contrôle SQL donne une preuve plus solide.

## 5. Provoquer puis réparer une panne (15 min)

1. Note le vrai chemin du fichier puis remplace temporairement `CM_CSV_Taux` par un **chemin inexistant** (par exemple `C:\SSIS-Lab\absent.csv`).
2. Lance le package. Selon les propriétés de validation et l’étape de chargement, l’erreur peut apparaître en **validation** ou pendant l’exécution. Observe le **premier message explicatif**, pas seulement le dernier échec en cascade.
3. Note le nom du composant et le chemin attendu. Rétablis le bon chemin et relance.
4. Contrôle que la table contient 8 lignes après récupération. Si `TRUNCATE` avait été exécuté, la base peut avoir été vidée pendant l'échec : ne considère pas l'état SQL comme fiable sans vérification.

Ne publie pas de mots de passe, chaînes de connexion contenant des secrets ou données métiers dans ton rapport.

## 6. Établir un rapport d'exécution

| Élément | Ce qu'il faut écrire |
|---|---|
| Package et date | nom du `.dtsx` et date du test |
| Entrée | nom du fichier, nombre prévu de lignes |
| Chaîne de tâches | vider → charger → contrôler → journaliser |
| Exécution nominale | résultat des tâches, `COUNT(*) = 8`, `JournalExecution` |
| Incident simulé | modification effectuée, premier message pertinent |
| Cause et correction | path inexistant → restaurer `CM_CSV_Taux` |
| Régression | nouveau lancement, `COUNT(*) = 8` |

**Limite :** `SSISDB` (catalogue de déploiement) et la journalisation de production seront traités plus tard ; ce chapitre se limite à l'exécution et au diagnostic dans Visual Studio.

## 7. Exercices

[[Atelier 06-01 - Lire une exécution]] · [[Atelier 06-02 - Afficher un Data Viewer]] · [[Atelier 06-03 - Utiliser un point d’arrêt]] · [[Atelier 06-04 - Diagnostiquer un fichier absent]] · [[Atelier 06-05 - Identifier une erreur de colonnes]] · [[Atelier 06-06 - Constituer le dossier de preuve]]

**Critère de validation :** package corrigé et réexécuté, 8 lignes en staging, diagnostic circonstancié et capture/notes explicatives d'un Data Viewer et d'un breakpoint.

[[Chapitre 05 - Organiser les traitements|← Précédent]] · [[Projet 01 - Importer les données de devises Microsoft|Projet de fin de partie →]]
