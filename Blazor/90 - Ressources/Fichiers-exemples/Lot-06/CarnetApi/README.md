# CarnetApi — mini API du chapitre 16

Cette API est **indépendante** de BlazorLab et sert uniquement à apprendre les contrats HTTP sans dépendre d'un service Internet externe.

```powershell
dotnet new web -n CarnetApi -f net10.0
cd CarnetApi
# remplace Program.cs par celui livré ici
dotnet run --urls http://localhost:5168
```

Test : `curl.exe -i http://localhost:5168/api/ressources` retourne HTTP 200 + 3 objets JSON. `curl.exe -i http://localhost:5168/api/ressources/999` retourne HTTP 404. L'API est volontairement en lecture seule et garde les données en mémoire.

Ne place pas cette API dans le même dossier que BlazorLab. Elle peut être arrêtée/reprise pour les tests du chapitre.
