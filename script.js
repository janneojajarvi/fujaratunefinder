window.tuneLibrary = [];
window.currentOctave = 0;
window.currentTranspose = 0;

// --- Fujara (Vladiswar Nadishanan futujara, kolmen sormiaukon versio) ---
// Perusasteikko on D-duuri kahdessa oktaavissa:
//   D E F# G A B c# d e f# g a b c# d'
// Askel (step) 0 = D (ABC-nuoteissa D), 12 = d ja 24 = d'.
// Luvut ovat puolisävelaskeleita perussävelestä.
// Sormitukset perustuvat Clint Gossin G-fujarakaavioon
// (Pavol Smutney- ja Dusan Holik -versiot, fujara.sk), transponoituna D:hen.
// Nadishanan omaa kaaviota ei ole julkaistu verkossa.
// Asteikon askeleet, sormitukset ja transponointikohteet on määritelty
// suhteessa perussäveleen, joten sävellajin vaihto onnistuu vaihtamalla
// FUJARA_KEY_NAME ja FUJARA_BASE_PITCH (ks. setFujaraKey).
// Valittavat sävellajit (Nadishanan futujaran putket). Oletus on D.
var FUJARA_KEYS = { 'C': 0, 'D': 2, 'G': 7, 'A': 9 };
var FUJARA_KEY_NAME = 'D';
var FUJARA_BASE_PITCH = FUJARA_KEYS[FUJARA_KEY_NAME];
var fujaraScaleSteps = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24];
// Sormitus ylhäältä alas: ● = aukko kiinni, ○ = aukko auki,
// ◐ = puolipeitto (half-holing). Nuottien alla pallot näytetään
// päällekkäin samassa järjestyksessä kuin reiät soittimessa.
// g-sävelelle on valmistajasta riippuen myös vaihtoehto ○●●
// (Smutney); tässä käytetään Holik-version sormitusta ○○○.
// Askeleet 13 (d#) ja 22 (c) ovat asteikon ulkopuolisia
// kromaattisia säveliä, joille kaaviossa on vaikeampi sormitus.
var fujaraFingerings = {
    0: '●●●', 2: '●●○', 4: '●○○', 5: '○●○',
    7: '◐●●', 9: '●●○', 11: '●○○', 12: '◐●●',
    13: '○○●',
    14: '●●○', 16: '◐●●', 17: '○○○', 19: '●◐●',
    21: '○○○', 22: '●●○', 23: '●○○', 24: '◐●●'
};
var allowedNotes = fujaraScaleSteps.slice();

// Copyright: Janne Ojajärvi www.janneojajarvi.com

var lastOriginalAbc = "";
var visualObj = null;
var synthControl = null;
var synth = null;      

// 1. Datan lataus 
async function loadGistData() {
	var statusDiv = document.getElementById('loadingStatus');
    var urls = [
        { type: "Tarkistusnuotit", url: "tarkistusnuotit9.js" },
        { type: "Tarkistusnuotit", url: "korjaustsekki3.js" },
        { type: "Tarkistusnuotit", url: "richardrobinsonbook1.js" },
        { type: "Tarkistusnuotit", url: "richardrobinsonbook2.js" },
        { type: "Tarkistusnuotit", url: "richardrobinsonbook3.js" },
        { type: "Tarkistusnuotit", url: "FinnishTunes.js" },
        { type: "Tarkistusnuotit", url: "sekalaista01.js" },
        { type: "Sessionsetit", url: "sessionSet01.js" },
        { type: "Sessionsetit", url: "sessionSet02.js" },
        { type: "Sessionsetit", url: "sessionSet03.js" },
        { type: "Sessionsetit", url: "sessionSet04.js" },
        { type: "Sessionsetit", url: "sessionSet05.js" },
        { type: "Sessionsetit", url: "sessionSet06.js" },
        { type: "Sessionsetit", url: "sessionSet07.js" },
        { type: "Sessionsetit", url: "sessionSet08.js" },
        { type: "Sessionsetit", url: "sessionSet09.js" },
        { type: "Sessionsetit", url: "sessionSet10.js" },
        { type: "Sessionsetit", url: "sessionSet11.js" },
        { type: "Sessionsetit", url: "sessionSet12.js" },
        { type: "Sessionsetit", url: "sessionSet13.js" },
        { type: "Sessionsetit", url: "sessionSet14.js" },
        { type: "Sessionsetit", url: "sessionSet15.js" },
        { type: "Sessionsetit", url: "sessionSet16.js" },
        { type: "Sessionsetit", url: "sessionSet17.js" },
        { type: "Sessionsetit", url: "sessionSet18.js" },
        { type: "Tarkistusnuotit", url: "extrasetti5.js" },
        { type: "Melnets", url: "melnets_part1.js" },
        { type: "Melnets", url: "melnets_part2.js" },
        { type: "Melnets", url: "melnets_part3.js" },
        { type: "Melnets", url: "melnets_part4.js" },
        { type: "Melnets", url: "melnets_part5.js" },
        { type: "Melnets", url: "melnets_part6.js" },
        { type: "Melnets", url: "melnets_part7.js" },
        { type: "Melnets", url: "melnets_part8.js" },
		{ type: "Folkwikisetit", url: "folkwikiSet1.js" },
		{ type: "Folkwikisetit", url: "folkwikiSet2.js" },
		{ type: "Folkwikisetit", url: "folkwikiSet3.js" },
		{ type: "Folkwikisetit", url: "folkwikiExtra.js" },
        { type: "Sekalaiset", url: "FinnishTunes2.js" },
		 { type: "Sekalaiset", url: "alkubiisi.js" },
        { type: "Sekalaiset", url: "swedish2.js" },
        { type: "Sekalaiset", url: "norway1.js" },
        { type: "Sekalaiset", url: "danks1.js" },
        { type: "Sekalaiset", url: "dansk2.js" },
        { type: "Sekalaiset", url: "dansk3.js" },
        { type: "Sekalaiset", url: "nordbeck.js" },
        { type: "Sekalaiset", url: "abctransposer1.js" },
        { type: "Sekalaiset", url: "own.js" },
        { type: "FsFolkdiktningit", url: "fsfolkdiktning01.js" },
        { type: "FsFolkdiktningit", url: "fsfolkdiktning02.js" },
        { type: "VPS", url: "esavelmat_kansantanssit.js" },
        { type: "KJS", url: "esavelmat_kjs.js" }
    ];

    for (var i = 0; i < urls.length; i++) {  
        try {  
            if (statusDiv) {
                statusDiv.innerText = "Ladataan tiedostoa " + (i + 1) + "/" + urls.length + ": " + urls[i].url;
            }
            var response = await fetch(urls[i].url);
            if (!response.ok) throw new Error("Palvelin vastasi: " + response.status);  
            var text = await response.text();  
            var startIdx = text.indexOf('[');  
            var endIdx = text.lastIndexOf(']');  
            
            if (startIdx !== -1 && endIdx !== -1) {  
                var rawList = text.substring(startIdx, endIdx + 1);  
                var data = new Function('return ' + rawList)();  
                
                if (Array.isArray(data)) {
                    data.forEach(item => {
                        item.sourceGroup = urls[i].type;
                        item.abc = item.abc || item.notation || item.content || "";
                    });
                    window.tuneLibrary = window.tuneLibrary.concat(data);
                }  
            }  
        } catch (err) { 
            console.error("Latausvirhe linkissä: " + urls[i].url, err); 
        }  
    }
    if (statusDiv) {
        statusDiv.innerText = "✅ Kaikki " + window.tuneLibrary.length + " kappaletta ladattu!";
        setTimeout(() => { statusDiv.style.display = 'none'; }, 3000);
    }
    console.log("KAIKKI LADATTU:", window.tuneLibrary.length);
}

loadGistData();

