using System;

int[] ids = { 201, 205, 210, 220, 230 };
Verifier("210 trouvé", Chercher(ids, 210), 2);
Verifier("220 trouvé", Chercher(ids, 220), 3);
Verifier("999 absent", Chercher(ids, 999), -1);
Verifier("tableau vide", Chercher(Array.Empty<int>(), 220), -1);

int[] nonTries = { 9, 3, 7, 1 };
TriSelection(nonTries);
Console.WriteLine(string.Join(", ", nonTries)); // 1, 3, 7, 9

static int Chercher(int[] valeursTriees, int cible)
{
    int gauche = 0, droite = valeursTriees.Length - 1;
    while (gauche <= droite)
    {
        int milieu = gauche + (droite - gauche) / 2;
        if (valeursTriees[milieu] == cible) return milieu;
        if (valeursTriees[milieu] < cible) gauche = milieu + 1;
        else droite = milieu - 1;
    }
    return -1;
}

static void Verifier(string nom, int obtenu, int attendu)
{
    Console.WriteLine(obtenu == attendu ? $"OK : {nom}" : $"ÉCHEC : {nom} (obtenu {obtenu})");
}

static void TriSelection(int[] valeurs)
{
    for (int i = 0; i < valeurs.Length - 1; i++)
    {
        int min = i;
        for (int j = i + 1; j < valeurs.Length; j++)
            if (valeurs[j] < valeurs[min]) min = j;
        int temporaire = valeurs[i];
        valeurs[i] = valeurs[min];
        valeurs[min] = temporaire;
    }
}
