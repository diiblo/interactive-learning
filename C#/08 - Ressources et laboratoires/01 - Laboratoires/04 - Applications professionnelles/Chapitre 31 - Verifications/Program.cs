int Total(int a, int b) => a + b;
Verifier(Total(2, 3) == 5, "addition simple");
Verifier(Total(0, 0) == 0, "zéros");
Verifier(Total(-2, 2) == 0, "signes opposés");
Console.WriteLine("3 vérifications réussies");

static void Verifier(bool condition, string message)
{
    if (!condition) throw new InvalidOperationException($"Échec : {message}");
}
