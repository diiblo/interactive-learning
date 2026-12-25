# Dépannage rapide

| Problème | Diagnostic | Solution |
|---|---|---|
| `dotnet` absent | SDK non installé ou PATH à relancer | Installer .NET 10, redémarrer le terminal |
| Projet `net10.0` impossible à compiler | SDK actif trop ancien | `dotnet --list-sdks`; inspecter `global.json` |
| Restauration NuGet impossible | Réseau/proxy | Corriger la connectivité et relancer `dotnet restore` |
| Port local déjà occupé | Ancien lancement | Arrêter la session (`Ctrl+C`) |
| Problème HTTPS local | Certificat dev | `dotnet dev-certs https --trust` |
| `/parcours` renvoie une page introuvable | Route ou fichier absent | Vérifier `Components/Pages/Parcours.razor` et `@page "/parcours"` |
| SVG invisible | Mauvais chemin | Fichier dans `wwwroot/images`, URL `/images/carnetdev.svg` |
| Styles de l'accueil non appliqués | Nom CSS ou classe incorrecte | `Home.razor.css` + élément ayant la classe `.intro-carnetdev` |

Le diagnostic le plus utile reste **le message d'erreur exact**, pas une description générale « ça ne marche pas ». Ne mets jamais les secrets de production dans les captures d'écran.
