List<Intervention> interventions = new()
{
    new Distance("INT-01"),
    new SurSite("INT-02", 8)
};
decimal total = 0m;
foreach (Intervention intervention in interventions)
{
    Console.WriteLine($"{intervention.Reference} : {intervention.Cout()} euros");
    total += intervention.Cout();
}
Console.WriteLine($"Total : {total}"); // 58

class Intervention
{
    public string Reference { get; }
    public Intervention(string reference) { Reference = reference; }
    public virtual decimal Cout() => 0m;
}
class Distance : Intervention
{
    public Distance(string reference) : base(reference) { }
    public override decimal Cout() => 30m;
}
class SurSite : Intervention
{
    public int Kilometres { get; }
    public SurSite(string reference, int km) : base(reference) { Kilometres = km; }
    public override decimal Cout() => 20m + Kilometres * 1m;
}
