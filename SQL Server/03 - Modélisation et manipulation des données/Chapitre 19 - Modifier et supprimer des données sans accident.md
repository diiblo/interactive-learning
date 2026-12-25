---
title: "Chapitre 19 — Modifier et supprimer des données sans accident"
type: chapitre
parcours: sql-server-lbd
partie: 3
ordre: 19
obligatoire: true
tags: [sql-server, modelisation, laboratoire, dml]
---

# Chapitre 19 — Modifier et supprimer des données sans accident

> [!info] Navigation
> [[Chapitre 18 - Insérer des données de manière fiable|← Chapitre 18]] · [[00 - Sommaire de la modélisation et des manipulations|Sommaire de la partie 3]] · [[01 - Tableau de bord|Progression]] · [[Chapitre 20 - Faire évoluer le schéma et créer des vues|Chapitre 20 →]]

**Mission métier :** corriger les informations d'un catalogue, supprimer uniquement des données de test devenues inutiles et être capable de montrer exactement quelles lignes ont été modifiées.

**Prérequis :** chapitres 16–18 (schéma, contraintes, `INSERT`, clés métier), `WHERE` (04), jointures (09), `EXISTS` (11). Nous ne supposons **pas** que les transactions soient maîtrisées : elles seront étudiées au chapitre 21.

**Compétences :** préparer un changement par `SELECT`, exécuter `UPDATE` et `DELETE` avec un filtre explicite, utiliser `OUTPUT DELETED/INSERTED`, comprendre les erreurs de clés étrangères, distinguer suppression physique et désactivation logique, et vérifier le résultat avec une recette courte.

> [!danger] Séparer l'entraînement et les données à préserver
> Les scripts de modification s'exécutent **exclusivement dans `LBD_GestionCommerciale`**. Le script `37 - Bac a sable UPDATE DELETE.sql` crée puis **réinitialise uniquement** deux tables dédiées `dbo.Ex19_Produit` et `dbo.Ex19_Reservation`. **Il efface les essais précédents dans ces deux tables.** Ne le lance pas si tu souhaites conserver ton propre travail dans ces tables. AdventureWorks2025 n'est jamais une cible d'écriture.

## 1. Toute modification commence par une sélection

Une requête de lecture ne change pas les données : tu peux la vérifier, comparer son résultat avec la demande métier puis seulement préparer une écriture. Voici une opération de correction d'un prix sur une **copie de laboratoire**.

```sql
USE [LBD_GestionCommerciale];

-- 1 : repérer précisément la ligne.
SELECT ProduitID, Reference, PrixCatalogue
FROM dbo.Ex19_Produit
WHERE Reference = N'CLAV-001';

-- 2 : ne modifier que cette référence.
UPDATE dbo.Ex19_Produit
SET PrixCatalogue = 41.90
WHERE Reference = N'CLAV-001';

-- 3 : relire pour constater le résultat.
SELECT Reference, PrixCatalogue
FROM dbo.Ex19_Produit
WHERE Reference = N'CLAV-001';
```

La structure de `UPDATE` se lit : **table cible**, `SET` (valeur à remplacer), `WHERE` (lignes sélectionnées). Ce sont trois décisions indépendantes. **Sans `WHERE`, toutes les lignes de la table seraient concernées**. Une requête techniquement valide peut donc être catastrophique si son périmètre est faux.

Le jeu initial `Ex19_Produit` contient quatre références : `CLAV-001` (39,90), `SOUR-002` (19,50), `ECR-003` (149,00), `CASQ-004` (59,00). Les `ProduitID` sont volontairement fixés à 101–104 **seulement dans ce bac à sable**. Les identifiants de `dbo.Produit` issus du chapitre 18 ne sont pas garantis et ne doivent pas être devinés.

## 2. `SET` peut utiliser l'ancienne valeur

```sql
UPDATE dbo.Ex19_Produit
SET PrixCatalogue = PrixCatalogue + 2.00
WHERE Reference = N'SOUR-002';
```

