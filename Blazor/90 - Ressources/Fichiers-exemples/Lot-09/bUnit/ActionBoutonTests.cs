using Bunit;
using Xunit;
using BlazorLab.Components.Shared; // Adapter au namespace

public sealed class ActionBoutonTests : BunitContext
{
    [Fact]
    public void InvoqueLeCallbackAuClic()
    {
        int appels = 0;
        var cut = Render<ActionBouton>(p => p
            .Add(x => x.Libelle, "Sauver")
            .Add(x => x.OnAction, () => appels++));
        Assert.Equal("Sauver", cut.Find("button").TextContent);
        cut.Find("button").Click();
        Assert.Equal(1, appels);
    }
}
