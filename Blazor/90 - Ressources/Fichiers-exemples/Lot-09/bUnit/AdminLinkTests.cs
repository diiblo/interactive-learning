using Bunit;
using Xunit;
using BlazorLab.Components.Shared; // Adapter au vrai namespace

public sealed class AdminLinkTests : BunitContext
{
    [Fact]
    public void AdminVoitLeLien()
    {
        var auth = AddAuthorization();
        auth.SetAuthorized("Alice");
        auth.SetRoles("Administrateur");
        var cut = Render<AdminLink>();
        Assert.Single(cut.FindAll("a[href='/admin']"));
    }

    [Fact]
    public void MembreNeVoitPasLeLien()
    {
        var auth = AddAuthorization();
        auth.SetAuthorized("Bob");
        auth.SetRoles("Membre");
        var cut = Render<AdminLink>();
        Assert.Empty(cut.FindAll("a[href='/admin']"));
    }
}
