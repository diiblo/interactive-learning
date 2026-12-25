USE [LBD_Helpdesk];
GO
SELECT COUNT(*) AS NombreTickets FROM dbo.Tickets;
SELECT COUNT(*) AS TicketsOuverts FROM dbo.Tickets WHERE EstClos = 0;
SELECT Id, Sujet, EstClos FROM dbo.Tickets ORDER BY Id;
GO
-- Jeu initial : 3 tickets, dont 2 ouverts, si aucune donnée supplémentaire n'a été ajoutée.
