var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();
var ressources = new[]
{
    new RessourceDto(1, "Razor", 25),
    new RessourceDto(2, "EF Core", 40),
    new RessourceDto(3, "HttpClient", 30)
};
app.MapGet("/api/ressources", () => Results.Ok(ressources));
app.MapGet("/api/ressources/{id:int}", (int id) =>
    ressources.FirstOrDefault(r => r.Id == id) is { } res
        ? Results.Ok(res) : Results.NotFound());
app.Run();
record RessourceDto(int Id, string Titre, int DureeMinutes);
