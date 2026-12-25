# Chapitre 05 — Organiser les traitements

> **Situation :** le chargement du chapitre 04 fonctionne, mais à chaque exécution il duplique les données. Il faut d'abord nettoyer la table, puis lancer l'import, puis contrôler le volume. Et prévoir ce qui se passe si une étape échoue.

## Objectif observable

Créer `CH05_ChargerTaux.dtsx` qui suit la séquence **Vider → Charger → Contrôler**, avec des contraintes de précédence (Success/Failure) et une trace de succès ou d’échec consultable dans SQL Server.

## 1. Flux de contrôle ≠ flux de données

Le **Control Flow** définit *quelles tâches s’exécutent et à quelles conditions*. Un **Data Flow** transporte et modifie *des lignes*. Exemple : `Execute SQL Task` lance une instruction SQL mais ne lit pas un CSV ligne par ligne. `Data Flow Task` porte, lui, notre import réalisé au chapitre précédent.

```text
[SQL : vider la table] --Success--> [Data Flow : charger 8 lignes]
                                              |
                                           Success
                                              v
                                     [SQL : vérifier 8 lignes]
```

Un lien vert signifie « exécuter la suivante si la précédente réussit » ; **rouge** = Failure (échec) ; **bleu** = Completion (fin, quel que soit le résultat). Attention : une flèche rouge n'est pas un chemin de **lignes rejetées** ; c'est une contrainte de **contrôle**.

## 2. Préparer un chargement rejouable (15 min)

1. **Duplique** le package du chapitre 04, ou crée un nouveau package et recopie seulement son Data Flow. N'endommage pas le package de démonstration initial.
2. Ajoute une **Execute SQL Task** dans Control Flow : `SQL_ViderStaging`.
3. Paramètre une connexion OLE DB vers `SSIS_Lab` ; `SQLSourceType = Direct input` ; requête :

```sql
TRUNCATE TABLE dbo.TauxChangeBruts;
```

4. Connecte `SQL_ViderStaging` vers `DFT_ImporterTaux` avec la flèche **Success** (verte). Le vidage ne doit être effectué que dans la base d'entraînement !
5. Exécute le package **deux fois** ; si les deux exécutions se terminent correctement, la table comporte **8 lignes après chaque exécution** (plus précisément, 8 après chaque chargement réussi).

### Pourquoi TRUNCATE et pas DELETE ?

Ici, on veut simplement **vider intégralement** une table de réception conçue pour être reconstruite. `TRUNCATE TABLE` est adapté à ce cas sous réserve de ses contraintes (droits, clés étrangères, etc.) ; `DELETE FROM` permet au contraire d'appliquer un `WHERE` et d'utiliser une autre logique de suppression. Ne jamais écrire un `TRUNCATE` sur une table métier réelle sans autorisation.

**Limite importante :** « vider puis charger » n'est pas une solution transactionnelle universelle. Si le chargement échoue après le vidage, la table reste vide ou partielle. Les stratégies robustes de staging, transactions et reprise viendront plus tard.

## 3. Ajouter un contrôle SQL (15 min)

1. Ajoute une seconde **Execute SQL Task** : `SQL_VerifierVolume`.
2. Lien vert depuis le Data Flow. `ResultSet = None`, connexion `SSIS_Lab`, instruction :

```sql
IF (SELECT COUNT(*) FROM dbo.TauxChangeBruts) <> 8
    THROW 50001, N'Volume inattendu dans la table staging.', 1;
```

3. Exécute et observe. Dans le cas nominal, le contrôle réussit. Si tu charges volontairement un fichier incomplet sans changer le chiffre attendu, il échoue (le package peut échouer selon la configuration).

### Différence entre validation et exécution

La **validation** prépare et vérifie des propriétés ou métadonnées avant l'exécution ; un contrôle `COUNT(*)` vérifie des **données produites**. Les deux sont nécessaires : un package peut être correctement configuré et pourtant charger un jeu de données inattendu.

## 4. Brancher une réponse à l’échec (15 min)

Ajoute une Execute SQL Task `SQL_JournalErreur` avec la requête ci-dessous et une contrainte **Failure** (rouge) depuis `SQL_VerifierVolume` :

```sql
INSERT dbo.JournalExecution (Etape, Statut, Detail)
VALUES ('SQL_VerifierVolume', 'ECHEC', N'Le controle du volume a echoue.');
```

Pour matérialiser un succès, crée `SQL_JournalSucces` et relie-la à `SQL_VerifierVolume` via une flèche **Success** :

```sql
INSERT dbo.JournalExecution (Etape, Statut, Detail)
VALUES ('SQL_VerifierVolume', 'OK', N'Le lot contient 8 lignes.');
```

Le journal en base **n'est pas** le mécanisme complet de logging SSIS : c'est une trace pédagogique explicitement insérée par nos tâches. La branche d'erreur ne remplace pas le diagnostic de la cause, ne répare pas un import partiel et ne garantit pas qu’un package soit marqué « réussite ».

## 5. Ranger avec un conteneur de séquence (10 min)

Utilise **Sequence Container** pour grouper `SQL_ViderStaging`, `DFT_ImporterTaux` et `SQL_VerifierVolume`. Les flèches internes gardent leur sens. Évite de placer dedans `SQL_JournalErreur` reliée à un lien venant de l’extérieur sans vérifier la portée du conteneur ; pour cet exercice, place le journal **dans le même conteneur** que la tâche qu'il suit ou laisse tous les composants au niveau du package.

Un conteneur sert à organiser et piloter un bloc, et pourra porter des paramètres ou des propriétés spécifiques. Il ne remplace pas les contraintes de précédence entre tâches.

## 6. Diagramme cible et preuve

```text
[SQL_ViderStaging] ---vert---> [DFT_ImporterTaux] ---vert---> [SQL_VerifierVolume]
                                                              |           |
                                                           vert           rouge
                                                              v           v
                                                        [Journal OK] [Journal ECHEC]
```

Après une exécution réussie, `SELECT COUNT(*) FROM SSIS_Lab.dbo.TauxChangeBruts` retourne 8 et une ligne `Statut='OK'` est créée dans `dbo.JournalExecution`. Une exécution volontairement fautive permet de vérifier le branchement `ECHEC` (attention à ne pas confondre journal et statut global du package).

## 7. Exercices

[[Atelier 05-01 - Vider avant de charger]] · [[Atelier 05-02 - Ordonner les tâches]] · [[Atelier 05-03 - Contrôler le nombre de lignes]] · [[Atelier 05-04 - Observer la branche rouge]] · [[Atelier 05-05 - Journaliser le résultat]] · [[Atelier 05-06 - Regrouper un traitement]]

**Critère de validation :** deux exécutions successives n'accumulent pas de doublons (8 lignes), et tu sais démontrer la différence entre Success, Failure et Completion.

[[Chapitre 04 - Importer ses premières données|← Précédent]] · [[Chapitre 06 - Exécuter et déboguer un package|Suivant →]]
