# Données CSV du lot 28–30

## Dossier `Entree`

Les trois fichiers sont **copiés à l'identique** du lot 25–27. Ils contiennent 7, 8 et 6 lignes, soit 21 observations. Colonnes : `Ligne,CodeDeviseNet,DateTaux,TauxMoyen,TauxCloture,CanalNet`. Identifiant des faits : `(FichierSource,Ligne)` ; `FichierSource` est dérivé du nom du fichier par SSIS.

## Dossier `Tests`

- `benchmark_21000.csv` : 1000 duplications **artificielles** des 21 observations, avec `LotSynth` et `FichierSource`. **Ne pas charger dans DW26_FactTaux ou DW27_FactTaux** : uniquement `DW28_BenchLignes`.
- `taux_lot_B_entete_seul.csv` : fichier vide sur le plan métier, à tester en dépôt isolé.
- `taux_lot_C_conversion_invalide.csv` : conversion erronée, à tester en dépôt isolé.
- `taux_lot_A_edition_differente.csv` : conflit d'archive, à tester sous un autre nom uniquement dans un répertoire de test.

**Attendus des contrôles du scénario canonique** après les étapes 26–27 : 21 faits, 6 devises, 8 dates, 3 canaux, 7 versions SCD (EUR double), 0 perte. Les fichiers d'essai négatifs ne doivent jamais être injectés dans le jeu canonique sans réinitialiser le labo.
