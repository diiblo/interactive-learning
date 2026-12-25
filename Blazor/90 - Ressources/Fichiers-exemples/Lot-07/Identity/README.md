# Identité — laboratoire séparé

Ne copie pas d'ancienne implémentation Identity à la place du modèle .NET 10. La source du code est générée sur **ton poste** :

```powershell
dotnet new blazor -n IdentityLab -au Individual -int Server
cd IdentityLab
dotnet restore
dotnet run
```

La variante CLI utilise SQLite par défaut ; l'option `-uld` emploie LocalDB, disponible sur Windows avec son installation. Le modèle génère son UI et ses services Identity. Explore `Components/Account`, `Program.cs`, la persistance, le cookie de session et les pages protégées. N'ajoute pas de migration manuelle avant de lire les instructions du projet généré.

**Scénarios à tester :** inscription, connexion, accès anonyme direct à `/mon-espace`, accès connecté, déconnexion, rechargement, absence de secrets dans Git.

Ce TP est une introduction à l'authentification : les **rôles, politiques et l'autorisation métier** arrivent au chapitre 22.
