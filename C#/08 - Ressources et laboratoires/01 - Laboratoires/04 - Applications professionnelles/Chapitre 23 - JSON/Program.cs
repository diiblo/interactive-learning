using System.Text.Json;

List<TicketDto> tickets =
[
    new(1, "Clavier", false),
    new(2, "Écran", true)
];
string fichier = Path.Combine(AppContext.BaseDirectory, "tickets.json");
string texte = JsonSerializer.Serialize(tickets, new JsonSerializerOptions { WriteIndented = true });
File.WriteAllText(fichier, texte);
List<TicketDto>? recharge = JsonSerializer.Deserialize<List<TicketDto>>(File.ReadAllText(fichier));
Console.WriteLine(recharge?.Count ?? 0); // 2

public record TicketDto(int Id, string Sujet, bool Clos);
