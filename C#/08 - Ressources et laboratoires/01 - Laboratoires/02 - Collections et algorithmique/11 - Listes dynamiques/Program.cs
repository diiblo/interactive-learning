using System;
using System.Collections.Generic;

List<string> tickets = new List<string> { "INC-101", "INC-102" };
tickets.Add("INC-103");
tickets.Insert(1, "INC-101B");
Console.WriteLine(string.Join(", ", tickets));

if (tickets.Remove("INC-102"))
    Console.WriteLine("Ticket clôturé");

List<int> minutes = new List<int> { 0, 20, 0, 35, 0 };
for (int i = minutes.Count - 1; i >= 0; i--)
    if (minutes[i] == 0) minutes.RemoveAt(i);
Console.WriteLine(string.Join(", ", minutes)); // 20, 35

List<int> copie = new List<int>(minutes);
copie.Sort();
Console.WriteLine(string.Join(", ", copie));