window.onload = function() {
var abcInput = document.getElementById('abcInput');
var warningDiv = document.getElementById('warnings');
var octaveDisplay = document.getElementById('octaveDisplay');
var transposeDisplay = document.getElementById('transposeDisplay');
var tempoSlider = document.getElementById('tempoSlider');
var tempoDisplay = document.getElementById('tempoDisplay');
var resultsDiv = document.getElementById('searchResults');
var baseNoteSelect = document.getElementById('baseNote');


// --- KIELENVAINTO (SUOMI / ENGLANTI) ---
var currentLang = 'fi'; // Oletuskieli suomi

var translations = {
    fi: {
        title: "Fujara TuneFinder",
        infoBtnSimple: "Käyttöohjeet",
        advancedBtn: "⚙️ Advanced tools",
        simpleBtn: "🎛️ Simple tools",
        searchPlaceholder: "Kirjoita hakusana...",
        searchBtn: "🔍 Hae",
        searchSession: "🌍 Hae TheSession.org",
        search2: "Hae 2",
        search3: "Hae 3",
        search4: "Hae 4",
        rand: "🎲 Arvonta",
        rand2: "🎲 2",
        rand3: "🎲 3",
        rand4: "Arvonta 4",
        rand5: "Arvonta 5",
        fixBtn3: "Korjaa sävelet",
        octaveDown: "Oktaavi ⬇️",
        octaveUp: "Oktaavi ⬆️",
        transposeDown: "♭ -1",
        transposeUp: "♯ +1",
        fix1: "🤠1",
        fix2: "🤠2",
        undo: "↩️ Kumoa",
        errorLabel: "Sallittu virheprosentti:",
        bpmLabel: "BPM:",
        instrumentLabel: "Valitse soitin:",
        fujaraKeyLabel: "Fujaran sävellaji:",
        piano: "MidiPiano",
        flute: "{KEY}-fujara",
        warningsOk: "✅ Kaikki sävelet sopivat fujaralle",
        warningsErr: "⚠️ Sisältää outoja säveliä",
        sourceAll: "Kaikki lähteet",
        sourceSets: "Sessionsetit",
        sourceMelnets: "Melnets big file",
        sourceMisc: "Sekalaiset",
        sourceCheck: "Tarkistusnuotit",
        tuningText: "Vire: {KEY}-fujara (futujara)",
        origKeyDefault: "Alkuperäinen sävellaji: {KEY}-fujara (ei transponointia)",
        origKeyPrefix: "Alkuperäinen sävellaji: vaatisi ilman transponointia ",
        origKeySuffix: "-fujaran (transponoitu ",
        origKeySuffixEnd: " puoliaskelta)",
        
        infoTitle: "Nappien toiminnot",
        infoItems: [
            { class: "advanced-info", html: "<strong>Hae:</strong> Etsi biisin nimen, soittajan, tanssilajin tai paikan perusteella." },
            { class: "", html: "<strong>{KEY}-fujara:</strong> Perusasteikko {RANGE} ({KEY}-duuri). Sormituspallot nuottien alla päällekkäin, ylin reikä ylimpänä: ● kiinni, ○ auki, ◐ puolipeitto. × ei kuulu perusasteikkoon." },
            { class: "advanced-info", html: "<strong>Hae 2:</strong> Etsii kappaleita, joiden sävelistä 90% sopii fujaralle." },
            { class: "advanced-info", html: "<strong>Hae 3:</strong> Sama kuin Hae 2, mutta virheprosenttiraja säädetään liukusäätimellä." },
            { class: "", html: "<strong>Hae 4:</strong> Etsii kappaleita vaaditulla virheprosentilla ja suodattaa pois h2-säveltä korkeammat sävelet." },
            { class: "advanced-info", html: "<strong>Arvonta 🎲:</strong> Arvo täysin satunnainen kappale." },
            { class: "advanced-info", html: "<strong>Arvonta 2 🎲:</strong> Satunnainen kappale, joka sopii 100% fujaralle, pituus vähintään 5 tahtia, korkeus max d3." },
            { class: "advanced-info", html: "<strong>Arvonta 3 🎲:</strong> Satunnainen kappale \"Salli virheitä\" -säätimen mukaan, korkeus max h2." },
            { class: "", html: "<strong>Arvonta 4:</strong> Satunnainen kappale, joka korjataan automaattisesti {KEY}-fujaralla soitettavaksi." },
            { class: "", html: "<strong>Arvonta 5:</strong> Satunnainen kappale, joka korjataan automaattisesti {KEY}-fujaralla soitettavaksi niin, että {LEADFI}." },
            { class: "advanced-info", html: "<strong>🤠1:</strong> Pakottaa kaikki {KEY}-fujaralle mahdottomat sävelet lähimpään mahdolliseen säveleen." },
            { class: "advanced-info", html: "<strong>🤠2:</strong> Pakottaa kaikki {KEY}-fujaralle mahdottomat sävelet lähimpään mahdolliseen säveleen huomioiden sävelkulkuja." },
            { class: "", html: "<strong>Korjaa sävelet / 🤠3:</strong> Sama kuin 🤠2, mutta {LEADFI2}." },
            { class: "", html: "<strong>📂 / ❤️:</strong> Hallitse suosikkeja. Hakutuloksissa \"Lisää kaikki\" tallentaa koko listan kerralla." },
            { class: "advanced-info", html: "<strong>TheSession-haku:</strong> Hae suoraan TheSession.orgista." }
        ]
    },
    en: {
        title: "Fujara Tune Finder",
        infoBtnSimple: "Instructions",
        advancedBtn: "⚙️ Advanced tools",
        simpleBtn: "🎛️ Simple tools",
        searchPlaceholder: "Type search keyword...",
        searchBtn: "🔍 Search",
        searchSession: "🌍 Search TheSession.org",
        search2: "Search 2",
        search3: "Search 3",
        search4: "Search 4",
        rand: "🎲 Random",
        rand2: "🎲 2",
        rand3: "🎲 3",
        rand4: "Random 4",
        rand5: "Random 5",
        fixBtn3: "Fix notes",
        octaveDown: "Octave ⬇️",
        octaveUp: "Octave ⬆️",
        transposeDown: "♭ -1",
        transposeUp: "♯ +1",
        fix1: "🤠1",
        fix2: "🤠2",
        undo: "↩️ Undo",
        errorLabel: "Allowed error rate:",
        bpmLabel: "BPM:",
        instrumentLabel: "Select instrument:",
        fujaraKeyLabel: "Fujara key:",
        piano: "MidiPiano",
        flute: "{KEY} fujara",
        warningsOk: "✅ All notes fit the fujara",
        warningsErr: "⚠️ Contains unusual notes",
        sourceAll: "All sources",
        sourceSets: "Session sets",
        sourceMelnets: "Melnets big file",
        sourceMisc: "Miscellaneous",
        sourceCheck: "Check tunes",
        tuningText: "Tuning: {KEY} Fujara (Futujara)",
        origKeyDefault: "Original key: {KEY} fujara (no transposition)",
        origKeyPrefix: "Original key: would require a ",
        origKeySuffix: " fujara without transposition (transposed ",
        origKeySuffixEnd: " semitones)",

        infoTitle: "Button Functions",
        infoItems: [
            { class: "advanced-info", html: "<strong>Search:</strong> Search by tune name, player, dance type, or origin." },
            { class: "", html: "<strong>{KEY} fujara:</strong> Basic scale {RANGE} ({KEY} major). Fingering dots stacked below the notes, top hole on top: ● closed, ○ open, ◐ half-hole. × is outside the basic scale." },
            { class: "advanced-info", html: "<strong>Search 2:</strong> Finds tunes where 90% of notes fit the fujara." },
            { class: "advanced-info", html: "<strong>Search 3:</strong> Same as Search 2, but the error rate limit is set by the slider." },
            { class: "", html: "<strong>Search 4:</strong> Finds tunes with the required error rate and filters out notes higher than b2." },
            { class: "advanced-info", html: "<strong>Random 🎲:</strong> Pick a completely random tune." },
            { class: "advanced-info", html: "<strong>Random 2 🎲:</strong> Random tune fitting the flute 100%, min 5 measures, max height d3." },
            { class: "advanced-info", html: "<strong>Random 3 🎲:</strong> Random tune based on the \"allow errors\" slider, max height b2." },
            { class: "", html: "<strong>Random 4:</strong> Random tune automatically fixed for {KEY} fujara." },
            { class: "", html: "<strong>Random 5:</strong> Random tune automatically fixed for {KEY} fujara with {LEADEN}." },
            { class: "advanced-info", html: "<strong>🤠1:</strong> Forces all impossible notes to the nearest available note." },
            { class: "advanced-info", html: "<strong>🤠2:</strong> Forces all impossible notes to the nearest available note taking melody direction into account." },
            { class: "", html: "<strong>Fix notes / 🤠3:</strong> Same as 🤠2, but always converts {LEADEN2}." },
            { class: "", html: "<strong>📂 / ❤️:</strong> Manage favorites. In search results, \"Add all\" saves the entire list at once." },
            { class: "advanced-info", html: "<strong>TheSession Search:</strong> Search directly from TheSession.org." }
        ]
    }
};



var langToggleBtn = document.getElementById('langToggleBtn');
if (langToggleBtn) {
    langToggleBtn.onclick = function() {
        currentLang = (currentLang === 'fi') ? 'en' : 'fi';
        langToggleBtn.innerHTML = (currentLang === 'fi') ? '🇬🇧' : '🇫🇮';
        langToggleBtn.title = (currentLang === 'fi') ? 'Switch to English' : 'Vaihda suomeksi';
        updateLanguageTexts();
    };
}

// Täyttää käännöstekstien {KEY}/{RANGE}/{LEAD*} -paikkamerkit
// valitun sävellajin mukaan.
function fillFujaraText(text) {
    var ranges = { 'C': "C–c'", 'D': "D–d'", 'G': "G–g'", 'A': "A–a'" };
    var leadFi = { 'C': 'b-sävelet muutetaan h-säveliksi', 'D': 'c-sävelet muutetaan cis-säveliksi',
                   'G': 'f-sävelet muutetaan fis-säveliksi', 'A': 'g-sävelet muutetaan gis-säveliksi' };
    var leadFi2 = { 'C': 'muuttaa b-sävelet aina h-säveliksi', 'D': 'muuttaa c-sävelet aina cis-säveliksi',
                    'G': 'muuttaa f-sävelet aina fis-säveliksi', 'A': 'muuttaa g-sävelet aina gis-säveliksi' };
    var leadEn = { 'C': 'Bb notes changed to B', 'D': 'c notes changed to c#',
                   'G': 'f notes changed to f#', 'A': 'g notes changed to g#' };
    var leadEn2 = { 'C': 'Bb notes to B', 'D': 'c notes to c#',
                    'G': 'f notes to f#', 'A': 'g notes to g#' };
    return text.replace(/\{KEY\}/g, FUJARA_KEY_NAME)
               .replace(/\{RANGE\}/g, ranges[FUJARA_KEY_NAME])
               .replace(/\{LEADFI2\}/g, leadFi2[FUJARA_KEY_NAME])
               .replace(/\{LEADFI\}/g, leadFi[FUJARA_KEY_NAME])
               .replace(/\{LEADEN2\}/g, leadEn2[FUJARA_KEY_NAME])
               .replace(/\{LEADEN\}/g, leadEn[FUJARA_KEY_NAME]);
}

function updateLanguageTexts() {
    var t = translations[currentLang];
    
    // Otsikko
    var h1 = document.querySelector('.header-container h1');
    if (h1) h1.innerText = t.title;

    // Info-nappi (jos simple-tilassa)
    if (infoBtn && document.body.classList.contains('simple-mode')) {
        infoBtn.innerHTML = t.infoBtnSimple;
    }

    // Advanced / Simple -nappi
    if (toggleAdvBtn) {
        if (document.body.classList.contains('simple-mode')) {
            toggleAdvBtn.innerHTML = t.advancedBtn;
        } else {
            toggleAdvBtn.innerHTML = t.simpleBtn;
        }
    }

    // Hakukenttä ja pudotusvalikko
    var searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.placeholder = t.searchPlaceholder;

    var sourceFilter = document.getElementById('sourceFilter');
    if (sourceFilter) {
        var sourceTexts = { 'Kaikki': t.sourceAll, 'Sessionsetit': t.sourceSets,
                            'Melnets': t.sourceMelnets, 'Sekalaiset': t.sourceMisc,
                            'Tarkistusnuotit': t.sourceCheck };
        for (var oi = 0; oi < sourceFilter.options.length; oi++) {
            var opt = sourceFilter.options[oi];
            if (sourceTexts[opt.value]) opt.text = sourceTexts[opt.value];
        }
    }

// Copyright: Janne Ojajärvi www.janneojajarvi.com
    // Päänapit ja advanced-napit
    var safeSetText = (id, text) => { var el = document.getElementById(id); if (el) el.innerText = text; };

    safeSetText('searchBtn', t.searchBtn);
    safeSetText('searchTheSessionBtn', t.searchSession);
    safeSetText('searchStrictBtn', t.search2);
    safeSetText('searchStrictLimitedBtn', t.search3);
    safeSetText('searchStrictC3Btn', t.search4);
    safeSetText('randomBtn', t.rand);
    safeSetText('randomStrictBtn', t.rand2);
    safeSetText('randomStrictLimitedBtn', t.rand3);
    safeSetText('randomStrictFixBtn', t.rand4);
    safeSetText('randomStrictFixBtn5', t.rand5);
    
    if (document.body.classList.contains('simple-mode')) {
        safeSetText('fixNotesBtn3', t.fixBtn3);
    }

    safeSetText('octaveDown', t.octaveDown);
    safeSetText('octaveUp', t.octaveUp);
    safeSetText('transposeDown', t.transposeDown);
    safeSetText('transposeUp', t.transposeUp);
    safeSetText('fixNotesBtn', t.fix1);
    safeSetText('fixNotesBtn2', t.fix2);
    safeSetText('undoBtn', t.undo);

    // Labelit ja otsikot
   var labels = document.querySelectorAll('.controls label');
    labels.forEach(lbl => {
        if (lbl.innerText.includes("virheprosentti") || lbl.innerText.includes("error rate")) {
            if (lbl.childNodes && lbl.childNodes.length > 0) {
                lbl.childNodes[0].nodeValue = t.errorLabel + " ";
            }
        }
        if (lbl.innerText.includes("BPM")) {
            lbl.childNodes[0].nodeValue = t.bpmLabel + " ";
        }
        if (lbl.innerText.includes("soitin") || lbl.innerText.includes("instrument")) {
            lbl.childNodes[0].nodeValue = t.instrumentLabel + " ";
        }
    });

    // Soitinvalinnan vaihtoehdot
    var instSelect = document.getElementById('instrumentSelect');
    if (instSelect) {
        instSelect.options[0].text = t.piano;
        instSelect.options[1].text = fillFujaraText(t.flute);
    }

    var fujaraKeyLabel = document.getElementById('fujaraKeyLabel');
    if (fujaraKeyLabel) fujaraKeyLabel.innerText = t.fujaraKeyLabel;

    // Varoitustekstit (päivitetään nykyisen tilan mukaan)
    var warningDiv = document.getElementById('warnings');
    if (warningDiv && warningDiv.innerHTML.trim() !== "") {
        if (warningDiv.innerHTML.includes("sopivat") || warningDiv.innerHTML.includes("fit")) {
            warningDiv.innerHTML = t.warningsOk;
        } else if (warningDiv.innerHTML.includes("outoja") || warningDiv.innerHTML.includes("unusual")) {
            warningDiv.innerHTML = t.warningsErr;
        }
    }

    // --- VIREEN JA ALKUPERÄISEN SÄVELLAJIN PÄIVITYS ---
    var tuningGroup = document.querySelector('.controls strong');
    if (tuningGroup && (tuningGroup.innerText.includes("Vire") || tuningGroup.innerText.includes("Tuning"))) {
        tuningGroup.innerText = fillFujaraText(t.tuningText);
    }

    var originalKeyDisplay = document.getElementById('originalKeyDisplay');
    if (originalKeyDisplay && originalKeyDisplay.innerText.trim() !== "") {
        var trans = window.currentTranspose || 0;
        if (trans !== 0) {
            var transStr = trans > 0 ? "+" + trans : trans;
            var fujaraKey = getOriginalFujaraKey();
            originalKeyDisplay.innerText = t.origKeyPrefix + fujaraKey + t.origKeySuffix + transStr + t.origKeySuffixEnd;
        } else {
            originalKeyDisplay.innerText = fillFujaraText(t.origKeyDefault);
        }
    }

// Copyright: Janne Ojajärvi www.janneojajarvi.com
    // --- INFOTAULUN DYNAAMINEN LUOMINEN ---
    var infoModal = document.getElementById('infoModal');
    if (infoModal) {
        var h3 = infoModal.querySelector('h3');
        if (h3) h3.innerText = t.infoTitle;

        var ul = infoModal.querySelector('ul');
        if (ul && t.infoItems) {
            ul.innerHTML = ""; // Tyhjennetään vanhat listakohteet
            t.infoItems.forEach(item => {
                var li = document.createElement('li');
                li.style.marginBottom = "8px";
                if (item.class) li.className = item.class;
                li.innerHTML = fillFujaraText(item.html);
                ul.appendChild(li);
            });
        }
    }
}





function getPitchValue(noteName) {  
    var baseMap = { 'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11 };  
    var val = baseMap[noteName.toUpperCase()] || 0;  
    if (noteName === noteName.toLowerCase()) val += 12;   
    return val;  
}  

function getFilteredLibrary() {
    var filterValue = document.getElementById('sourceFilter').value;
    if (filterValue === "Kaikki") return window.tuneLibrary;
    return window.tuneLibrary.filter(item => item.sourceGroup === filterValue);
}

function getRelativeMajor(root, mode){
    var semitones = {'C':0,'C#':1,'Db':1,'D':2,'D#':3,'Eb':3,'E':4,'F':5,'F#':6,'Gb':6,'G':7,'G#':8,'Ab':8,'A':9,'A#':10,'Bb':10,'B':11,'Cb':11};
    // Suhteellinen duuri nimetään juuren kirjoitustavan mukaan: b-juuri -> b-duuri
    // (Db eikä C#, Gb eikä F#), #-juuri -> #-duuri. Muuten etumerkit osuvat
    // vääriin sävelkirjaimiin (esim. Ebdor luettaisiin C#-duurin ylennysillä).
    var reverseSharp = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
    var reverseFlat = ['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','Cb'];

    var val = semitones[root];
    if (val === undefined) return root;
    if (mode.includes("min") || mode === "m") val += 3;
    if (mode.includes("dor")) val -= 2;
    if (mode.includes("mix")) val -= 7;
    if (mode.includes("lyd")) val -= 5;
    if (mode.includes("phr")) val -= 4;
    if (mode.includes("loc")) val += 1;

    val = (val + 120) % 12;
    return (root.indexOf('#') !== -1 ? reverseSharp : reverseFlat)[val];
}
  
function getKeyAccidentals(key, mode) {
    mode = (mode || "").toLowerCase().trim();
    // Normalisoidaan juuri muotoon Eb/F#/Bb (ei EB), muuten b-sävellajeja
    // ei löydy taulukosta ja etumerkistö jää tyhjäksi.
    var k = key.charAt(0).toUpperCase() + key.slice(1).toLowerCase();
    var relativeMajorKey = getRelativeMajor(k, mode);
    
    var accidentals = {};
    var sharpsOrder = ['F', 'C', 'G', 'D', 'A', 'E', 'B'];
    var flatsOrder = ['B', 'E', 'A', 'D', 'G', 'C', 'F'];

    var sharpCounts = { 'G': 1, 'D': 2, 'A': 3, 'E': 4, 'B': 5, 'F#': 6, 'C#': 7 };
    var flatCounts = { 'F': 1, 'Bb': 2, 'Eb': 3, 'Ab': 4, 'Db': 5, 'Gb': 6, 'Cb': 7 };

    if (sharpCounts[relativeMajorKey]) {
        for (var i = 0; i < sharpCounts[relativeMajorKey]; i++) {
            accidentals[sharpsOrder[i]] = 1;
        }
    } else if (flatCounts[relativeMajorKey]) {
        for (var i = 0; i < flatCounts[relativeMajorKey]; i++) {
            accidentals[flatsOrder[i]] = -1;
        }
    }
    return accidentals;
}

function getOriginalFujaraKey() {
    var notes = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
    var defaultPitch = FUJARA_BASE_PITCH;
    var trans = window.currentTranspose || 0;
    var originalPitch = ((defaultPitch - trans) % 12 + 12) % 12;
    return notes[originalPitch];
}

function getTargetTranspositions(mode) {
    // Kohteet ovat kappaleen perussävelen sävelluokkia transponoinnin jälkeen.
    // Ensimmäinen kohde on moodi, joka sopii täsmälleen fujaran
    // D-duuriasteikkoon (D-duuri, A-miksolyydinen, E-doorinen, H-molli,
    // G-lyydinen, F#-fryyginen). Seuraavat ovat läheisiä sijoituksia, joissa
    // tyypillisesti vain yksi sävelluokka (c tai g#) jää korjattavaksi,
    // mutta kappale voi asettua paremmin fujaran keskialueelle.
    mode = (mode || "").toLowerCase();
    var base = FUJARA_BASE_PITCH;
    var targets;
    if (mode.includes("mix")) {
        targets = [base + 7, base, base + 2];
    } else if (mode.includes("lyd")) {
        targets = [base + 5, base, base - 2];
    } else if (mode.includes("dor")) {
        targets = [base + 2, base + 7, base + 9];
    } else if (mode.includes("phr")) {
        targets = [base + 4, base + 9, base + 2];
    } else if (mode.includes("loc")) {
        targets = [base + 11, base + 4];
    } else if (mode.includes("min") || mode === "m") {
        targets = [base + 9, base + 2, base + 7];
    } else {
        targets = [base, base + 7, base + 5];
    }
    return targets.map(function(v) { return ((v % 12) + 12) % 12; });
}

function autoTransposeFromKey(abc) {
    var keyMatch = abc.match(/^K:\s*([A-G][b#]?)\s*([a-zA-Z]*)/m);
    if (!keyMatch) return;

    var startNote = keyMatch[1].toUpperCase();
    var mode = (keyMatch[2] || "").toLowerCase().trim();

    var semitones = {'C':0,'C#':1,'Db':1,'D':2,'D#':3,'Eb':3,'E':4,'F':5,'F#':6,'Gb':6,'G':7,'G#':8,'Ab':8,'A':9,'A#':10,'Bb':10,'B':11};
    var startVal = semitones[startNote] || 0;
    var targets = getTargetTranspositions(mode);

    var bestScore = 999;
    var bestOct = 0;
    var bestTrans = 0;

    targets.forEach((targetVal, targetIndex) => {
        var transOptions = [
            targetVal - startVal,          
            (targetVal - startVal) + 12,   
            (targetVal - startVal) - 12    
        ];

        transOptions.forEach(trans => {
            [-1, 0, 1].forEach(oct => {
                var rate = countErrorRate(abc, trans, oct);
                // Suositaan täsmälleen asteikkoon sopivaa kohdetta ja
                // keskialuetta (oktaavi 0) matalimman sijoituksen sijaan.
                var penalty = (Math.abs(oct) * 0.05) + (Math.abs(trans) * 0.01) + (targetIndex * 0.03);
                if (targetIndex === 0) penalty -= 0.05;
                var currentScore = rate + penalty;
                
                if (currentScore < bestScore) {
                    bestScore = currentScore;
                    bestOct = oct;
                    bestTrans = trans;
                }
            });
        });
    });

    window.currentOctave = bestOct;
    window.currentTranspose = bestTrans;
}


function processAbc() {
    var raw = abcInput.value;
    var songName = "Fujarakappale";
    var titleMatch = raw.match(/^T:\s*(.*)/m);
    if (titleMatch && titleMatch[1].trim() !== "") {
        songName = titleMatch[1].trim().replace(/[\/\\:\*\?"<>\|]/g, "_");
    }
    document.title = songName;
	
    var baseShift = FUJARA_BASE_PITCH;

    if (octaveDisplay) octaveDisplay.innerText = window.currentOctave;  
    if (transposeDisplay) transposeDisplay.innerText = window.currentTranspose;  
    if (tempoDisplay) tempoDisplay.innerText = tempoSlider.value;  
      
    var hasErrors = false;  
    var finalAbc = "";  

    var keyAccidentals = {}; 
    var barAccidentals = {}; 
      
    var lines = raw.split('\n');  
    for (var i = 0; i < lines.length; i++) {  
        // POISTETAAN RIVIN LOPUN KENOVIIVA ( \ ) ja ylimääräiset välilyönnit automaattisesti
        var line = lines[i].replace(/\\\s*$/, '').trim();  
        
        // UUSI SUODATUS: Ohitetaan tyhjät rivit, vanhat tabulatuurit (w:) sekä kommentti- ja direktiivirivit (%)
        if (line === "" || line.startsWith('w:') || line.startsWith('%')) {
            continue;  
        }
          
        if (/^[A-Z]:/.test(line) && !line.startsWith('|:')) {  
            if (line.startsWith("Q:")) {
                finalAbc += "Q:1/4=" + tempoSlider.value + "\n";
                continue;
            }  
            if (line.startsWith('K:')) {  
                var keyMatch = line.match(/^K:\s*([A-G][b#]?)\s*(.*)/i);  
                if (keyMatch) {
                    var keyBase = keyMatch[1];         
                    var modeStr = keyMatch[2].trim();   
                    keyAccidentals = getKeyAccidentals(keyBase, modeStr);
                }  
                finalAbc += line.trim() + " octave=" + window.currentOctave + "\n";
            } else {
                finalAbc += line + "\n";
            }
            continue;
        }

        var wLines = ["w:", "w:", "w:"];  
        var foundNotes = false;  
        var noteRegex = /([|])|([\^_=]?)([A-Ga-g])([,']*)([0-9\/]*)/g;  
        var match;  
          
        while ((match = noteRegex.exec(line)) !== null) {  
            foundNotes = true;  
            if (match[1] === '|') {
                barAccidentals = {};
                continue; 
            }
            
            var acc = match[2]; 
            var noteName = match[3]; 
            var octs = match[4];  
            var v = getPitchValue(noteName);  
            var stepInOctave = noteName.toUpperCase();

            if (acc === '^') {
                v++;
                barAccidentals[stepInOctave] = 1;
            } else if (acc === '_') {
                v--;
                barAccidentals[stepInOctave] = -1;
            } else if (acc === '=') {
                barAccidentals[stepInOctave] = 0;
            } else {
                if (barAccidentals.hasOwnProperty(stepInOctave)) {
                    v += barAccidentals[stepInOctave];
                } else if (keyAccidentals[stepInOctave]) {
                    v += keyAccidentals[stepInOctave];
                }
            }  

            for (var j = 0; j < octs.length; j++) {  
                if (octs[j] === ',') v -= 12; 
                if (octs[j] === "'") v += 12;  
            }  
              
            var step = v + (window.currentOctave * 12) + window.currentTranspose - baseShift;
            var sym = fujaraFingerings[step] || "×××";

            if (allowedNotes.indexOf(step) === -1) hasErrors = true;
            for (var h = 0; h < 3; h++) {
                wLines[h] += " " + sym.charAt(h);
            }
        }  
        finalAbc += line + "\n";  
        if (foundNotes) finalAbc += wLines.join("\n") + "\n";  
    }  

    if (!finalAbc.includes("Q:")) {
        finalAbc = finalAbc.replace(/M:[^\n]*/, function(m){
            return m + "\nQ:1/4=" + tempoSlider.value;
        });
    }

// Copyright: Janne Ojajärvi www.janneojajarvi.com
    // --- KÄYTETÄÄN TÄSSÄ KÄÄNNÖSSANAKIRJAA ---
    var t = (typeof translations !== 'undefined' && translations[window.currentLang]) ? translations[window.currentLang] : translations.fi;

    var originalKeyDisplay = document.getElementById('originalKeyDisplay');
    if (originalKeyDisplay) {
        var fujaraKey = getOriginalFujaraKey();
        var trans = window.currentTranspose || 0;
        
        if (trans !== 0) {
            var transStr = trans > 0 ? "+" + trans : trans;
            originalKeyDisplay.innerText = t.origKeyPrefix + fujaraKey + t.origKeySuffix + transStr + t.origKeySuffixEnd;
        } else {
            originalKeyDisplay.innerText = fillFujaraText(t.origKeyDefault);
        }
    }

    if (window.ABCJS) {  
        visualObj = ABCJS.renderAbc("paper", finalAbc, {  
            responsive: 'resize',  
            scale: 0.8,          
            staffwidth: 740, 
            paddingbottom: 0,   
            paddingtop: 20,      
            add_classes: true,  
            visualTranspose: window.currentTranspose,  
            boostOctave: window.currentOctave,  
            wrap: {
                minSpacing: 1.5,
                maxSpacing: 2.5,
                preferredMeasuresPerLine: 4 
            }
        })[0];  

        if (synthControl && visualObj) {  
            var audioParams = window.getAudioOptions();
            var ctx = new (window.AudioContext || window.webkitAudioContext)();
            if (audioParams.program === 73) {
                var realDestination = ctx.destination;
                var masterBus = ctx.createGain(); 
                var convolver = ctx.createConvolver();
                var reverbGain = ctx.createGain();
                reverbGain.gain.value = 0.6; 
                
                var rate = ctx.sampleRate;
                var length = rate * 2.5; 
                var impulse = ctx.createBuffer(2, length, rate);
                var left = impulse.getChannelData(0);
                var right = impulse.getChannelData(1);
                for (var i = 0; i < length; i++) {
                    var decay = Math.exp(-i / (rate * 0.8)); 
                    left[i] = (Math.random() * 2 - 1) * decay;
                    right[i] = (Math.random() * 2 - 1) * decay;
                }
                convolver.buffer = impulse;

                masterBus.connect(realDestination);      
                masterBus.connect(convolver);            
                convolver.connect(reverbGain);           
                reverbGain.connect(realDestination);     

                Object.defineProperty(ctx, 'destination', {
                    value: masterBus,
                    writable: false
                });
            }
            
            synth.init({  
                audioContext: ctx,  
                visualObj: visualObj,
                options: audioParams 
            }).then(function() {  
                synthControl.setTune(visualObj, true, audioParams).then(function() {
                    synthControl.restart(); 
                });  
            }).catch(function(err) {
                console.warn("Soittimen alustus odottaa klikkausta:", err);
            });
        }
    }
    if (warningDiv) {
        warningDiv.innerHTML = hasErrors ? t.warningsErr : t.warningsOk;
    }
    updateAbcDownload(finalAbc);
    // Copyright: Janne Ojajärvi www.janneojajarvi.com
    // Päivitetään kieli heti perään, jotta napit ja tekstit pysyvät oikealla kielellä
    if (typeof updateLanguageTexts === "function") {
        updateLanguageTexts();
    }
}


document.getElementById('octaveUp').onclick = function() { window.currentOctave++; processAbc(); };  
document.getElementById('octaveDown').onclick = function() { window.currentOctave--; processAbc(); };  
document.getElementById('transposeUp').onclick = function() { window.currentTranspose++; processAbc(); };  
document.getElementById('transposeDown').onclick = function() { window.currentTranspose--; processAbc(); };  
if (baseNoteSelect) baseNoteSelect.onchange = processAbc;   

function replaceTransposedNotesSmart(conditionFn, shiftFn) {
    var abcInput = document.getElementById('abcInput');
    if (!abcInput) return;

    window.lastOriginalAbc = abcInput.value;
    if (typeof showUndo === "function") showUndo();

    var pitchNames = ['C','^C','D','^D','E','F','^F','G','^G','A','^A','B'];
    var lines = abcInput.value.split('\n');
    var keyAccidentals = {};
    var barAccidentals = {};

    var fixedLines = lines.map(function(line) {
        var trimmed = line.trim();
        if (trimmed.startsWith('w:') || trimmed.startsWith('%')) return line;
        if (/^[A-Z]:/.test(trimmed) && !trimmed.startsWith('|:')) {
            if (trimmed.startsWith('K:')) {
                var keyMatch = trimmed.match(/^K:\s*([A-G][b#]?)\s*(.*)/i);
                if (keyMatch) keyAccidentals = getKeyAccidentals(keyMatch[1], keyMatch[2].trim());
            }
            return line;
        }

        barAccidentals = {};
        return line.replace(/([|])|([\^_=]?)([A-Ga-g])([,']*)([0-9\/]*)/g,
        function(match, bar, acc, note, octs, dur) {
            if (bar === '|') {
                barAccidentals = {};
                return match;
            }
            var v = getPitchValue(note);
            var stepInOctave = note.toUpperCase();
            if (acc === '^') { v++; barAccidentals[stepInOctave] = 1; }
            else if (acc === '_') { v--; barAccidentals[stepInOctave] = -1; }
            else if (acc === '=') { barAccidentals[stepInOctave] = 0; }
            else if (barAccidentals.hasOwnProperty(stepInOctave)) v += barAccidentals[stepInOctave];
            else if (keyAccidentals[stepInOctave]) v += keyAccidentals[stepInOctave];

            for (var j = 0; j < octs.length; j++) {
                if (octs[j] === ',') v -= 12;
                if (octs[j] === "'") v += 12;
            }

            var currentTransposedStep = v + (window.currentOctave * 12) + window.currentTranspose - FUJARA_BASE_PITCH;
            var pitchClass = ((currentTransposedStep % 12) + 12) % 12;

            if (conditionFn(currentTransposedStep, pitchClass, note, octs)) {
                var newTransposedStep = shiftFn(currentTransposedStep, pitchClass, note, octs);
                var newPitch = (newTransposedStep + FUJARA_BASE_PITCH) - (window.currentOctave * 12) - window.currentTranspose;
                var absPitch = ((newPitch % 12) + 12) % 12;
                var octShift = Math.floor(newPitch / 12);
                var rawName = pitchNames[absPitch];

                var finalAcc = "";
                if (rawName.startsWith('^')) {
                    finalAcc = "^";
                    rawName = rawName.substring(1);
                } else if (keyAccidentals[rawName.toUpperCase()] || barAccidentals[rawName.toUpperCase()]) {
                    finalAcc = "=";
                }

                if (octShift > 0) {
                    rawName = rawName.toLowerCase();
                    octShift--;
                }
                var octaveMarks = (octShift > 0) ? "'".repeat(octShift) : (octShift < 0 ? ",".repeat(Math.abs(octShift)) : "");

                return finalAcc + rawName + octaveMarks + dur;
            }
            return match;
        });
    });

    abcInput.value = fixedLines.join('\n');
    if (typeof processAbc === "function") processAbc();
}

// Pikakorjaukset fujaran perusasteikon ulkopuolisille sävelille.
// pitchClass on sävelluokka suhteessa perussäveleen: johtosävelen
// alapuolinen = 10, molliterssi = 3, ylinouseva kvartti = 6.
// Nappien tekstit päivittyvät sävellajin mukaan (updateQuickFixLabels).
const btnCtoCsharp = document.getElementById('fixCtoCsharp');
if (btnCtoCsharp) {
    btnCtoCsharp.onclick = function() {
        replaceTransposedNotesSmart(
            function(step, pClass) { return pClass === 10; },
            function(step, pClass) { return step + 1; }
        );
    };
}

const btnFtoFsharp = document.getElementById('fixFtoFsharp');
if (btnFtoFsharp) {
    btnFtoFsharp.onclick = function() {
        replaceTransposedNotesSmart(
            function(step, pClass) { return pClass === 3; },
            function(step, pClass) { return step + 1; }
        );
    };
}

const btnGsharpToG = document.getElementById('fixGsharpToG');
if (btnGsharpToG) {
    btnGsharpToG.onclick = function() {
        replaceTransposedNotesSmart(
            function(step, pClass) { return pClass === 6; },
            function(step, pClass) { return step - 1; }
        );
    };
}

// --- FUJARAN SÄVELLAAJIN VAIHTO (C / D / G / A, oletus D) ---
var FUJARA_SCALE_ABC = {
    'C': "X:1\nT:C-fujaran perusasteikko\nL:1/4\nM:4/4\nZ:www.janneojajarvi.com\nK:C\nC D E F | G A B c | d e f g | a b c'4 | c' b a g | f e d c | B A G F | E D C4 |]",
    'D': "X:1\nT:D-fujaran perusasteikko\nL:1/4\nM:4/4\nZ:www.janneojajarvi.com\nK:D\nD E F G | A B c d | e f g a | b c' d'4 | d' c' b a | g f e d | c B A G | F E D4 |]",
    'G': "X:1\nT:G-fujaran perusasteikko\nL:1/4\nM:4/4\nZ:www.janneojajarvi.com\nK:G\nG A B c | d e f g | a b c' d' | e' f' g'4 | g' f' e' d' | c' b a g | f e d c | B A G4 |]",
    'A': "X:1\nT:A-fujaran perusasteikko\nL:1/4\nM:4/4\nZ:www.janneojajarvi.com\nK:A\nA B c d | e f g a | b c' d' e' | f' g' a'4 | a' g' f' e' | d' c' b a | g f e d | c B A4 |]"
};
var FUJARA_QUICK_FIX_LABELS = {
    'C': ['Bb \u2794 B', 'Eb \u2794 E', 'F# \u2794 F'],
    'D': ['C \u2794 C#', 'F \u2794 F#', 'G# \u2794 G'],
    'G': ['F \u2794 F#', 'Bb \u2794 B', 'C# \u2794 C'],
    'A': ['G \u2794 G#', 'C \u2794 C#', 'D# \u2794 D']
};

function updateQuickFixLabels() {
    var labels = FUJARA_QUICK_FIX_LABELS[FUJARA_KEY_NAME];
    var ids = ['fixCtoCsharp', 'fixFtoFsharp', 'fixGsharpToG'];
    ids.forEach(function(id, i) {
        var btn = document.getElementById(id);
        if (btn) btn.innerText = labels[i];
    });
}

function setFujaraKey(keyName) {
    if (!FUJARA_KEYS.hasOwnProperty(keyName)) return;
    FUJARA_KEY_NAME = keyName;
    FUJARA_BASE_PITCH = FUJARA_KEYS[keyName];
    updateQuickFixLabels();
    var abcInputEl = document.getElementById('abcInput');
    if (abcInputEl) {
        if (/perusasteikko/i.test(abcInputEl.value)) {
            // Aloitusesimerkki vaihdetaan uuden sävellajin asteikkoon.
            abcInputEl.value = FUJARA_SCALE_ABC[keyName];
            window.currentOctave = 0;
            window.currentTranspose = 0;
        } else {
            // Nykyinen kappale sovitetaan uudelleen uuteen sävellajiin.
            autoTransposeFromKey(abcInputEl.value);
        }
    }
    processAbc();
}

var fujaraKeySelect = document.getElementById('fujaraKeySelect');
if (fujaraKeySelect) {
    fujaraKeySelect.value = FUJARA_KEY_NAME;
    fujaraKeySelect.onchange = function() { setFujaraKey(fujaraKeySelect.value); };
}
updateQuickFixLabels();

document.getElementById('randomStrictLimitedBtn').onclick = function() {
    hideUndo();
    randomStrictSearchLimited();
};

document.getElementById('searchBtn').onclick = function() { 
    hideUndo();
    smartSearch(false); 
};
  
var randomStrictBtn = document.getElementById('randomStrictBtn');
if (randomStrictBtn) {
    randomStrictBtn.onclick = function() {
        hideUndo();
        randomStrictSearch();
    };
}
  
document.getElementById('randomBtn').onclick = function() {   
    hideUndo();
    smartSearch(true);
};

document.getElementById('printBtn').onclick = function() {
    window.print();
};

var errorRateSlider = document.getElementById('errorRateSlider');
var errorValDisplay = document.getElementById('errorValDisplay');

if (errorRateSlider && errorValDisplay) {
    // Asetetaan alkutila
    errorValDisplay.innerText = errorRateSlider.value;
    
    // Kuunnellaan muutoksia
    errorRateSlider.oninput = function() {
        errorValDisplay.innerText = this.value;
    };
}



document.getElementById('randomStrictFixBtn').onclick = function() {
    hideUndo();
    randomStrictSearchLimited();
    setTimeout(function() {
        var abcInput = document.getElementById('abcInput');
        lastOriginalAbc = abcInput.value;
        var fixBtn = document.getElementById('fixNotesBtn2');
        if (fixBtn) {
            fixBtn.onclick();
        }
        if (typeof processAbc === "function") processAbc();

        if (document.body.classList.contains('focus-mode')) {
            setTimeout(function() {
                if (synthControl) {
                    synthControl.play();
                }
            }, 100);
        }
    }, 70); 
};

function getSafeFavorites() {
    try {
        var data = JSON.parse(localStorage.getItem('fujaraFavorites') || '[]');
        return Array.isArray(data) ? data : [];
    } catch(e) {
        console.error("Suosikkien luku epäonnistui, nollataan lista.");
        return [];
    }
}

document.getElementById('addFavBtn').onclick = function() {
    var currentName = "Nimetön kappale";
    var titleMatch = abcInput.value.match(/^T:\s*(.*)/m);
    if (titleMatch) currentName = titleMatch[1].trim();

    var favorites = getSafeFavorites();
    if (favorites.some(f => f.abc === abcInput.value)) {
        alert("Kappale on jo suosikeissasi!");
        return;
    }

    favorites.push({
        name: currentName,
        abc: abcInput.value,
        trans: window.currentTranspose || 0,
        oct: window.currentOctave || 0
    });

    localStorage.setItem('fujaraFavorites', JSON.stringify(favorites));
    alert("⭐ Tallennettu suosikkeihin!");
};

document.getElementById('remFavBtn').onclick = function() {
    var favorites = getSafeFavorites();
    var initialLength = favorites.length;
    favorites = favorites.filter(f => f.abc !== abcInput.value);

    if (favorites.length === initialLength) {
        alert("Tätä kappaletta ei löytynyt suosikeista.");
    } else {
        localStorage.setItem('fujaraFavorites', JSON.stringify(favorites));
        alert("🗑️ Poistettu suosikeista.");
    }
};

document.getElementById('showFavsBtn').onclick = function() {
    hideUndo();
    var favorites = getSafeFavorites();
    var resultsDiv = document.getElementById('searchResults');
    
    if (favorites.length === 0) {
        resultsDiv.innerHTML = "<div style='padding:20px;'>Suosikkilistasi on tyhjä.</div>";
        resultsDiv.style.display = "block";
        return;
    }

    var formattedFavs = favorites.map(f => ({
        item: { 
            name: "⭐ " + (f.name || "Nimetön"), 
            abc: f.abc 
        },
        trans: f.trans || 0,
        oct: f.oct || 0,
        info: "Suosikki"
    }));

    resultsDiv.style.display = "block";
    renderResults(formattedFavs);
};

tempoSlider.oninput = processAbc;  
abcInput.oninput = processAbc;  

// Copyright: Janne Ojajärvi www.janneojajarvi.com
// Päivitetään virheprosentin lukema lennosta liukusäädintä siirrettäessä
var errorRateSlider = document.getElementById('errorRateSlider');
var errorValDisplay = document.getElementById('errorValDisplay');

if (errorRateSlider && errorValDisplay) {
    errorRateSlider.oninput = function() {
        errorValDisplay.innerText = this.value;
    };
}
  
window.undoFix = function() {
    if (lastOriginalAbc) {
        document.getElementById('abcInput').value = lastOriginalAbc;
        processAbc(); 
        document.getElementById('undoBtn').style.display = 'none'; 
    }
};

document.getElementById('undoBtn').onclick = window.undoFix;

function showUndo() {
    var btn = document.getElementById('undoBtn');
    if (btn) btn.style.display = 'inline-block';
}

function hideUndo() {
    var btn = document.getElementById('undoBtn');
    if (btn) btn.style.display = 'none';
}

document.getElementById('fixNotesBtn').onclick = function() {
    lastOriginalAbc = abcInput.value;
    showUndo();

    var playable = allowedNotes;
    var pitchNames = ['C','^C','D','^D','E','F','^F','G','^G','A','^A','B'];
    var lines = abcInput.value.split('\n');
    var keyAccidentals = {};
    var barAccidentals = {};

    var fixedLines = lines.map(function(line){
        var trimmed = line.trim();
        if (trimmed.startsWith('w:') || trimmed.startsWith('%')) return line;
        if (/^[A-Z]:/.test(trimmed) && !trimmed.startsWith('|:')) {
            if (trimmed.startsWith('K:')) {
                var keyMatch = trimmed.match(/^K:\s*([A-G][b#]?)\s*(.*)/i);
                if (keyMatch) keyAccidentals = getKeyAccidentals(keyMatch[1], keyMatch[2].trim());
            }
            return line;
        }

        barAccidentals = {};
        return line.replace(/([|])|([\^_=]?)([A-Ga-g])([,']*)([0-9\/]*)/g,
        function(match, bar, acc, note, octs, dur){
            if (bar === '|') {
                barAccidentals = {};
                return match;
            }
            var v = getPitchValue(note);
            var stepInOctave = note.toUpperCase();
            if (acc === '^') { v++; barAccidentals[stepInOctave] = 1; }
            else if (acc === '_') { v--; barAccidentals[stepInOctave] = -1; }
            else if (acc === '=') { barAccidentals[stepInOctave] = 0; }
            else if (barAccidentals.hasOwnProperty(stepInOctave)) v += barAccidentals[stepInOctave];
            else if (keyAccidentals[stepInOctave]) v += keyAccidentals[stepInOctave];

            for (var j=0;j<octs.length;j++){
                if (octs[j]===',') v-=12;
                if (octs[j]==="'") v+=12;
            }

            var step = v + (window.currentOctave*12) + window.currentTranspose - FUJARA_BASE_PITCH;
            if (playable.indexOf(step) !== -1) return match;

            var nearest = playable.reduce(function(prev,curr){
                return Math.abs(curr-step) < Math.abs(prev-step) ? curr : prev;
            });

            var newPitch = (nearest + FUJARA_BASE_PITCH) - (window.currentOctave*12) - window.currentTranspose;
            var octave = Math.floor(newPitch/12);
            var pitch = ((newPitch%12)+12)%12;
            var noteName = pitchNames[pitch];
            var finalAcc = "";
            if (noteName.startsWith('^')) {
                finalAcc = "^";
                noteName = noteName.substring(1);
            } else if (keyAccidentals[noteName.toUpperCase()] || barAccidentals[noteName.toUpperCase()]) {
                finalAcc = "=";
            }
            if (octave > 0) {
                noteName = noteName.toLowerCase();
                octave--;
            }
            var octaveMarks = "";
            if (octave > 0) octaveMarks = "'".repeat(octave);
            if (octave < 0) octaveMarks = ",".repeat(-octave);

            return finalAcc + noteName + octaveMarks + dur;
        });
    });

    abcInput.value = fixedLines.join('\n');
    processAbc();
};




// Copyright: Janne Ojajärvi www.janneojajarvi.com
// "Korjaa2"-nappi (Musikaalinen logiikka + sävellajin huomiointi)
document.getElementById('fixNotesBtn2').onclick = function() {
    lastOriginalAbc = document.getElementById('abcInput').value;
    showUndo();
    
    var abcInput = document.getElementById('abcInput');
    var playable = allowedNotes;
    var pitchNames = ['C','^C','D','^D','E','F','^F','G','^G','A','^A','B'];
    var lines = abcInput.value.split('\n');
    
    var keyAccidentals = {};
    var barAccidentals = {};
    var allNotesTransposed = [];

    // 1. KERÄTÄÄN KAIKKI NUOTIT TRANSPONOITUNA (Sävellaji ja tahtiviivat huomioiden)
    lines.forEach(line => {
        var trimmed = line.trim();
        if (trimmed.startsWith('w:') || trimmed.startsWith('%')) return;
        if (/^[A-Z]:/.test(trimmed) && !trimmed.startsWith('|:')) {
            if (trimmed.startsWith('K:')) {
                var keyMatch = trimmed.match(/^K:\s*([A-G][b#]?)\s*(.*)/i);
                if (keyMatch) {
                    keyAccidentals = getKeyAccidentals(keyMatch[1], keyMatch[2].trim());
                }
            }
            return;
        }

        barAccidentals = {};
        var m;
        var noteRegex = /([|])|([\^_=]?)([A-Ga-g])([,']*)([0-9\/]*)/g;
        while ((m = noteRegex.exec(line)) !== null) {
            if (m[1] === '|') {
                barAccidentals = {};
                continue;
            }
            var acc = m[2];
            var noteName = m[3];
            var octs = m[4];
            var v = getPitchValue(noteName);
            var stepInOctave = noteName.toUpperCase();

            if (acc === '^') {
                v++;
                barAccidentals[stepInOctave] = 1;
            } else if (acc === '_') {
                v--;
                barAccidentals[stepInOctave] = -1;
            } else if (acc === '=') {
                barAccidentals[stepInOctave] = 0;
            } else {
                if (barAccidentals.hasOwnProperty(stepInOctave)) {
                    v += barAccidentals[stepInOctave];
                } else if (keyAccidentals[stepInOctave]) {
                    v += keyAccidentals[stepInOctave];
                }
            }

            for (var j = 0; j < octs.length; j++) {
                if (octs[j] === ',') v -= 12;
                if (octs[j] === "'") v += 12;
            }
            allNotesTransposed.push(v + (window.currentOctave * 12) + window.currentTranspose - FUJARA_BASE_PITCH);
        }
    });

    var globalNoteCounter = 0;
    var lastStep = null;
    keyAccidentals = {};

    // 2. KÄSITELLÄÄN RIVIT
    var fixedLines = lines.map(function(line){
        var trimmed = line.trim();
        if (trimmed.startsWith('w:') || trimmed.startsWith('%')) return line;
        if (/^[A-Z]:/.test(trimmed) && !trimmed.startsWith('|:')) {
            if (trimmed.startsWith('K:')) {
                var keyMatch = trimmed.match(/^K:\s*([A-G][b#]?)\s*(.*)/i);
                if (keyMatch) {
                    keyAccidentals = getKeyAccidentals(keyMatch[1], keyMatch[2].trim());
                }
            }
            return line;
        }

        barAccidentals = {};
        return line.replace(/([|])|([\^_=]?)([A-Ga-g])([,']*)([0-9\/]*)/g, function(match, bar, acc, note, octs, dur){
            if (bar === '|') {
                barAccidentals = {};
                return match;
            }

            var v = getPitchValue(note);
            var stepInOctave = note.toUpperCase();

            if (acc === '^') {
                v++;
                barAccidentals[stepInOctave] = 1;
            } else if (acc === '_') {
                v--;
                barAccidentals[stepInOctave] = -1;
            } else if (acc === '=') {
                barAccidentals[stepInOctave] = 0;
            } else {
                if (barAccidentals.hasOwnProperty(stepInOctave)) {
                    v += barAccidentals[stepInOctave];
                } else if (keyAccidentals[stepInOctave]) {
                    v += keyAccidentals[stepInOctave];
                }
            }

            for (var j = 0; j < octs.length; j++) {
                if (octs[j] === ',') v -= 12;
                if (octs[j] === "'") v += 12;
            }

            var step = v + (window.currentOctave * 12) + window.currentTranspose - FUJARA_BASE_PITCH;
            var nextStepInSong = allNotesTransposed[globalNoteCounter + 1];
            globalNoteCounter++;

            // Jos nuotti on jo soitettavissa perusasteikolla, ei muuteta
            if (playable.indexOf(step) !== -1) {
                lastStep = step;
                return match;
            }

            var bestReplacement = playable.reduce(function(prev, curr) {
                    var scorePrev = Math.abs(prev - step);
                    var scoreCurr = Math.abs(curr - step);

                    // Melodian suunta
                    if (lastStep !== null) {
                        var originalDir = step - lastStep; 
                        var newDir = curr - lastStep;
                        if ((originalDir > 0 && newDir > 0) || (originalDir < 0 && newDir < 0)) scoreCurr -= 1.0;
                    }

                    // Toiston esto (Anti-repeteetio)
                    if (nextStepInSong !== undefined && curr === nextStepInSong) {
                        if (step !== nextStepInSong) scoreCurr += 10.0;
                    }

                    // Perussävelten veto
                    if (curr % 12 === 7) scoreCurr -= 1.0; // A
                    if (curr % 12 === 0) scoreCurr -= 0.8; // D

                    // Ylennysten välttely

                    return scoreCurr < scorePrev ? curr : prev;
                });

            lastStep = bestReplacement;

            // Muunnos takaisin ABC:ksi (huomioiden sävellajin etumerkki!)
            var newPitch = (bestReplacement + FUJARA_BASE_PITCH) - (window.currentOctave * 12) - window.currentTranspose;
            var absPitch = ((newPitch % 12) + 12) % 12;
            var octShift = Math.floor(newPitch / 12);
            var rawName = pitchNames[absPitch];
            
            var finalAcc = "";
            if (rawName.startsWith('^')) { 
                finalAcc = "^"; 
                rawName = rawName.substring(1); 
            }

            // Jos sävellajissa tämä kirjain on oletuksena alennettu/ylennetty (esim. F-duurin B on bb),
            // mutta halutaan puhdas sävel (esim. =b, joka soi transponoituna g#:nä), lisätään palautusmerkki '='
            var targetBaseLetter = rawName.toUpperCase();
            if (finalAcc === "" && keyAccidentals[targetBaseLetter]) {
                finalAcc = "=";
            }
            
            if (octShift > 0) {
                rawName = rawName.toLowerCase();
                octShift--;
            }
            var octaveMarks = (octShift > 0) ? "'".repeat(octShift) : (octShift < 0 ? ",".repeat(Math.abs(octShift)) : "");
            
            return finalAcc + rawName + octaveMarks + dur;
        });
    });

    abcInput.value = fixedLines.join('\n');
    if (typeof processAbc === "function") processAbc();
};










// Copyright: Janne Ojajärvi www.janneojajarvi.com

document.getElementById('fixNotesBtn3').onclick = function() {
    lastOriginalAbc = document.getElementById('abcInput').value;
    showUndo();
    
    var abcInput = document.getElementById('abcInput');
    var playable = allowedNotes;
    var pitchNames = ['C','^C','D','^D','E','F','^F','G','^G','A','^A','B'];
    var lines = abcInput.value.split('\n');
    
    var keyAccidentals = {};
    var barAccidentals = {};
    var allNotesTransposed = [];

    // 1. KERÄTÄÄN KAIKKI NUOTIT TRANSPONOITUNA (Sävellaji ja tahtiviivat huomioiden)
    lines.forEach(line => {
        var trimmed = line.trim();
        if (trimmed.startsWith('w:') || trimmed.startsWith('%')) return;
        if (/^[A-Z]:/.test(trimmed) && !trimmed.startsWith('|:')) {
            if (trimmed.startsWith('K:')) {
                var keyMatch = trimmed.match(/^K:\s*([A-G][b#]?)\s*(.*)/i);
                if (keyMatch) {
                    keyAccidentals = getKeyAccidentals(keyMatch[1], keyMatch[2].trim());
                }
            }
            return;
        }

        barAccidentals = {};
        var m;
        var noteRegex = /([|])|([\^_=]?)([A-Ga-g])([,']*)([0-9\/]*)/g;
        while ((m = noteRegex.exec(line)) !== null) {
            if (m[1] === '|') {
                barAccidentals = {};
                continue;
            }
            var acc = m[2];
            var noteName = m[3];
            var octs = m[4];
            var v = getPitchValue(noteName);
            var stepInOctave = noteName.toUpperCase();

            if (acc === '^') {
                v++;
                barAccidentals[stepInOctave] = 1;
            } else if (acc === '_') {
                v--;
                barAccidentals[stepInOctave] = -1;
            } else if (acc === '=') {
                barAccidentals[stepInOctave] = 0;
            } else {
                if (barAccidentals.hasOwnProperty(stepInOctave)) {
                    v += barAccidentals[stepInOctave];
                } else if (keyAccidentals[stepInOctave]) {
                    v += keyAccidentals[stepInOctave];
                }
            }

            for (var j = 0; j < octs.length; j++) {
                if (octs[j] === ',') v -= 12;
                if (octs[j] === "'") v += 12;
            }
            allNotesTransposed.push(v + (window.currentOctave * 12) + window.currentTranspose - FUJARA_BASE_PITCH);
        }
    });

    var globalNoteCounter = 0;
    var lastStep = null;
    keyAccidentals = {};

    // 2. KÄSITELLÄÄN RIVIT (identtinen fixNotesBtn2:n kanssa)
    var fixedLines = lines.map(function(line){
        var trimmed = line.trim();
        if (trimmed.startsWith('w:') || trimmed.startsWith('%')) return line;
        if (/^[A-Z]:/.test(trimmed) && !trimmed.startsWith('|:')) {
            if (trimmed.startsWith('K:')) {
                var keyMatch = trimmed.match(/^K:\s*([A-G][b#]?)\s*(.*)/i);
                if (keyMatch) {
                    keyAccidentals = getKeyAccidentals(keyMatch[1], keyMatch[2].trim());
                }
            }
            return line;
        }

        barAccidentals = {};
        return line.replace(/([|])|([\^_=]?)([A-Ga-g])([,']*)([0-9\/]*)/g, function(match, bar, acc, note, octs, dur){
            if (bar === '|') {
                barAccidentals = {};
                return match;
            }

            var v = getPitchValue(note);
            var stepInOctave = note.toUpperCase();

            if (acc === '^') {
                v++;
                barAccidentals[stepInOctave] = 1;
            } else if (acc === '_') {
                v--;
                barAccidentals[stepInOctave] = -1;
            } else if (acc === '=') {
                barAccidentals[stepInOctave] = 0;
            } else {
                if (barAccidentals.hasOwnProperty(stepInOctave)) {
                    v += barAccidentals[stepInOctave];
                } else if (keyAccidentals[stepInOctave]) {
                    v += keyAccidentals[stepInOctave];
                }
            }

            for (var j = 0; j < octs.length; j++) {
                if (octs[j] === ',') v -= 12;
                if (octs[j] === "'") v += 12;
            }

            var step = v + (window.currentOctave * 12) + window.currentTranspose - FUJARA_BASE_PITCH;
            var nextStepInSong = allNotesTransposed[globalNoteCounter + 1];
            globalNoteCounter++;

            // ERITYISSÄÄNTÖ (Korjaa 3): c-sävelet (step 10 ja 22) muutetaan
            // aina cis-säveliksi (11 ja 23), ei lähimpään h-säveleen.
            var forcedStep = (step === 10 || step === 22) ? step + 1 : null;

            if (forcedStep === null && playable.indexOf(step) !== -1) {
                lastStep = step;
                return match;
            }

            var bestReplacement = (forcedStep !== null)
                ? forcedStep
                : playable.reduce(function(prev, curr) {
                    var scorePrev = Math.abs(prev - step);
                    var scoreCurr = Math.abs(curr - step);

                    if (lastStep !== null) {
                        var originalDir = step - lastStep; 
                        var newDir = curr - lastStep;
                        if ((originalDir > 0 && newDir > 0) || (originalDir < 0 && newDir < 0)) scoreCurr -= 1.0;
                    }

                    if (nextStepInSong !== undefined && curr === nextStepInSong) {
                        if (step !== nextStepInSong) scoreCurr += 10.0;
                    }

                    if (curr % 12 === 7) scoreCurr -= 1.0; // A
                    if (curr % 12 === 0) scoreCurr -= 0.8; // D

                    return scoreCurr < scorePrev ? curr : prev;
                });

            lastStep = bestReplacement;

            var newPitch = (bestReplacement + FUJARA_BASE_PITCH) - (window.currentOctave * 12) - window.currentTranspose;
            var absPitch = ((newPitch % 12) + 12) % 12;
            var octShift = Math.floor(newPitch / 12);
            var rawName = pitchNames[absPitch];
            
            var finalAcc = "";
            if (rawName.startsWith('^')) { 
                finalAcc = "^"; 
                rawName = rawName.substring(1); 
            }

            var targetBaseLetter = rawName.toUpperCase();
            if (finalAcc === "" && keyAccidentals[targetBaseLetter]) {
                finalAcc = "=";
            }
            
            if (octShift > 0) {
                rawName = rawName.toLowerCase();
                octShift--;
            }
            var octaveMarks = (octShift > 0) ? "'".repeat(octShift) : (octShift < 0 ? ",".repeat(Math.abs(octShift)) : "");
            
            return finalAcc + rawName + octaveMarks + dur;
        });
    });

    abcInput.value = fixedLines.join('\n');
    if (typeof processAbc === "function") processAbc();
};


function smartSearch(isRandom) {
    var query = document.getElementById('searchInput').value.toLowerCase().trim();
    resultsDiv.innerHTML = "Analysoidaan...";
    resultsDiv.style.display = "block";

    var candidates = getFilteredLibrary();
    
    if (isRandom) {
        candidates = [candidates[Math.floor(Math.random() * candidates.length)]];
    } else if (query !== "") {
        candidates = candidates.filter(function(f) {
            var abc = f.abc || f.notation || f.content || "";
            var title  = (abc.match(/^T:\s*(.*)/m) || ["", ""])[1].toLowerCase();
            var origin = (abc.match(/^O:\s*(.*)/m) || ["", ""])[1].toLowerCase();
            var rhythm = (abc.match(/^R:\s*(.*)/m) || ["", ""])[1].toLowerCase();
            var source = (abc.match(/^S:\s*(.*)/m) || ["", ""])[1].toLowerCase();
            
            return title.includes(query) || origin.includes(query) || rhythm.includes(query) || source.includes(query);
        });
    }

    var filtered = [];
    var semitones = {'C':0,'C#':1,'Db':1,'D':2,'D#':3,'Eb':3,'E':4,'F':5,'F#':6,'Gb':6,'G':7,'G#':8,'Ab':8,'A':9,'A#':10,'Bb':10,'B':11};

    for (var i = 0; i < candidates.length; i++) {
        var item = candidates[i];
        if (!item) continue;
        
        var abc = item.abc || item.notation || item.content || "";
        var keyMatch = abc.match(/^K:\s*([A-G][b#]?)\s*([a-zA-Z]*)/m);
        if (!keyMatch) continue;

        var startNote = keyMatch[1];
        var mode = (keyMatch[2] || "").toLowerCase().trim();
        var startVal = semitones[startNote] || 0;
        var targets = getTargetTranspositions(mode);
        var bestScore = { rate: 1.1, oct: 0, trans: 0 };

        targets.forEach(function(targetVal) {
            var transOptions = [targetVal - startVal, (targetVal - startVal) + 12, (targetVal - startVal) - 12];
            transOptions.forEach(function(trans) {
                [-1, 0, 1].forEach(function(oct) {
                    var rate = countErrorRate(abc, trans, oct);
                    if (rate < bestScore.rate) {
                        bestScore = { rate: rate, oct: oct, trans: trans };
                    }
                });
            });
        });

        if (bestScore.rate < 0.5) {  
            filtered.push({ item: item, oct: bestScore.oct, trans: bestScore.trans });
        }

        if (!isRandom && filtered.length > 40) break;
    }
    renderResults(filtered);
}

var searchStrictLimitedBtn = document.getElementById('searchStrictLimitedBtn');
if (searchStrictLimitedBtn) {
    searchStrictLimitedBtn.onclick = function() {
        hideUndo();
        searchWithSliderLimit();
    };
}

function searchWithSliderLimit() {
    var query = document.getElementById('searchInput').value.toLowerCase().trim();
    var resultsDiv = document.getElementById('searchResults');
    var slider = document.getElementById('errorRateSlider');
    var allowedErrorThreshold = slider ? (parseFloat(slider.value) / 100) : 0.1;

    resultsDiv.innerHTML = "Etsitään (max " + (allowedErrorThreshold * 100).toFixed(0) + "% virheitä)...";
    resultsDiv.style.display = "block";

    setTimeout(function() {
        var candidates = getFilteredLibrary();
        if (query !== "") {
            candidates = candidates.filter(function(f) {
                var abc = f.abc || f.notation || f.content || "";
                var title = (abc.match(/^T:\s*(.*)/m) || ["", ""])[1].toLowerCase();
                var origin = (abc.match(/^O:\s*(.*)/m) || ["", ""])[1].toLowerCase();
                return title.includes(query) || origin.includes(query);
            });
        }

        var filtered = [];
        var semitones = {'C':0,'C#':1,'Db':1,'D':2,'D#':3,'Eb':3,'E':4,'F':5,'F#':6,'Gb':6,'G':7,'G#':8,'Ab':8,'A':9,'A#':10,'Bb':10,'B':11};
        var resultCounter = 1; 

        for (var i = 0; i < candidates.length; i++) {
            var item = candidates[i];
            if (!item) continue;

            var abc = item.abc || item.notation || item.content || "";
            var keyMatch = abc.match(/^K:\s*([A-G][b#]?)\s*([a-zA-Z]*)/m);
            if (!keyMatch) continue;

            var startNote = keyMatch[1];
            var mode = (keyMatch[2] || "").toLowerCase().trim();
            var startVal = semitones[startNote] || 0;
            var targets = getTargetTranspositions(mode);
            var bestScore = { rate: 1.1, oct: 0, trans: 0 }; 

            targets.forEach(function(targetVal) {
                var transOptions = [targetVal - startVal, (targetVal - startVal) + 12, (targetVal - startVal) - 12];
                transOptions.forEach(function(trans) {
                    [-1, 0, 1].forEach(function(oct) {
                        var rate = countErrorRate(abc, trans, oct);
                        if (rate < bestScore.rate) {
                            bestScore = { rate: rate, oct: oct, trans: trans };
                        }
                    });
                });
            });

            if (bestScore.rate <= allowedErrorThreshold) {
                var titleMatch = abc.match(/^T:\s*(.*)/m);
                var originMatch = abc.match(/^O:\s*(.*)/m);
                
                var originalTitle = titleMatch ? titleMatch[1].trim() : "Nimetön kappale";
                var origin = originMatch ? " (" + originMatch[1].trim() + ")" : "";
                var displayTitle = resultCounter + ". " + originalTitle + origin + " (" + (bestScore.rate * 100).toFixed(0) + " %)";
                
                filtered.push({ 
                    item: { name: displayTitle, abc: abc }, 
                    oct: bestScore.oct, 
                    trans: bestScore.trans 
                });
                resultCounter++;
            }
            if (filtered.length >= 200) break;
        }

        renderResults(filtered);
        
        if (filtered.length > 0) {
            var addAllBtn = document.createElement('button');
            addAllBtn.innerHTML = "⭐ Lisää kaikki hakutulokset suosikkeihin";
            addAllBtn.className = "add-all-favorites-btn"; 
            addAllBtn.style = "display: block; width: 100%; margin: 10px 0; padding: 10px; background: #ffc107; border: none; border-radius: 5px; cursor: pointer; font-weight: bold;";
            
            addAllBtn.onclick = function() {
                addAllResultsToFavorites(filtered);
            };
            resultsDiv.insertBefore(addAllBtn, resultsDiv.firstChild);
        }
    }, 50);
}

function addAllResultsToFavorites(results) {
    if (!results || results.length === 0) return;

    var favorites = (typeof getSafeFavorites === "function") 
        ? getSafeFavorites() 
        : JSON.parse(localStorage.getItem('fujaraFavorites') || '[]');
    
    var addedCount = 0;

    results.forEach(function(res) {
        var abcContent = res.item.abc;
        if (!favorites.some(f => f.abc === abcContent)) {
            var currentName = "Nimetön kappale";
            var titleMatch = abcContent.match(/^T:\s*(.*)/m);
            if (titleMatch) currentName = titleMatch[1].trim();

            favorites.push({
                name: currentName,
                abc: abcContent,
                trans: res.trans || 0, 
                oct: res.oct || 0      
            });
            addedCount++;
        }
    });

    localStorage.setItem('fujaraFavorites', JSON.stringify(favorites));
    if (addedCount > 0) {
        alert("⭐ Lisätty " + addedCount + " uutta kappaletta suosikkeihin!");
    } else {
        alert("Kaikki kappaleet olivat jo suosikeissasi.");
    }
}

var searchStrictC3Btn = document.getElementById('searchStrictC3Btn');
if (searchStrictC3Btn) {
    searchStrictC3Btn.onclick = function() {
        hideUndo();
        searchWithSliderAndRangeLimit(21); 
    };
}

function searchWithSliderAndRangeLimit(maxNoteLimit) {
    var query = document.getElementById('searchInput').value.toLowerCase().trim();
    var resultsDiv = document.getElementById('searchResults');
    var slider = document.getElementById('errorRateSlider');
    var allowedErrorThreshold = slider ? (parseFloat(slider.value) / 100) : 0.1;

    resultsDiv.innerHTML = "Etsitään (max " + (allowedErrorThreshold * 100).toFixed(0) + "% virhettä & max h2)...";
    resultsDiv.style.display = "block";

    setTimeout(function() {
        var candidates = getFilteredLibrary();
        if (query !== "") {
            candidates = candidates.filter(function(f) {
                var abc = f.abc || f.notation || f.content || "";
                var title  = (abc.match(/^T:\s*(.*)/m) || ["", ""])[1].toLowerCase();
                var origin = (abc.match(/^O:\s*(.*)/m) || ["", ""])[1].toLowerCase();
                var source = (abc.match(/^S:\s*(.*)/m) || ["", ""])[1].toLowerCase();
                return title.includes(query) || origin.includes(query) || source.includes(query);
            });
        }

        var filtered = [];
        var semitones = {'C':0,'C#':1,'Db':1,'D':2,'D#':3,'Eb':3,'E':4,'F':5,'F#':6,'Gb':6,'G':7,'G#':8,'Ab':8,'A':9,'A#':10,'Bb':10,'B':11};
        var resultCounter = 1;

        for (var i = 0; i < candidates.length; i++) {
            var item = candidates[i];
            if (!item) continue;

            var abc = item.abc || item.notation || item.content || "";
            var keyMatch = abc.match(/^K:\s*([A-G][b#]?)\s*([a-zA-Z]*)/m);
            if (!keyMatch) continue;

            var startNote = keyMatch[1];
            var mode = (keyMatch[2] || "").toLowerCase().trim();
            var startVal = semitones[startNote] || 0;
            var targets = getTargetTranspositions(mode);
            var bestScore = { rate: 1.1, oct: 0, trans: 0 };

            targets.forEach(function(targetVal) {
                var transOptions = [targetVal - startVal, (targetVal - startVal) + 12, (targetVal - startVal) - 12];
                transOptions.forEach(function(trans) {
                    [-1, 0, 1].forEach(function(oct) {
                        var rate = countErrorRate(abc, trans, oct);
                        if (rate < bestScore.rate) {
                            if (isNoteRangeOk(abc, trans, oct, maxNoteLimit)) {
                                bestScore = { rate: rate, oct: oct, trans: trans };
                            }
                        }
                    });
                });
            });

            if (bestScore.rate <= allowedErrorThreshold) {
                var titleMatch  = abc.match(/^T:\s*(.*)/m);
                var originMatch = abc.match(/^O:\s*(.*)/m);
                var sourceMatch = abc.match(/^S:\s*(.*)/m);
                
                var originalTitle = titleMatch ? titleMatch[1].trim() : "Nimetön";
                var origin = originMatch ? " (" + originMatch[1].trim() + ")" : "";
                var source = sourceMatch ? " [" + sourceMatch[1].trim() + "]" : "";
                var displayTitle = resultCounter + ". " + originalTitle + origin + source + " (" + (bestScore.rate * 100).toFixed(0) + " %)";
                
                filtered.push({ 
                    item: { name: displayTitle, abc: abc }, 
                    oct: bestScore.oct, 
                    trans: bestScore.trans 
                });
                resultCounter++;
            }
            if (filtered.length >= 200) break;
        }
        renderResults(filtered);
        
        if (filtered.length > 0) {
            var addAllBtn = document.createElement('button');
            addAllBtn.innerHTML = "⭐ Lisää kaikki hakutulokset suosikkeihin";
            addAllBtn.className = "add-all-favorites-btn"; 
            addAllBtn.style = "display: block; width: 100%; margin: 10px 0; padding: 10px; background: #ffc107; border: none; border-radius: 5px; cursor: pointer; font-weight: bold;";
            
            addAllBtn.onclick = function() {
                addAllResultsToFavorites(filtered);
            };
            resultsDiv.insertBefore(addAllBtn, resultsDiv.firstChild);
        }
    }, 50);
}

function isNoteRangeOk(abc, trans, oct, maxNoteLimit) {
    var keyMatch = abc.match(/^K:\s*([A-G][b#]?)\s*([a-zA-Z]*)/m);
    var keyAccidentals = {};
    if (keyMatch) {
        var keyBase = keyMatch[1];
        var mode = keyMatch[2].toLowerCase().trim();
        keyAccidentals = getKeyAccidentals(keyBase, mode);
    }

    var notes = abc.match(/([\^_=]?)([A-Ga-g])([,']*)([0-9\/]*)/g) || [];
    if (notes.length === 0) return true;

    for (var i = 0; i < notes.length; i++) {
        var n = notes[i];
        var m = n.match(/([\^_=]?)([A-Ga-g])([,']*)([0-9\/]*)/);
        var v = getPitchValue(m[2]);

        if (!m[1]) {
            var step = m[2].toUpperCase();
            if (keyAccidentals[step]) v += keyAccidentals[step];
        }

        if (m[1] === '^') v++; 
        if (m[1] === '_') v--;
        
        for (var j = 0; j < m[3].length; j++) { 
            if (m[3][j] === ',') v -= 12; 
            if (m[3][j] === "'") v += 12; 
        }

        var finalStep = v + trans + (oct * 12) - FUJARA_BASE_PITCH;
        if (finalStep > maxNoteLimit) {
            return false;
        }
    }
    return true; 
}

function hasEnoughPlayableNotes(abc) {
    if (!abc) return false;
    var lines = abc.split('\n');
    var musicContent = "";
    
    for (var i = 0; i < lines.length; i++) {
        var line = lines[i].trim();
        if (line.includes('|')) {
            musicContent += " " + line;
        }
    }
    musicContent = musicContent.replace(/\[[^\]]*\]/g, '');
    var notes = musicContent.match(/[A-Ga-g]/g) || [];
    return notes.length >= 4;
}

function randomStrictSearch() {
    var library = getFilteredLibrary(); 
    if (!library || library.length === 0) {
        alert("Valitusta lähteestä ei löytynyt kappaleita.");
        return;
    }

    var libraryCopy = [...window.tuneLibrary];
    for (let i = libraryCopy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [libraryCopy[i], libraryCopy[j]] = [libraryCopy[j], libraryCopy[i]];
    }

    var found = false;
    var semitones = {'C':0,'C#':1,'Db':1,'D':2,'D#':3,'Eb':3,'E':4,'F':5,'F#':6,'Gb':6,'G':7,'G#':8,'Ab':8,'A':9,'A#':10,'Bb':10,'B':11};

    for (var i = 0; i < libraryCopy.length; i++) {
        var item = libraryCopy[i];
        var abc = item.abc || item.notation || item.content || "";

        if (!hasEnoughPlayableNotes(abc)) continue;
        if ((abc.match(/\|/g) || []).length <= 5) continue; 

        var keyMatch = abc.match(/^K:\s*([A-G][b#]?)\s*([a-zA-Z]*)/m);
        if (!keyMatch) continue;

        var startNote = keyMatch[1];
        var mode = (keyMatch[2] || "").toLowerCase().trim();
        var startVal = semitones[startNote] || 0;

        var targets = getTargetTranspositions(mode);

        var bestMatchFoundForThisSong = false;

        for (let targetVal of targets) {
            var transOptions = [targetVal - startVal, (targetVal - startVal) + 12, (targetVal - startVal) - 12];
            for (let trans of transOptions) {
                for (let oct of [-1, 0, 1]) {
                    var rate = countErrorRate(abc, trans, oct);
                    if (rate <= 0.01) {
                        var notes = abc.match(/([\^_=]?)([A-Ga-g])([,']*)([0-9\/]*)/g) || [];
                        var tooHigh = false;
                        
                        for (let n of notes) {
                            var m = n.match(/([\^_=]?)([A-Ga-g])([,']*)([0-9\/]*)/);
                            var v = getPitchValue(m[2]);
                            if (m[1] === '^') v++; if (m[1] === '_') v--;
                            for (var j=0; j<m[3].length; j++) { if (m[3][j] === ',') v-=12; if (m[3][j]==="'") v+=12; }
                            
                            var finalStep = v + trans + (oct * 12) - FUJARA_BASE_PITCH;
                            if (finalStep > 24) {    
                                tooHigh = true;
                                break;
                            }
                        }

                        if (!tooHigh) {
                            document.getElementById('abcInput').value = abc;
                            window.currentTranspose = trans;
                            window.currentOctave = oct;
                            processAbc();
                            found = true;
                            bestMatchFoundForThisSong = true;
                            break;
                        }
                    }
                }
                if (bestMatchFoundForThisSong) break;
            }
            if (bestMatchFoundForThisSong) break;
        }
        if (found) break;
    }

    if (!found) {
        alert("Sopivaa kappaletta ei löytynyt tällä kertaa. Yritä uudelleen.");
    }
}

// Copyright: Janne Ojajärvi www.janneojajarvi.com

async function randomStrictSearchLimited() {
    if (!window.tuneLibrary || window.tuneLibrary.length === 0) {
        alert("Kirjastoa ei ole vielä ladattu.");
        return;
    }

    var slider = document.getElementById('errorRateSlider');
    var allowedErrorThreshold = slider ? (parseFloat(slider.value) / 100) : 0;
    var resultsDiv = document.getElementById('searchResults');
    resultsDiv.innerHTML = "Etsitään sopivaa kappaletta...";
    resultsDiv.style.display = "block";

    var library = [...window.tuneLibrary];
    for (let i = library.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [library[i], library[j]] = [library[j], library[i]];
    }

    var found = false;
    const semitones = {'C':0,'C#':1,'Db':1,'D':2,'D#':3,'Eb':3,'E':4,'F':5,'F#':6,'Gb':6,'G':7,'G#':8,'Ab':8,'A':9,'A#':10,'Bb':10,'B':11};
    var maxAttempts = Math.min(library.length, 5000);

    for (var i = 0; i < maxAttempts; i++) {
        var item = library[i];
        var abc = item.abc || item.notation || item.content || "";

        if (!hasEnoughPlayableNotes(abc)) continue;
        if ((abc.match(/\|/g) || []).length <= 5) continue; 

        var keyMatch = abc.match(/^K:\s*([A-G][b#]?)\s*([a-zA-Z]*)/m);
        if (!keyMatch) continue;

        var rawNotes = abc.match(/([\^_=]?)([A-Ga-g])([,']*)([0-9\/]*)/g) || [];
        if (rawNotes.length === 0) continue;

        var parsedPitches = rawNotes.map(n => {
            var m = n.match(/([\^_=]?)([A-Ga-g])([,']*)([0-9\/]*)/);
            var v = getPitchValue(m[2]);
            if (m[1] === '^') v++; if (m[1] === '_') v--;
            for (var j=0; j<m[3].length; j++) { if (m[3][j] === ',') v-=12; if (m[3][j]==="'") v+=12; }
            return v;
        });

        var startNote = keyMatch[1];
        var mode = (keyMatch[2] || "").toLowerCase().trim();
        var startVal = semitones[startNote] || 0;
        var targets = getTargetTranspositions(mode);

        for (let targetVal of targets) {
            var transOptions = [targetVal - startVal, (targetVal - startVal) + 12, (targetVal - startVal) - 12];
            for (let trans of transOptions) {
                for (let oct of [-1, 0, 1]) {
                    let errCount = 0;
                    let tooHigh = false;
                    let shift = trans + (oct * 12) - FUJARA_BASE_PITCH;

                    for (let v of parsedPitches) {
                        let finalStep = v + shift;
                        if (finalStep > 21) { tooHigh = true; break; } 
                        if (allowedNotes.indexOf(finalStep) === -1) errCount++;
                    }

                    var currentRate = errCount / parsedPitches.length;

                    if (!tooHigh && currentRate <= allowedErrorThreshold) {
                        document.getElementById('abcInput').value = abc;
                        window.currentTranspose = trans;
                        window.currentOctave = oct;
                        processAbc();
                        found = true;
                        break;
                    }
                }
                if (found) break;
            }
            if (found) break;
        }
        if (found) break;
    }
    resultsDiv.style.display = "none";
    if (!found) alert("Ei löytynyt matalaa kappaletta näillä ehdoilla.");
}

function countErrorRate(abc, trans, oct) {
    var keyMatch = abc.match(/^K:\s*([A-G][b#]?)\s*([a-zA-Z]*)/m);
    var keyAccidentals = {};

    if (keyMatch){
        var keyBase = keyMatch[1];
        var mode = keyMatch[2].toLowerCase().trim();
        keyAccidentals = getKeyAccidentals(keyBase, mode);
    }
    var notes = abc.match(/([\^_=]?)([A-Ga-g])([,']*)([0-9\/]*)/g) || [];  
    if (notes.length === 0) return 1;  
      
    var errCount = 0;  
    notes.forEach(n => {  
        var m = n.match(/([\^_=]?)([A-Ga-g])([,']*)([0-9\/]*)/);  
        var v = getPitchValue(m[2]);

        if (!m[1]) {
            var step = m[2].toUpperCase();
            if (keyAccidentals[step]) v += keyAccidentals[step];
        }  
        if (m[1] === '^') v++; if (m[1] === '_') v--;  
        for (var j=0; j<m[3].length; j++) { if (m[3][j] === ',') v-=12; if (m[3][j]==="'") v+=12; }  
          
        var s = v + trans + (oct * 12) - FUJARA_BASE_PITCH;  
        if (allowedNotes.indexOf(s) === -1) errCount++; 
    });  
    return errCount / notes.length;
}


document.getElementById('searchStrictBtn').onclick = async function() {
    hideUndo();
    var query = document.getElementById('searchInput').value.toLowerCase().trim();
    var resultsDiv = document.getElementById('searchResults');
    var candidates = getFilteredLibrary();

    resultsDiv.innerHTML = "Etsitään tiukalla suodatuksella (max 4s)...";
    resultsDiv.style.display = "block";

    var filtered = [];
    var semitones = {'C':0,'C#':1,'Db':1,'D':2,'D#':3,'Eb':3,'E':4,'F':5,'F#':6,'Gb':6,'G':7,'G#':8,'Ab':8,'A':9,'A#':10,'Bb':10,'B':11};

    var startTime = performance.now();
    var timeLimit = 4000; 

    for (var i = 0; i < candidates.length; i++) {
        if (performance.now() - startTime > timeLimit) break; 

        var item = candidates[i];
        if (!item) continue;

        if (query !== "") {
            var name = (item.name || "").toLowerCase();
            if (name.indexOf(query) === -1) continue;
        }

        var abc = item.abc || item.notation || item.content || "";
        var keyMatch = abc.match(/^K:\s*([A-G][b#]?)\s*([a-zA-Z]*)/m);
        if (!keyMatch) continue;

        var startNote = keyMatch[1];
        var mode = (keyMatch[2] || "").toLowerCase().trim();
        var startVal = semitones[startNote] || 0;

        var targets = getTargetTranspositions(mode);

        var bestScore = { rate: 1.1, oct: 0, trans: 0 };

        targets.forEach(targetVal => {
            var transOptions = [targetVal - startVal, (targetVal - startVal) + 12, (targetVal - startVal) - 12];
            transOptions.forEach(trans => {
                [-1, 0, 1].forEach(oct => {
                    var rate = countErrorRate(abc, trans, oct);
                    if (rate < bestScore.rate) {
                        bestScore = { rate: rate, oct: oct, trans: trans };
                    }
                });
            });
        });

        if (bestScore.rate <= 0.1) {
            filtered.push({ 
                item: item, 
                oct: bestScore.oct, 
                trans: bestScore.trans,
                info: "Sopivuus: " + ((1 - bestScore.rate) * 100).toFixed(0) + "%" 
            });
        }
        if (filtered.length > 50) break;
    }

    renderResults(filtered);
    
    if (performance.now() - startTime > timeLimit) {
        var notice = document.createElement('div');
        notice.style.fontSize = "0.8em";
        notice.style.color = "#666";
        notice.style.padding = "5px";
        notice.innerText = "Näytetään vain ensimmäiset 4 sekunnin aikana löytyneet tulokset.";
        resultsDiv.prepend(notice);
    }
};


// Copyright: Janne Ojajärvi www.janneojajarvi.com

// --- 1. ASETETAAN OLETUSVIRHEPROSENTIKSI 20% ---
var errorRateSlider = document.getElementById('errorRateSlider');
var errorValDisplay = document.getElementById('errorValDisplay');
if (errorRateSlider && errorValDisplay) {
    errorRateSlider.value = 20;
    errorValDisplay.innerText = "20";
}

// --- 2. ADVANCED / SIMPLE -NÄKYMÄN VAIHTELU ---
var isAdvancedMode = false;
document.body.classList.add('simple-mode'); // Oletuksena yksinkertainen näkymä

var toggleAdvBtn = document.getElementById('toggleAdvancedBtn');
var infoBtn = document.getElementById('infoBtn');
var fixBtn3 = document.getElementById('fixNotesBtn3'); // Haetaan 🤠3-nappi

if (toggleAdvBtn) {
    toggleAdvBtn.onclick = function() {
        isAdvancedMode = !isAdvancedMode;
        if (isAdvancedMode) {
            document.body.classList.remove('simple-mode');
            toggleAdvBtn.style.background = "#28a745";
            if (infoBtn) infoBtn.innerHTML = "i"; 
            if (fixBtn3) fixBtn3.innerHTML = "🤠3";
        } else {
            document.body.classList.add('simple-mode');
            toggleAdvBtn.style.background = "#6c757d";
        }
        updateLanguageTexts(); // Päivittää nappien tekstit aktiivisen kielen mukaan
    };
}


// Copyright: Janne Ojajärvi www.janneojajarvi.com

// --- ARVONTA 5: Arpoo yhden kappaleen (kuten Arvonta 4) ja tekee heti perään FixBtn3-korjauksen ---
var randomStrictFixBtn5 = document.getElementById('randomStrictFixBtn5');
if (randomStrictFixBtn5) {
    randomStrictFixBtn5.onclick = async function() {
        hideUndo();

        // 1. Suoritetaan oikea satunnaisarvonta (sama logiikka kuin Arvonta 4:ssä)
        if (typeof randomStrictSearchLimited === "function") {
            await randomStrictSearchLimited();
        }

        // 2. Tehdään automaattisesti Korjaa 3 (fixNotesBtn3) -korjaus arvotulle kappaleelle
        setTimeout(function() {
            var abcInput = document.getElementById('abcInput');
            if (abcInput && abcInput.value.trim() !== "") {
                lastOriginalAbc = abcInput.value;
                
                var fixBtn3 = document.getElementById('fixNotesBtn3');
                if (fixBtn3) {
                    fixBtn3.onclick();
                }
                
                if (typeof processAbc === "function") processAbc();
            }
        }, 100); 
    };
}






function renderResults(res) {  
    resultsDiv.innerHTML = res.length === 0 ? "Ei tuloksia." : "";  
    res.forEach(r => {  
        var d = document.createElement('div');  
        d.className = 'result-item';  
        d.innerHTML = "<strong>" + r.item.name + "</strong>";  
        d.onclick = function() {
            abcInput.value = (r.item.abc || r.item.notation || r.item.content || "")
            .replace(/![^!]*!/g, '')
            .replace(/!/g, '');
            resultsDiv.style.display = "none";
            autoTransposeFromKey(abcInput.value);
            processAbc();
        };
        resultsDiv.appendChild(d);  
    });  
}

function getTransposedAbcText(abcText, semitones) {
    if (!semitones || semitones === 0) return abcText;

    var keys = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
    var sharps = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
    var useSharps = [7, 2, 9, 4, 11, 6, 1, 8]; 
    var basePitch = { 'C':0, 'D':2, 'E':4, 'F':5, 'G':7, 'A':9, 'B':11, 'c':12, 'd':14, 'e':16, 'f':17, 'g':19, 'a':21, 'b':23 };

    var lines = abcText.split('\n');
    var newLines = lines.map(function(line) {
        if (/^(K:\s*)([A-G][b#]?)(.*)/i.test(line)) {
            var match = line.match(/^(K:\s*)([A-G][b#]?)(.*)/i);
            var prefix = match[1];
            var root = match[2].charAt(0).toUpperCase() + match[2].slice(1);
            var suffix = match[3];

            var index = keys.indexOf(root);
            if (index === -1) index = sharps.indexOf(root);
            if (index !== -1) {
                var newIndex = ((index + semitones) % 12 + 12) % 12;
                var newRoot = useSharps.includes(newIndex) ? sharps[newIndex] : keys[newIndex];
                return prefix + newRoot + suffix;
            }
            return line;
        }

        if (/^[A-Z]:/.test(line) && !line.startsWith('K:')) return line;
        if (line.trim().startsWith('w:')) return line;
        if (line.trim().startsWith('%')) return line; 

        return line.replace(/([\^_=]?)([A-Ga-g])([,']*)([0-9\/]*)/g, function(match, acc, note, octs, dur) {
            if (basePitch[note] === undefined) return match; 

            var v = basePitch[note];
            if (acc === '^') v++;
            if (acc === '_') v--;
            for (var j = 0; j < octs.length; j++) {
                if (octs[j] === ',') v -= 12;
                if (octs[j] === "'") v += 12;
            }

            v += semitones;
            var absPitch = ((v % 12) + 12) % 12;
            var octShift = Math.floor(v / 12);
            var rawName = sharps[absPitch]; 
            var finalAcc = "";
            
            if (rawName.length > 1) { 
                finalAcc = "^";
                rawName = rawName.charAt(0);
            } else if (acc === '_' || acc === '^') {
                finalAcc = "="; 
            }

            if (octShift > 0) {
                rawName = rawName.toLowerCase();
                octShift--; 
            }
            
            var octaveMarks = "";
            if (octShift > 0) {
                octaveMarks = "'".repeat(octShift);
            } else if (octShift < 0) {
                octaveMarks = ",".repeat(Math.abs(octShift));
            }

            return finalAcc + rawName + octaveMarks + dur;
        });
    });

    return newLines.join('\n');
}

function updateAbcDownload(abc) {
    var downloadContainer = document.getElementById('abc-download'); 
    if (!downloadContainer) return;

    var cleanedAbc = abc; // sormitusmerkit ●/○ säilyvät sellaisinaan

    var transSemitones = window.currentTranspose || 0;
    if (transSemitones !== 0) {
        cleanedAbc = getTransposedAbcText(cleanedAbc, transSemitones);
    }

    var blob = new Blob([cleanedAbc], { type: "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var titleMatch = cleanedAbc.match(/^T:\s*(.*)/m);
    var fileName = titleMatch ? titleMatch[1].trim().replace(/[^a-z0-9]/gi, '_') + ".abc" : "nuotit.abc";

    downloadContainer.innerHTML = `
        <a href="${url}" 
           download="${fileName}" 
           style="display:inline-block; padding:10px 20px; background:#3498db; color:white; text-decoration:none; border-radius:5px; font-weight:bold;">
           ⬇️ABC
        </a>`;
}



var searchTheSessionBtn = document.getElementById('searchTheSessionBtn');
if (searchTheSessionBtn) {
    searchTheSessionBtn.onclick = async function() {
        var slider = document.getElementById('errorRateSlider');
        var allowedErrorThreshold = slider ? (parseFloat(slider.value) / 100) : 0.1;
    
        hideUndo();
        var query = document.getElementById('searchInput').value.toLowerCase().trim();
        var resultsDiv = document.getElementById('searchResults');
        
        if (query === "") {
            alert("Kirjoita hakusana (esim. polka tai kappaleen nimi) etsiäksesi thesession.org:ista.");
            return;
        }

        resultsDiv.innerHTML = "Haetaan The Session -tietokannasta...";
        resultsDiv.style.display = "block";

        try {
            var searchRes = await fetch("https://thesession.org/tunes/search?q=" + encodeURIComponent(query) + "&format=json");
            var searchData = await searchRes.json();
            
            if (!searchData.tunes || searchData.tunes.length === 0) {
                resultsDiv.innerHTML = "Ei osumia thesession.org:ista tällä hakusanalla.";
                return;
            }

            var topTunes = searchData.tunes.slice(0, 10);
            var filtered = [];
            var semitones = {'C':0,'C#':1,'Db':1,'D':2,'D#':3,'Eb':3,'E':4,'F':5,'F#':6,'Gb':6,'G':7,'G#':8,'Ab':8,'A':9,'A#':10,'Bb':10,'B':11};

            var typeToMeter = {
                'jig': '6/8', 'slip jig': '9/8', 'reel': '4/4', 'hornpipe': '4/4',
                'polka': '2/4', 'waltz': '3/4', 'slide': '12/8', 'march': '4/4', 'strathspey': '4/4'
            };

            for (var i = 0; i < topTunes.length; i++) {
                resultsDiv.innerHTML = "Ladataan thesession.org osumia (" + (i+1) + "/" + topTunes.length + ")...";
                var tuneId = topTunes[i].id;
                
                var tuneRes = await fetch("https://thesession.org/tunes/" + tuneId + "?format=json");
                var tuneData = await tuneRes.json();

                if (tuneData.settings && tuneData.settings.length > 0) {
                    for (var j = 0; j < tuneData.settings.length; j++) {
                        var setting = tuneData.settings[j];
                        var meter = typeToMeter[tuneData.type] || '4/4';
                        
                        var abc = "X:1\n" +
                                  "T:" + tuneData.name + " (The Session #" + setting.id + ")\n" +
                                  "M:" + meter + "\n" +
                                  "L:1/8\n" +
                                  "K:" + setting.key + "\n" +
                                  setting.abc;

                        var keyMatch = setting.key.match(/^([A-G][b#]?)(.*)/i);
                        if (!keyMatch) continue;

                        var startNote = keyMatch[1];
                        var mode = (keyMatch[2] || "").toLowerCase().trim();
                        var startVal = semitones[startNote] || 0;

                        var targets = getTargetTranspositions(mode);
                        var bestScore = { rate: 1.1, oct: 0, trans: 0 };

                        targets.forEach(function(targetVal) {
                            var transOptions = [targetVal - startVal, (targetVal - startVal) + 12, (targetVal - startVal) - 12];
                            transOptions.forEach(function(trans) {
                                [-1, 0, 1].forEach(function(oct) {
                                    var rate = countErrorRate(abc, trans, oct);
                                    if (rate < bestScore.rate) {
                                        bestScore = { rate: rate, oct: oct, trans: trans };
                                    }
                                });
                            });
                        });

                        if (bestScore.rate <= allowedErrorThreshold) {
                            filtered.push({ 
                                item: { 
                                    name: tuneData.name + " (" + setting.key + ") - Sopivuus: " + ((1 - bestScore.rate) * 100).toFixed(0) + "%", 
                                    abc: abc 
                                }, 
                                oct: bestScore.oct, 
                                trans: bestScore.trans 
                            });
                        }
                    }
                }
            }
            
            if (filtered.length > 0) {
                renderResults(filtered);
                var addAllBtn = document.createElement('button');
                addAllBtn.innerHTML = "⭐ Lisää kaikki hakutulokset suosikkeihin";
                addAllBtn.className = "add-all-favorites-btn";
                addAllBtn.style = "display: block; width: 100%; margin: 10px 0; padding: 10px; background: #ffc107; border: none; border-radius: 5px; cursor: pointer; font-weight: bold;";
                
                addAllBtn.onclick = function() {
                    addAllResultsToFavorites(filtered);
                };
                resultsDiv.insertBefore(addAllBtn, resultsDiv.firstChild);
            } else {
                resultsDiv.innerHTML = "Löydetyt thesession.org tulokset eivät sopineet fujaralle.";
            }

        } catch (err) {
            resultsDiv.innerHTML = "Virhe haettaessa thesession.org:ista: " + err.message;
            console.error("TheSession API error:", err);
        }
    };
}

window.getAudioOptions = function() {
    var instrumentSelect = document.getElementById('instrumentSelect');
    var selectedInstrument = instrumentSelect ? instrumentSelect.value : 'piano';

    if (selectedInstrument === 'flute') {
        return {
            midiTranspose: window.currentTranspose || 0,
            program: 73, // huilu (abcjs:n oletus-soundfont)
            warpToMidi: true,
            reverb: 0.8                         
        };
    } else {
        return {
            midiTranspose: window.currentTranspose || 0
        };
    }
};

synthControl = new ABCJS.synth.SynthController();

function initAudioController() {
    var currentOptions = window.getAudioOptions();
    synthControl.load("#audio", null, {
        displayLoop: true,
        displayRestart: true,
        displayPlay: true,
        displayProgress: true,
        displayWarp: false,
        options: currentOptions
    });
}

initAudioController();
synth = new ABCJS.synth.CreateSynth();
processAbc();

function lisaaSoitinKuuntelija() {
    var instrumentSelect = document.getElementById('instrumentSelect');
    if (instrumentSelect) {
        instrumentSelect.removeEventListener('change', vaihdaSoitinLennosta);
        instrumentSelect.addEventListener('change', vaihdaSoitinLennosta);
    }
}

function vaihdaSoitinLennosta() {
    if (synth) {
        synth.stop();
    }
    initAudioController();
    processAbc();
}

lisaaSoitinKuuntelija();
document.addEventListener('DOMContentLoaded', lisaaSoitinKuuntelija);
window.addEventListener('load', lisaaSoitinKuuntelija);

var modal = document.getElementById("infoModal");
var btn = document.getElementById("infoBtn");
var span = document.getElementById("closeModal");

btn.onclick = function() {
  modal.style.display = "block";
}

span.onclick = function() {
  modal.style.display = "none";
}

window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js')
    .then(reg => console.log('Service Worker rekisteröity!', reg))
    .catch(err => console.log('Service Worker virhe:', err));
}

};




document.addEventListener('click', function() {
    if (synth && synth.audioContext && synth.audioContext.state === 'suspended') {
        synth.audioContext.resume().then(function() {
            console.log("🔊 Äänimoottori aktivoitu klikkauksella.");
        });
    }
}, { once: true });

// Copyright: Janne Ojajärvi www.janneojajarvi.com