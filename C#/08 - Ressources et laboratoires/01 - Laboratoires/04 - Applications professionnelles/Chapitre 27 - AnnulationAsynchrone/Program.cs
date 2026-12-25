using CancellationTokenSource source = new();
source.CancelAfter(150);
try
{
    await Task.Delay(1000, source.Token);
    Console.WriteLine("Terminé");
}
catch (OperationCanceledException)
{
    Console.WriteLine("Opération annulée");
}
