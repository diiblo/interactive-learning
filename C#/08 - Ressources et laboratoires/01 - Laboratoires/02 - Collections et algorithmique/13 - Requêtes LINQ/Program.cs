using System;
using System.Collections.Generic;
using System.Linq;

List<(string Equipe, int Minutes)> tickets = new()
{
    ("Support", 20), ("Réseau", 55), ("Support", 40), ("Réseau", 25)
};
Console.WriteLine($"Total : {tickets.Sum(t => t.Minutes)}");
foreach (var groupe in tickets.GroupBy(t => t.Equipe).OrderBy(g => g.Key))
    Console.WriteLine($"{groupe.Key} : {groupe.Count()} tickets, {groupe.Sum(t => t.Minutes)} min");

List<int> valeurs = new List<int> { 10, 40 };
IEnumerable<int> requete = valeurs.Where(x => x >= 30);
List<int> capture = requete.ToList();
valeurs.Add(60);
Console.WriteLine(string.Join(", ", requete)); // 40, 60
Console.WriteLine(string.Join(", ", capture)); // 40
