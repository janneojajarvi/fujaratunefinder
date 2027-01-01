# Fujara TuneFinder

Etsii ABC-nuottikokoelmista kappaleita, jotka sopivat kolmen sormiaukon
D-fujaralle (Vladiswar Nadishanan futujara), ja transponoi ne automaattisesti
fujaran asteikkoon. Pohjana on
[overtoneflutetunefinder](https://github.com/janneojajarvi/overtoneflutetunefinder)
ja samat nuottiaineistot.

## Asteikko

Perusasteikko on D-duuri kahdessa oktaavissa:

```
D E F# G A B c# d e f# g a b c# d'
```

Sormitukset perustuvat Clint Gossin G-fujarakaavioon (Pavol Smutney- ja
Dusan Holik -versiot, https://www.fujara.sk/play/fingering_clint.htm),
transponoituna D:hen. Nadishanan omaa sormituskaaviota ei ole julkaistu
verkossa; kaaviot kuuluvat futujara-setin sisältöön.

Nuottien alla sormituspallot näytetään päällekkäin samassa järjestyksessä
kuin reiät soittimessa, ylin reikä ylimpänä: ● kiinni, ○ auki,
◐ puolipeitto (half-holing). Sormitukset ylhäältä alas luettuna:

```
D ●●●   E ●●○   F# ●○○   G ○●○   A ◐●●   B ●●○   c# ●○○   d ◐●●
e ●●○   f# ◐●●   g ○○○   a ●◐●   b ○○○   c#' ●○○   d' ◐●●
```

g-sävelelle on valmistajasta riippuen myös vaihtoehto ○●● (Smutney);
tässä käytetään Holik-version sormitusta ○○○. Asteikon ulkopuolisille
kromaattisille sävelille d# (○○●) ja c (●●○) näytetään kaavion
vaikeampi sormitus, mutta ne lasketaan edelleen asteikkoon
kuulumattomiksi. × tarkoittaa säveltä, jolle ei ole sormitusta.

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
