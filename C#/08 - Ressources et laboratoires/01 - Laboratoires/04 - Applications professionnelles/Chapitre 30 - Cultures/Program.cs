using System.Globalization;
CultureInfo fr = CultureInfo.GetCultureInfo("fr-FR");
CultureInfo en = CultureInfo.GetCultureInfo("en-US");
decimal montant = 1234.50m;
Console.WriteLine(montant.ToString("N2", fr));
Console.WriteLine(montant.ToString("N2", en));
