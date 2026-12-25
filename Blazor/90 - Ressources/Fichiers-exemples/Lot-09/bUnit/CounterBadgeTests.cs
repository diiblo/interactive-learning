using Bunit;
using Xunit;
using BlazorLab.Components.Shared; // Adapter au vrai namespace

public sealed class CounterBadgeTests : BunitContext
{
    [Fact]
    public void AfficheValeurEtIncrementeAuClic()
    {
        var cut = Render<CounterBadge>(parameters =>
            parameters.Add(x => x.InitialValue, 3));
        Assert.Equal("3", cut.Find("[aria-label='compteur']").TextContent);
        cut.Find("button").Click();
        Assert.Equal("4", cut.Find("[aria-label='compteur']").TextContent);
        cut.Find("button").Click();
        Assert.Equal("5", cut.Find("[aria-label='compteur']").TextContent);
    }
}