Le calcul part de la valeur **actuelle** : si tu exécutes l'instruction deux fois, la hausse est appliquée deux fois. En revanche, l'affectation `SET PrixCatalogue = 21.50` vise une valeur stable. Cette différence est essentielle lorsqu'un script doit être relancé. Pour retrouver la situation initiale des ateliers, exécute à nouveau le script `37` en ayant conscience de son effet de réinitialisation.

Tu peux modifier plusieurs colonnes sur les mêmes lignes :

```sql
UPDATE dbo.Ex19_Produit
SET PrixCatalogue = 59.00,
    Actif = 0
WHERE Reference = N'CASQ-004';
```

Une **désactivation logique** (`Actif` à zéro) conserve la ligne et ses références ; elle est souvent préférable à une suppression définitive. Mais elle ne suffit pas à elle seule à empêcher une autre table ou une application d'utiliser encore le produit : il faut un contrôle métier approprié.

## 3. Prouver la modification avec `OUTPUT`

SQL Server permet de récupérer les valeurs avant et après une modification, sans écrire deux requêtes distinctes :

```sql
UPDATE dbo.Ex19_Produit
SET PrixCatalogue = 42.00
OUTPUT DELETED.Reference,
       DELETED.PrixCatalogue AS Avant,
       INSERTED.PrixCatalogue AS Apres
WHERE Reference = N'CLAV-001';
```

Dans un `UPDATE`, la pseudo-table `DELETED` expose les anciennes valeurs, `INSERTED` les nouvelles. **Elles ne sont pas des tables à créer.** Le résultat `OUTPUT` d'un essai réussi n'est pas, à lui seul, un journal permanent ; la journalisation durable sera un sujet de pratique professionnelle. Si une instruction finit en erreur, il ne faut pas interpréter son éventuel flux `OUTPUT` comme une preuve de validation.

L'usage de `@@ROWCOUNT` après l'écriture est possible, mais c'est une valeur spéciale du moteur : **elle doit être lue immédiatement après l'instruction concernée**, avant une nouvelle instruction susceptible de la remplacer. Dans ce chapitre, tu vérifies surtout le nombre de lignes par une requête `SELECT` ciblée.

## 4. Supprimer physiquement avec `DELETE`

`DELETE FROM dbo.Ex19_Produit WHERE Reference = N'CASQ-004';` supprime définitivement la ligne visée (en l'absence d'une transaction englobante). Le résultat n'est pas le même que `UPDATE ... SET Actif = 0` : après `DELETE`, la ligne n'existe plus dans cette table.

```sql
SELECT Reference FROM dbo.Ex19_Produit
WHERE Reference = N'CASQ-004';

DELETE FROM dbo.Ex19_Produit
OUTPUT DELETED.Reference AS ReferenceSupprimee
WHERE Reference = N'CASQ-004';

SELECT Reference FROM dbo.Ex19_Produit
WHERE Reference = N'CASQ-004';
```

Un produit peut toutefois être référencé par une réservation. La table `Ex19_Reservation` a une clé étrangère vers `Ex19_Produit`. Au départ, elle référence le produit 101. Une tentative de suppression de ce produit parent peut être **refusée** pour préserver l'intégrité. Ce refus n'est pas un bug de SQL Server : la contrainte exécute la règle que nous avons donnée au schéma.

> [!warning] Comprendre avant de supprimer les enfants
> Avec les contraintes de ce laboratoire, il faudrait supprimer d'abord les réservations concernées puis le produit. Cela **ne signifie pas** qu'on doit systématiquement supprimer des commandes historiques pour pouvoir effacer un produit : une solution métier peut désactiver le produit, conserver l'historique ou utiliser une politique d'archivage approuvée.

## 5. Mettre à jour depuis une autre table : `UPDATE ... FROM`

Une correction de masse peut être fondée sur une table de références. Dans SQL Server :

