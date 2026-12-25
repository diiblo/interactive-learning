# Guide du laboratoire SSIS — Lot 1

[[00 - Accueil|Accueil]] · [[00 - Sommaire des fondamentaux|Sommaire]]

## Ce qui est fourni

| Ressource | But | Effet sur les données |
|---|---|---|
| `00_Diagnostic_Instance.sql` | Identifier l'instance et l'existence de la base DW | **Lecture seule** |
| `01_Verifier_AdventureWorksDW2025.sql` | Vérifier les tables de devises/date et quelques données | **Lecture seule** |
| `02_Controle_Schemas_SSIS.sql` | Afficher les métadonnées de tables utiles pour le futur ETL | **Lecture seule** |
| `Sources et références.md` | Où retrouver les téléchargements officiels | Aucun |

**Important :** le ZIP ne contient **pas** de sauvegarde `.bak` ni de fichier de tutoriel Microsoft. Tu les récupères depuis les liens officiels. Il ne contient pas non plus de faux fichiers `.dtproj` ou `.dtsx` : ils doivent être créés dans le véritable concepteur pour assurer leur compatibilité avec l'extension installée.

## Ordre d'utilisation

1. Installer SQL Server et SSMS (chapitre 02) ; se connecter à l'instance de travail.
2. Dans SSMS, ouvrir `00_Diagnostic_Instance.sql` ; l'exécuter. Il vérifie notamment la présence de la base DW et **ne restaure rien**.
3. Si AdventureWorksDW2025 manque, télécharger la sauvegarde Microsoft officielle et la restaurer via SSMS, après contrôle des chemins ; relancer le diagnostic.
4. Ouvrir puis exécuter `01_Verifier_AdventureWorksDW2025.sql` : nécessite que la base existe, sinon `USE` échouera, ce qui est une information de diagnostic et non une raison de créer des tables au hasard.
5. Ouvrir `02_Controle_Schemas_SSIS.sql` pour prendre connaissance des colonnes avant le premier pipeline (chapitre 04).
6. Dans Visual Studio, créer **son propre projet SSIS** (chapitre 03) et vérifier que ses fichiers sont persistants.

## Chemins locaux

Un emplacement type sur un poste Windows est `C:\SSIS-Lab\Sources\Microsoft`. Ce n'est **pas une obligation technique** ni le chemin imposé par Microsoft ; inscris le chemin réel de ta machine et ne partage pas les informations d'authentification.

## Diagnostic rapide

- Si SSMS se connecte mais `AdventureWorksDW2025` manque : restaurer la bonne sauvegarde **DW** sur la bonne instance.
- Si Visual Studio ne propose pas SSIS Projects : vérifier l'extension, pas seulement le moteur SQL.
- Si la connexion échoue dans SSIS mais marche dans SSMS : vérifier le fournisseur OLE DB, la version, le mode d'authentification et les paramètres d'instance.
- Si une requête manque une table : vérifier le nom de base, le schéma (`dbo`) et la sauvegarde restaurée.
