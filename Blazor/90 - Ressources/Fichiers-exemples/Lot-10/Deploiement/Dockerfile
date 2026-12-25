# Exemple pour un projet serveur BlazorLab/BlazorLab.csproj à la racine du dépôt.
# Adapter les COPY si la solution contient un projet .Client ou d'autres bibliothèques.
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY BlazorLab/BlazorLab.csproj BlazorLab/
RUN dotnet restore BlazorLab/BlazorLab.csproj
COPY BlazorLab/ BlazorLab/
RUN dotnet publish BlazorLab/BlazorLab.csproj -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY --from=build /app/publish .
ENV ASPNETCORE_URLS=http://+:8080
EXPOSE 8080
USER $APP_UID
ENTRYPOINT ["dotnet", "BlazorLab.dll"]
