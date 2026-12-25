# Scénarios de validation des chemins (LAB uniquement)

1. Un CSV autorisé dans `Entree` : `taux_lot_A.csv` → accepté si le fichier est présent et si la racine configurée est la bonne.
2. Une entrée relative contenant `..` et pointant **hors** de la racine → refus.
3. `secret.txt` → refus (nom + extension non conformes).
4. `taux_lot_A.csv` dans un autre répertoire qui commence simplement par les mêmes lettres que la racine (ex. `EntreeAutre`) → refus.
5. Un nom valide mais absent → erreur contrôlée (pas de succès factice).

Les tests d'accès via jonctions Windows, liens symboliques ou conditions de course ne sont **pas** couverts par la seule méthode fournie. Utiliser un dossier maîtrisé et des autorisations adaptées.
