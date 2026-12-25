using System;
using System.Collections.Generic;

Dictionary<string, int> durees =
    new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase);
string[] references = { "INC-101", "INC-102", "inc-101", "INC-103" };
int[] minutes = { 20, 35, 999, 45 };
int doublons = 0;
for (int i = 0; i < references.Length; i++)
{
    if (durees.ContainsKey(references[i])) doublons++;
    else durees.Add(references[i], minutes[i]);
}
Console.WriteLine($"Tickets : {durees.Count}, doublons : {doublons}");
if (durees.TryGetValue("inc-101", out int temps))
    Console.WriteLine($"inc-101 : {temps} minutes");

HashSet<string> personnes = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
foreach (string nom in new[] { "Amina", "Léo", "amina" })
    personnes.Add(nom);
Console.WriteLine($"Personnes uniques : {personnes.Count}");
