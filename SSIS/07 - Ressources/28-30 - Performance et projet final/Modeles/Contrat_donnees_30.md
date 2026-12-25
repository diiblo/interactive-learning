# Contrat de données — étude de cas

**Source :** 3 CSV canoniques A/B/C, colonnes Ligne,CodeDeviseNet,DateTaux,TauxMoyen,TauxCloture,CanalNet.

- Identité : `(FichierSource,Ligne)` stable. Deux lignes identiques de deux fichiers distincts restent distinctes.
- Type : `DateTaux` DATE ISO ; taux `DECIMAL(12,4)` ; devise `NVARCHAR(10)` ; canal `NVARCHAR(20)`.
- Normalisation : trim et codes en majuscules, rejeter valeurs absentes/invalides.
- Reprise : publier la source validée et les faits **atomiquement** ; log de tentative distinct d'un résultat métier.
- Dimension Type 2 : `ValidFrom` inclus, `ValidTo` exclus, exactement une version pour chaque fait.
- Succès : 21 sources = 21 faits, 7+8+6, 6 devises, 8 dates, 3 canaux, 7 versions historisées (scénario EUR), aucun fait orphelin.
- Performance : jeu synthétique 21 000 lignes strictement séparé.
- Secret : aucune valeur sensible dans les .md, scripts de démonstration, ou captures.

**Responsable du contrat :** … · **Version :** … · **Décision métier sur les doublons inter-fichiers :** conservation au grain source.