```sql
-- Exemple de mise à jour contrôlée par une sous-requête.
UPDATE p
SET p.Actif = 0
FROM dbo.Ex19_Produit AS p
WHERE p.Reference IN (N'CASQ-004', N'ECR-003');
```

La syntaxe `UPDATE p FROM dbo.Ex19_Produit AS p` cible explicitement l'alias `p`. Quand un `UPDATE ... FROM` comporte des jointures, **la correspondance doit donner une seule valeur source non ambiguë par ligne cible**. Si plusieurs lignes source proposent des prix différents pour un même produit, il faut résoudre le conflit avant d'écrire. Les exercices de ce chapitre utilisent des clés métier `UNIQUE` pour éviter cette incertitude.

## 6. La stratégie en trois temps

**Avant :** sélectionne la cible, contrôle la base active, compte et examine les lignes. **Pendant :** effectue l'opération la plus étroite possible, idéalement sur une table réservée aux tests. **Après :** vérifie les données attendues et les liens, puis documente ce qui a changé.

À partir du chapitre 21, tu ajouteras la possibilité de **tout annuler avant validation** avec une transaction. Jusqu'à ce chapitre, les exemples d'écriture sont confinés à des tables de test réinitialisables.

## 7. Atelier guidé : une correction et une suppression vérifiables

1. Exécute les scripts `31`, `32`, `33` si nécessaire, puis **le script `37`**, en lisant son avertissement de réinitialisation.
2. Dans SSMS, vérifie quatre produits et une réservation dans `Ex19_*`.
3. Écris un `SELECT` qui isole une référence métier.
4. Applique le `UPDATE` puis relis les valeurs. Évite les répétitions accidentelles.
5. Supprime un produit **non référencé** et vérifie qu'il a disparu ; garde le produit lié à une réservation.

**Règle de validation :** un atelier n'est terminé que si tu peux dire quelle ligne a changé, quelle ligne n'a pas changé et quelle requête le prouve.

## 8. Exercices progressifs
> [!question]- Atelier 19.1 — Préparer une modification de prix
> **Mission.** Sans écrire de données, affiche référence et prix de `SOUR-002` ainsi que les deux autres références `CLAV-001` et `ECR-003` pour contrôler le périmètre.
>
> **Résultat et contrôles.** Le jeu initial donne exactement trois lignes ; le prix de `SOUR-002` est 19,50. Aucun prix ne change.
>
> > [!tip]- Indice
> > Utilise `WHERE Reference IN (...)` et `ORDER BY Reference`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > SELECT Reference, PrixCatalogue
> > FROM dbo.Ex19_Produit
> > WHERE Reference IN (N'SOUR-002', N'CLAV-001', N'ECR-003')
> > ORDER BY Reference;
> > ```
> >
> > Cette requête ne fait qu’une lecture. Elle établit une **photographie avant**. Si tu obtiens moins de trois lignes, réinitialise uniquement le bac `Ex19_*` avec `37` avant de continuer.

> [!question]- Atelier 19.2 — Appliquer une valeur absolue
> **Mission.** Après remise à zéro par le script `37`, remplace le prix catalogue du clavier par 44,90. Vérifie la référence ciblée.
>
> **Résultat et contrôles.** `CLAV-001` vaut 44,90 ; les trois autres produits gardent leurs valeurs initiales.
>
> > [!tip]- Indice
> > `UPDATE` avec une affectation constante, pas une addition. Le filtre porte sur la clé métier unique.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > UPDATE dbo.Ex19_Produit
> > SET PrixCatalogue = 44.90
> > WHERE Reference = N'CLAV-001';
> > SELECT Reference, PrixCatalogue
> > FROM dbo.Ex19_Produit
> > ORDER BY Reference;
> > ```
> >
> > Une valeur fixe est réappliquable sans hausse cumulative. On vérifie toutes les lignes, pas uniquement le clavier, pour déceler un éventuel oubli du filtre.

