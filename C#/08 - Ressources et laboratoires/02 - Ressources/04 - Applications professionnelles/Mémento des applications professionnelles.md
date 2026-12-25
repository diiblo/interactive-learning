# Mémento — Applications professionnelles

| Besoin | Outil | Piège fréquent |
|---|---|---|
| Construire un chemin | `Path.Combine` | Concaténer des séparateurs à la main |
| Enregistrer du texte | `File.WriteAllText` | Écraser un fichier déjà utilisé |
| Compléter un journal | `File.AppendAllText` | Supposer que l'ajout n'échoue jamais |
| Enregistrer des objets | `JsonSerializer.Serialize` | Oublier le cas `null` au rechargement |
| Diffuser un changement | `event EventHandler<T>` | Oublier de se désabonner d'un objet long vivant |
| Écrire un formulaire | `Form` et `Controls.Add` | Utiliser `Console.ReadLine` dans une fenêtre |
| Valider un dialogue | `ShowDialog` / `DialogResult` | Prendre Annuler pour Valider |
| Attendre sans bloquer | `async` / `await` | Utiliser une attente bloquante dans l'UI |
| Accéder à SQL Server | `SqlCommand` et paramètres | Concaténer une entrée utilisateur dans SQL |
| Afficher une grille | `DataGridView` et `BindingSource` | Confondre écran et données persistées |
| Adapter un format | `CultureInfo` | Mélanger format humain et format d'échange |
| Publier | `dotnet publish` | Oublier le runtime et la configuration du poste |
| Nettoyer une propriété | `field` (C# 14) | Copier la syntaxe dans un compilateur ancien |

**Rappel :** tout fragment doit être placé dans le projet/fichier indiqué dans le chapitre ; les classes ne se copient pas dans un deuxième `Program.cs` au hasard.
