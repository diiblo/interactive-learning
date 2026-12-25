# Fil rouge Helpdesk — transformer le prototype en programme orienté objet

Les parties précédentes ont créé des calculs, des menus, des collections et des indicateurs. **Ici nous ne recommençons pas un autre logiciel** : nous faisons évoluer son modèle de données et sa logique métier.

Cette partie contient les étapes **11 à 15** ; les étapes 01 à 10 se trouvent dans ce même dossier du fil rouge. Tu peux conserver leur code dans un dossier de travail distinct et faire évoluer une copie.

## Ordre des jalons

1. [[Étape 11 - Créer les premiers objets Ticket]] — après le chapitre 15.
2. [[Étape 12 - Protéger les données des tickets]] — après le chapitre 16.
3. [[Étape 13 - Spécialiser les interventions]] — après le chapitre 17.
4. [[Étape 14 - Séparer les règles et la notification]] — après le chapitre 18.
5. [[Étape 15 - Tester le coeur métier du Helpdesk]] — après le chapitre 21.

### Contrat d’architecture

- Pas de fichiers, bases de données, WinForms, HTTP ni packages requis dans ces jalons.
- Ne développe pas la suite avant de réussir les cas de test de l'étape courante.
- À l'étape 15, sépare `Helpdesk.Metier` des consoles de présentation et de vérification.
- Conserve les règles métier à un seul endroit ; les tests ne doivent pas les recopier.

[[00 - Sommaire de la programmation orientée objet|Sommaire]] · [[01 - Tableau de bord|Progression]]