> [!question]- Atelier 19.3 — Calculer une hausse relative
> **Mission.** Sur le jeu remis à zéro, augmente le prix de la souris de 10 % et affiche le prix obtenu.
>
> **Résultat et contrôles.** Le résultat est 21,45 au premier passage (19,50 × 1,10) ; un second passage donnerait une autre valeur.
>
> > [!tip]- Indice
> > `SET PrixCatalogue = PrixCatalogue * 1.10`. Une valeur calculée dépend de l’état initial.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > UPDATE dbo.Ex19_Produit
> > SET PrixCatalogue = PrixCatalogue * 1.10
> > WHERE Reference = N'SOUR-002';
> > SELECT Reference, PrixCatalogue
> > FROM dbo.Ex19_Produit
> > WHERE Reference = N'SOUR-002';
> > ```
> >
> > Le type `decimal(10,2)` conserve ici 21,45. Cette instruction **n’est pas idempotente** : relancer le script `37` avant le test évite de compter une hausse déjà appliquée.

> [!question]- Atelier 19.4 — Comparer avant et après avec OUTPUT
> **Mission.** Sur la copie réinitialisée, mets le prix de l’écran à 155,00 en renvoyant l’ancien et le nouveau prix.
>
> **Résultat et contrôles.** Une ligne dans `OUTPUT` : `ECR-003`, 149,00 avant et 155,00 après.
>
> > [!tip]- Indice
> > Utilise `OUTPUT DELETED.Reference, DELETED.PrixCatalogue, INSERTED.PrixCatalogue` entre `SET` et `WHERE`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > UPDATE dbo.Ex19_Produit
> > SET PrixCatalogue = 155.00
> > OUTPUT DELETED.Reference,
> >        DELETED.PrixCatalogue AS AncienPrix,
> >        INSERTED.PrixCatalogue AS NouveauPrix
> > WHERE Reference = N'ECR-003';
> > ```
> >
> > `DELETED` correspond à l’image avant l’opération et `INSERTED` à l’image après. Les deux valeurs dans un même résultat vérifient qu’une seule référence métier a été visée.

> [!question]- Atelier 19.5 — Désactiver plutôt que supprimer
> **Mission.** Dans le jeu réinitialisé, mets `CASQ-004` à inactif tout en conservant sa ligne.
>
> **Résultat et contrôles.** Une ligne existe toujours pour `CASQ-004` et son champ `Actif` vaut 0. Le nombre de produits reste quatre.
>
> > [!tip]- Indice
> > Une mise à jour de `bit` vers zéro ne supprime aucun enregistrement.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > UPDATE dbo.Ex19_Produit
> > SET Actif = 0
> > WHERE Reference = N'CASQ-004';
> > SELECT Reference, Actif
> > FROM dbo.Ex19_Produit
> > WHERE Reference = N'CASQ-004';
> > SELECT COUNT(*) AS NombreProduits
> > FROM dbo.Ex19_Produit;
> > ```
> >
> > Le `COUNT(*)` reste à quatre. La désactivation est un choix de gestion ; la référence et les données historiques demeurent disponibles.

> [!question]- Atelier 19.6 — Supprimer une ligne non référencée
> **Mission.** Sur le bac réinitialisé, retire `CASQ-004` et renvoie la référence effectivement supprimée.
>
> **Résultat et contrôles.** `OUTPUT` retourne exactement `CASQ-004` ; une recherche de cette référence après le `DELETE` retourne zéro ligne ; il reste trois produits.
>
> > [!tip]- Indice
> > Vérifie dans `dbo.Ex19_Reservation` que l’on ne référence que le produit 101, pas 104.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > SELECT p.Reference, r.ReservationID
> > FROM dbo.Ex19_Produit AS p
> > LEFT JOIN dbo.Ex19_Reservation AS r ON r.ProduitID = p.ProduitID
> > WHERE p.Reference = N'CASQ-004';
> > DELETE FROM dbo.Ex19_Produit
> > OUTPUT DELETED.Reference
> > WHERE Reference = N'CASQ-004';
> > SELECT COUNT(*) AS Restants FROM dbo.Ex19_Produit;
> > ```
> >
> > Une suppression physique doit respecter les références externes. Ici le casque n’est lié à aucune réservation ; **c’est cette condition vérifiée** qui rend le test possible.

