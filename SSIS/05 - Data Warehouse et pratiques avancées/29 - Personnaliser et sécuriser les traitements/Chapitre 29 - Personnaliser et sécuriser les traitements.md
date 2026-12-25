---
title: "Chapitre 29 - Personnaliser et sécuriser les traitements"
formation: SSIS
suivi_parcours: ssis-v3
type: cours
tags: [ssis, cours, chapitre-29]
---


# Chapitre 29 — Personnaliser et sécuriser les traitements

**Partie V — Data Warehouse et pratiques avancées** · **Durée indicative :** 3 h + 6 ateliers · **Prérequis :** [[Chapitre 15 - Paramétrer les projets et les packages]], [[Chapitre 22 - Configurer les environnements SSISDB]] et [[Chapitre 28 - Optimiser les performances SSIS]].

## Situation professionnelle

Le pipeline fonctionne dans les environnements LAB et RECETTE. En exploitation, un compte de service accède aux CSV, SSISDB et `SSIS_Lab`. L'équipe doit personnaliser le lancement **sans exposer mots de passe, chemins non autorisés ou logs sensibles**.

**Livrable :** une matrice de paramètres, une configuration SSISDB sensible, une revue des droits, un Script Task qui ne lit que des CSV admis, et une fiche d'incident non sensible. Aucun secret réel ne doit apparaître dans les fichiers de cours, dans Git ou dans les captures.

## 1. Classer les paramètres avant de coder (20 min)

| Paramètre | Exemple LAB | Sensible ? | Où le configurer |
|---|---|---|---|
| `pDossierEntree` | `C:\SSIS-Lab\28-30\Entree` | Non | Environnement / projet |
| `pDossierArchive` | `C:\SSIS-Lab\28-30\Archive` | Non | Environnement / projet |
| `pServeurSQL` | Instance locale de laboratoire | Non en soi | Environnement / projet |
| Identifiants/jetons | **Jamais d'exemple réel** | Oui | Stockage protégé / paramètre sensible |
| `pSeuilRejets` | `0` sur le lot de référence | Non | Projet / package |
| `pProfilChargement` | `LAB` | Non | Environnement |

Le caractère « sensible » ne se déduit pas du seul nom de paramètre. Même un chemin peut contenir une information confidentielle ; évite de journaliser inutilement la configuration complète.

## 2. Comprendre la protection des packages (20 min)

Dans SSDT, inspecte **ProtectionLevel**. `DontSaveSensitive` évite d'enregistrer les propriétés sensibles dans le package ; cela ne **crée pas** un fournisseur de secrets. Les valeurs sensibles doivent alors être fournies de manière protégée au moment de l'exécution. `EncryptSensitiveWithUserKey` dépend du profil Windows de l'auteur et provoque fréquemment des difficultés de déplacement de packages entre comptes. Ne modifie pas `ProtectionLevel` sur une version de production sans revue de déploiement.

En mode **Project Deployment**, SSISDB protège les données des packages côté catalogue ; les paramètres d'environnement peuvent être marqués **Sensitive**. Pour un déploiement réel, utilise une identité de service et des autorisations adaptées, plutôt que de diffuser des fichiers de connexion et mots de passe dans le dépôt.

**Manipulation :** clone le package de laboratoire, règle `ProtectionLevel=DontSaveSensitive`, remplace une éventuelle valeur sensible par un paramètre sensible fourni au lancement, exécute en labo. Vérifie que les valeurs ne sont pas imprimées par l'Expression Task, Script Task ou journal de diagnostic.

## 3. Brancher les environnements sans redéployer (25 min)

1. Dans SSMS, ouvre **Integration Services Catalogs → SSISDB → ton dossier de laboratoire → Environments**.
2. Crée/emploie LAB et RECETTE ; ajoute les paramètres non sensibles (`pDossierEntree`, etc.) et, pour une démonstration **sans vrai secret**, une variable sensible de test que tu définis toi-même sur ton instance.
3. Dans **Configure** du projet déployé, ajoute une référence d'environnement, puis lie la propriété du projet ou du package à la variable.
4. Exécute dans LAB, puis RECETTE en choisissant l'environnement. Compare uniquement les chemins/identifiants non sensibles ; ne capture **jamais** la valeur du secret.
5. Reviens à LAB, puis vérifie que le package et son `.ispac` n'ont pas été modifiés.

