# Fujara TuneFinder

Etsii ABC-nuottikokoelmista kappaleita, jotka sopivat kolmen sormiaukon
D-fujaralle (Vladiswar Nadishanan futujara), ja transponoi ne automaattisesti
fujaran asteikkoon. Pohjana on
[overtoneflutetunefinder](https://github.com/janneojajarvi/overtoneflutetunefinder)
ja samat nuottiaineistot.

## Asteikko

Perusasteikko on D-duuri kahdessa oktaavissa, ilman puolipeittoja
(half-holing):

```
D E F# G A B c# d e f# g a b c# d'
```

Nuottien alla näytetään sormitus ylhäältä alas:
●●● kaikki aukot kiinni, ●●○, ●○○, ○○○ kaikki auki.
Avaamisjärjestys on alin aukko ensin. × tarkoittaa säveltä, joka ei kuulu
perusasteikkoon.

Haku transponoi kappaleet ensisijaisesti moodeihin, jotka sopivat täsmälleen
D-duuriasteikkoon (D-duuri, A-miksolyydinen, E-doorinen, H-molli, G-lyydinen,
F#-fryyginen), ja sen jälkeen läheisiin sijoituksiin, joissa tyypillisesti
vain c- tai g#-sävelet jäävät korjattaviksi.

## Muut sävellajit myöhemmin

Asteikko, sormitukset ja transponointikohteet on määritelty suhteessa
perussäveleen `script.js`-tiedoston alussa (`FUJARA_KEY_NAME`,
`FUJARA_BASE_PITCH`, `fujaraScaleSteps`, `fujaraFingerings`), joten muiden
sävellajien fujarat voidaan lisätä myöhemmin samalla rakenteella.

## Käyttö

Avaa `index.html` selaimessa tai julkaise repositorio GitHub Pagesilla.