> [!question]- Atelier 19.7 — Auditer une contrainte de suppression
> **Mission.** Sans exécuter de suppression, trouve quel produit ne devrait pas pouvoir être effacé tant que sa réservation existe.
>
> **Résultat et contrôles.** Le produit de référence `CLAV-001` est associé à la réservation 1 ; la ligne enfant interdit une suppression simple du parent.
>
> > [!tip]- Indice
> > Lis d’abord `Ex19_Reservation` puis joins la table produit.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > SELECT p.Reference, r.ReservationID
> > FROM dbo.Ex19_Reservation AS r
> > INNER JOIN dbo.Ex19_Produit AS p ON p.ProduitID = r.ProduitID
> > ORDER BY r.ReservationID;
> > ```
> >
> > La FK de `Ex19_Reservation.ProduitID` protège la ligne de référence 101. On prouve l’existence de l’enfant par une jointure ; **on ne provoque pas volontairement une erreur destructrice** sur les vraies commandes.

> [!question]- Atelier 19.8 — Corriger deux statuts en une instruction
> **Mission.** Sur le bac réinitialisé, désactive l’écran et le casque avec un seul `UPDATE`, puis affiche les quatre références et leur statut.
>
> **Résultat et contrôles.** `ECR-003` et `CASQ-004` sont inactifs ; clavier et souris restent actifs. Toujours quatre lignes.
>
> > [!tip]- Indice
> > `WHERE Reference IN (...)` cible un ensemble explicite, comme vu au chapitre 06.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > UPDATE dbo.Ex19_Produit
> > SET Actif = 0
> > WHERE Reference IN (N'ECR-003', N'CASQ-004');
> > SELECT Reference, Actif
> > FROM dbo.Ex19_Produit
> > ORDER BY Reference;
> > ```
> >
> > On met à jour deux lignes, sans sélectionner tous les produits. Les deux autres restent à 1 ; ce contrôle démontre que la condition limite bien la portée de l’écriture.

## 9. Recette et erreurs fréquentes

| Erreur | Pourquoi c'est un problème | Contrôle à appliquer |
|---|---|---|
| Oublier `WHERE` | Modification de toutes les lignes | Vérifier le `SELECT` de cible avant d'exécuter |
| Relancer une hausse `+ 2` | Augmenter plusieurs fois le même prix | Réinitialiser le bac ou fixer une valeur absolue |
| Effacer un parent référencé | Rejet par la clé étrangère | Chercher les lignes enfants ; envisager la désactivation |
| Interpréter `OUTPUT` comme un journal | Le retour n'est pas persistant et peut apparaître avant une erreur | Relire les lignes, utiliser ensuite des contrôles transactionnels |
| Modifier la base AdventureWorks | Altérer un jeu de référence partagé | Vérifier `DB_NAME()` et la bannière du script |

**À réaliser ensuite :** [[Étape 11 - Corriger et annuler une commande de test|jalon 11 — correction contrôlée d'une commande de test]]. Tu y utiliseras de vraies tables du laboratoire, avec une **nouvelle** commande identifiée par une clé métier réservée au jalon, afin que `COM-001` et `COM-002` restent disponibles pour les autres leçons.

- [ ] **Chapitre 19 validé** : huit ateliers testés dans le bac réinitialisable et portée des écritures justifiée. #suivi-sql-server-lbd

[[Chapitre 18 - Insérer des données de manière fiable|← Chapitre 18]] · [[Étape 11 - Corriger et annuler une commande de test|Jalon 11]] · [[01 - Tableau de bord|Progression]]
