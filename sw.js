const CACHE_NAME = 'fujaratunefinder-v5';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './manifest.json',
  './icon.svg',
  
  // Sovelluslogiikka ja yleiset nuottikirjastot
  './FinnishTunes.js',
  './FinnishTunes2.js',
  './sekalaista01.js',
  './richardrobinsonbook1.js',
  './richardrobinsonbook2.js',
  './richardrobinsonbook3.js',
  './norway1.js',
  './swedish2.js',
  './korjaustsekki3.js',
  './alkubiisi.js',

  './tarkistusnuotit9.js',
  
  // Folkwiki ja muut kokoelmat
  './extrasetti5.js',
'./folkwikiSet1.js',
'./folkwikiSet2.js',
 './folkwikiSet3.js',
'./folkwikiExtra.js',
'./fsfolkdiktning01.js',
'./fsfolkdiktning02.js',
'./esavelmat_kansantanssit.js',
'./esavelmat_kjs.js',
  
  
  
  
  // SessionSet-sarja (1-18)
  './sessionSet01.js',
  './sessionSet02.js',
  './sessionSet03.js',
  './sessionSet04.js',
  './sessionSet05.js',
  './sessionSet06.js',
  './sessionSet07.js',
  './sessionSet08.js',
  './sessionSet09.js',
  './sessionSet10.js',
  './sessionSet11.js',
  './sessionSet12.js',
  './sessionSet13.js',
  './sessionSet14.js',
  './sessionSet15.js',
  './sessionSet16.js',
  './sessionSet17.js',
  './sessionSet18.js'
];

// Asennusvaihe: Tallennetaan perustiedostot välimuistiin
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    }).then(() => self.skipWaiting())
  );
});

// Aktivoituminen: poistetaan vanhat välimuistit ja otetaan sivut heti haltuun,
// jotta päivitys näkyy ilman välilehtien sulkemista.
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
    )).then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