**Point subtil :** la sensibilité masque les valeurs dans plusieurs vues et écrans ; elle ne corrige pas un Script Task qui décide volontairement de les écrire dans un fichier journal.

## 4. Réduire les permissions (20 min)

La séparation des responsabilités limite les dégâts : compte de conception, compte d'exécution, lecteur de journaux et administrateur ne doivent pas tous partager un rôle très privilégié. SSISDB dispose d'un modèle de permissions ; `ssis_admin` octroie des droits étendus et ne doit pas être utilisé par défaut comme raccourci.

Exécute `05_29_droits_lecture.sql` : ce script affiche **tes** informations de connexion au laboratoire et quelques permissions effectives, sans créer d'utilisateur, de login ou de rôle. Rédige ta **matrice d'autorisations** : lecture répertoire Entrée, écriture Archive, lecture des tables référentielles, écriture staging/cible via procédure ciblée, lecture des rapports. En production, ces droits doivent être définis par l'équipe responsable du serveur.

## 5. Sécuriser la lecture des fichiers dans un Script Task (30 min)

Une simple vérification `EndsWith(".csv")` n'est pas suffisante pour valider un chemin fourni par un utilisateur. Il faut : résoudre le chemin absolu, exiger qu'il reste **sous le répertoire approuvé**, vérifier une liste de noms acceptés, rejeter un chemin hors dossier, tester l'existence, et ne pas suivre silencieusement une redirection vers un emplacement non autorisé.

Le fichier `07 - Ressources/28-30 - Performance et projet final/Code/VerifierFichierCsv.cs` contient une méthode de démonstration à intégrer dans **le Script Task du chapitre 19**. Cette méthode couvre l'extension, le nom et les chemins simples ; **elle ne garantit pas la sécurité contre les liens symboliques / reparse points ou les courses TOCTOU**. Pour un système exposé à des utilisateurs non fiables, ajouter des contrôles au niveau du stockage, de la configuration système et des permissions OS. Ne confonds pas validation de chemin et sandbox.

Utilise `07 - Ressources/28-30 - Performance et projet final/CSV/Tests/README - Tests de sécurité.md` pour tester un fichier valide, un nom non conforme et une entrée `..` en contexte isolé. Refuser une entrée invalide est un **résultat de test réussi**.

## 6. Journaux et incidents sans fuite (20 min)

Le journal utile contient l'identifiant d'exécution, l'étape, une catégorie d'erreur, le nombre de lignes traitées et un horodatage. Il **ne** contient **pas** de chaîne de connexion avec mot de passe, de jeton, ni d'extraits d'identifiants personnels. Un message d'erreur de bibliothèque peut inclure un chemin ou une valeur : pense à le filtrer avant publication auprès d'un autre service.

Complète `07 - Ressources/28-30 - Performance et projet final/Modeles/Fiche_securite_29.md` : pour trois incidents simulés, renseigne impact, statut, correction et preuve sans secret. Conserve les traces originales uniquement dans un stockage administré et autorisé.

## 7. Pièges à éviter

- `ProtectionLevel=DontSaveSensitive` **ne suffit pas** si le développeur écrit des secrets en dur dans le code.
- Une variable d'environnement SSISDB marquée Sensitive ne supprime pas les risques liés aux fichiers journaux.
- Un dossier accessible au compte de service ne signifie pas qu'un sous-chemin est autorisé pour le flux métier.
- Les chemins absolus doivent être évalués **sur la machine où s'exécute SSIS**, pas seulement sur le poste du développeur.
- Les privilèges `sysadmin` ne sont pas un contournement acceptable des problèmes de permissions.

**Ateliers :** [[Atelier 29-01 - Recenser les données sensibles]] · [[Atelier 29-02 - Tester le ProtectionLevel]] · [[Atelier 29-03 - Paramétrer un secret dans SSISDB]] · [[Atelier 29-04 - Auditer les droits effectifs]] · [[Atelier 29-05 - Sécuriser le traitement des chemins]] · [[Atelier 29-06 - Tester un incident sans divulgation]].

**Références :** [Microsoft Learn — Access Control for Sensitive Data in Packages](https://learn.microsoft.com/en-us/sql/integration-services/security/access-control-for-sensitive-data-in-packages?view=sql-server-ver17), [Rôles SSISDB](https://learn.microsoft.com/fr-fr/sql/integration-services/security/integration-services-roles-ssis-service?view=sql-server-ver17).

**Suite :** [[Chapitre 30 - Concevoir une solution ETL complète]].
