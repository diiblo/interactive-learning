# Mémento de la programmation orientée objet

| Concept | Repère C# | Utilité |
|---|---|---|
| Classe / instance | `class Ticket` / `new Ticket()` | Décrire puis créer des objets |
| Champ | `public int DureeMinutes;` | Stocker directement une information (à protéger ensuite) |
| Propriété | `public int Duree { get; private set; }` | Exposer une valeur avec accès contrôlé |
| Constructeur | `public Ticket(string reference)` | Initialiser un état à la création |
| Méthode d’instance | `ticket.Clore()` | Faire agir un objet sur son propre état |
| Méthode de classe | `public static Ticket? Creer(...)` | Construire sans objet existant |
| Héritage | `class Distance : Intervention` | Spécialiser un comportement |
| Polymorphisme | `virtual` / `override` | Appeler la bonne méthode selon l’objet concret |
| Interface | `interface INotification` | Décrire une capacité indépendamment d’une implémentation |
| Classe abstraite | `abstract class Intervention` | Partager du code et imposer des membres |
| Générique | `Boite<T>` | Même comportement pour divers types sûrs |
| Record | `record Etat(string Ref, string Statut)` | Données descriptives comparées par valeur |
| Structure | `readonly record struct Position(int X, int Y)` | Petite valeur indépendante |
| Exceptions | `throw`, `try`, `catch`, `finally` | Gérer les situations anormales ciblées |
| Bibliothèque | `.csproj`, référence projet | Réutiliser les règles métier |

## Choisir une approche

- **Classique :** tu manipules un ticket unique avec état évolutif → `class`.
- **Descriptif :** tu compares deux réponses de requête, deux résultats → `record`.
- **Petite valeur :** coordonnées ou mesures → `readonly record struct`.
- **Capacité commune :** plusieurs façons de notifier → `interface`.
- **Base commune :** plusieurs spécialisations partagent des données et un contrat de coût → classe abstraite.
- **Entrée invalide attendue :** `TryParse` ou booléen.
- **Contrat rompu / événement anormal :** exception ciblée.

[[00 - Sommaire de la programmation orientée objet|Sommaire]]
