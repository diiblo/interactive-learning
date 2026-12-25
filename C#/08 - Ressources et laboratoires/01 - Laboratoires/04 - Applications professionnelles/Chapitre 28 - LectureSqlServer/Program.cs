using Microsoft.Data.SqlClient;
using System.Data;

string chaine = Environment.GetEnvironmentVariable("HELPDESK_SQL_CONNECTION")
    ?? throw new InvalidOperationException("Variable HELPDESK_SQL_CONNECTION absente.");
using SqlConnection connexion = new(chaine);
connexion.Open();
using SqlCommand commande = new(
    "SELECT Id, Sujet FROM dbo.Tickets WHERE EstClos = @clos ORDER BY Id", connexion);
commande.Parameters.Add("@clos", SqlDbType.Bit).Value = false;
using SqlDataReader lecteur = commande.ExecuteReader();
while (lecteur.Read())
    Console.WriteLine($"{lecteur.GetInt32(0)} : {lecteur.GetString(1)}");
