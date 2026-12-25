---
title: "Jeux de données 25-27"
formation: SSIS
suivi_parcours: ssis-v3
type: reference
tags: [ssis, reference]
---

# Jeux de données 25–27

Les fichiers `Entree/taux_lot_A.csv` (**7** lignes), `taux_lot_B.csv` (**8**) et `taux_lot_C.csv` (**6**) sont des **copies exactes du lot 22–24**. Total canonique : **21 lignes**, 6 devises, 8 dates et 3 canaux. Ils servent aux chapitres 25–27. **Ne pas mélanger les tests avec le dossier Entree**.

- `Dimensions/devise_reference_26.csv` : correspondance code → libellé de six devises.
- `Dimensions/devise_revision_27.csv` : demande d'évolution (EUR fictif / CHF inchangé).
- `Tests/taux_lot_B_entete_seul.csv` : en-tête seul ; pas un fichier vide en octets.
- `Tests/taux_lot_C_conversion_invalide.csv` : un numéro de ligne non entier pour provoquer une erreur de typage.
- `Tests/taux_lot_A_edition_differente.csv` : **copie modifiée** afin de simuler une collision d'archive en environnement isolé. Ne jamais l'introduire dans `Entree` canonique.

Les fichiers sont fictifs pour le TP : ils ne décrivent **pas** les taux officiels.
