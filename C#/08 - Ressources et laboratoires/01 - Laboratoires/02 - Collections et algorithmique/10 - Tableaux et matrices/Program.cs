using System;

int[] durees = { 30, 45, 20, 60, 35 };
int somme = 0;
foreach (int duree in durees)
    somme += duree;
Console.WriteLine($"Durée totale : {somme}"); // 190
Console.WriteLine($"Moyenne : {(double)somme / durees.Length:F1}");

int[,] planning = { { 2, 1, 0 }, { 1, 3, 2 } };
for (int t = 0; t < planning.GetLength(0); t++)
{
    int total = 0;
    for (int jour = 0; jour < planning.GetLength(1); jour++)
        total += planning[t, jour];
    Console.WriteLine($"Technicien {t + 1} : {total}");
}

int?[] notes = { 10, null, 0, 20 };
int totalNotes = 0;
int nombre = 0;
foreach (int? note in notes)
{
    if (note.HasValue) { totalNotes += note.Value; nombre++; }
}
Console.WriteLine(nombre == 0 ? "Aucune note" : $"Moyenne notes : {(double)totalNotes / nombre:F1}");
