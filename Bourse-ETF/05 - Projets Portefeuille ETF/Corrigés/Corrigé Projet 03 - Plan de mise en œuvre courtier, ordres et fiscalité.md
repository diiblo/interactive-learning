# Corrigé Projet 03 — Plan de mise en œuvre courtier, ordres et fiscalité

1. **Enveloppe & courtier** : **PEA en ligne** sans droits de garde ni frais d'inactivité, avec **IFU** et régulation AMF. Frais sur 300 € : `1,50 €` (0,5 %). Après 5 ans, économie de **12,8 points d'impôt** sur les gains par rapport au CTO (17,2 % PS vs 30 % PFU).
2. **Passage d'ordre** : choisir un ETF MSCI World **capitalisant éligible PEA** (réplication synthétique UCITS), passer un **ordre à cours limité** entre 15h30 et 17h30 (ouverture conjointe Europe/US).
3. **Rééquilibrage** : 1 fois par an, ajuster l'allocation cible via les nouveaux versements (ou arbitrage interne sans fiscalité dans le PEA).
