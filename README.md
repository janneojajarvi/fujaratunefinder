# Fujara TuneFinder

Etsii ABC-nuottikokoelmista kappaleita, jotka sopivat kolmen sormiaukon
fujaralle (Vladiswar Nadishanan futujara), ja transponoi ne automaattisesti
fujaran asteikkoon. Fujaran sävellajiksi voi valita C, D (oletus), G tai A
eli futujaran putket; haku, transponointi, sormitukset ja pikakorjaukset
mukautuvat valintaan. Pohjana on
[overtoneflutetunefinder](https://github.com/janneojajarvi/overtoneflutetunefinder)
ja samat nuottiaineistot.

## Asteikko

Perusasteikko on valitun sävellajin duuri kahdessa oktaavissa, esimerkiksi
D-fujaralla:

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

Duurin 11. sävelelle (D-fujaralla g) on valmistajasta riippuen myös
vaihtoehto ○●● (Smutney); tässä käytetään Holik-version sormitusta ○○○.
Asteikon ulkopuolisille kromaattisille sävelille (D-fujaralla d# ○○● ja
c ●●○) näytetään kaavion vaikeampi sormitus, mutta ne lasketaan edelleen
asteikkoon kuulumattomiksi. × tarkoittaa säveltä, jolle ei ole sormitusta.

Haku transponoi kappaleet ensisijaisesti moodeihin, jotka sopivat täsmälleen
valitun sävellajin duuriasteikkoon (D-fujaralla D-duuri, A-miksolyydinen,
E-doorinen, H-molli, G-lyydinen, F#-fryyginen), ja sen jälkeen läheisiin
sijoituksiin, joissa tyypillisesti vain yksi sävelluokka jää korjattavaksi.

## Sävellajit

Asteikko, sormitukset ja transponointikohteet on määritelty suhteessa
perussäveleen `script.js`-tiedoston alussa (`FUJARA_KEYS`,
`FUJARA_KEY_NAME`, `FUJARA_BASE_PITCH`, `fujaraScaleSteps`,
`fujaraFingerings`), joten sävellajin vaihto C/D/G/A onnistuu
valitsimella ilman erillistä logiikkaa kullekin putkelle.

## Käyttö

Avaa `index.html` selaimessa tai julkaise repositorio GitHub Pagesilla.
