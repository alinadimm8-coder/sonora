const CACHE = 'sonora-89e918ff30eb';
const FILES = ["./","assets/AbstractID3Parser-BmKDx-uK.js","assets/AiffParser-CaJa8ZQx.js","assets/AsfParser-DKBxBl8z.js","assets/CafParser-CslEjQmJ.js","assets/DsdiffParser-CuMGEYIJ.js","assets/DsfParser-CmnzVzRP.js","assets/EmbeddedID3v2-_xIRyxom.js","assets/FlacParser-CHZDre1f.js","assets/FlacStream-D0eHXhUe.js","assets/FrameParser-D7fyk-28.js","assets/ID3v2Parser-JKkFrcnJ.js","assets/MP4Parser-WHpayg5O.js","assets/MatroskaParser-XUO31m8x.js","assets/MpegParser-DAJTwx7I.js","assets/MusepackParser-DdW6syuw.js","assets/OggParser-BrvhaC2U.js","assets/TokenizerView-B8br3xAX.js","assets/VorbisStream-DOB-Yt7T.js","assets/WavPackParser-CyFb9KFN.js","assets/WaveParser-Hfk9GoaH.js","assets/index-BLI2EW0q.css","assets/index-BuppdiyQ.js","assets/literata-cyrillic-ext-wght-normal-CGKlZYBf.woff2","assets/literata-cyrillic-wght-normal-DLqwHbi6.woff2","assets/literata-greek-ext-wght-normal-e3e57Shi.woff2","assets/literata-greek-wght-normal-CO1l-giJ.woff2","assets/literata-latin-ext-wght-normal-BnEbWgdZ.woff2","assets/literata-latin-wght-normal-DLxlUchJ.woff2","assets/literata-vietnamese-wght-normal-LcSrhZ7T.woff2","assets/manrope-cyrillic-wght-normal-Dvxsihut.woff2","assets/manrope-greek-wght-normal-DL7QRZyv.woff2","assets/manrope-latin-ext-wght-normal-Ch3YOpNY.woff2","assets/manrope-latin-wght-normal-DHIcAJRg.woff2","assets/manrope-vietnamese-wght-normal-usUDDRr7.woff2","assets/unbounded-cyrillic-wght-normal-C627f1f8.woff2","assets/unbounded-latin-ext-wght-normal-D6H-S6MW.woff2","assets/unbounded-latin-wght-normal-D5afBTBx.woff2","assets/unbounded-vietnamese-wght-normal-rat7GD3o.woff2","index.html"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((keys) =>
  Promise.all(keys.filter((k) => k.startsWith('sonora-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  // Only the app's own files. Lyric requests always go to the network.
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async (c) =>
    (await c.match(e.request, { ignoreSearch: true, ignoreVary: true })) ||
    fetch(e.request).catch(async (err) => {
      const shell = e.request.mode === 'navigate' && (await c.match('./'));
      if (shell) return shell;
      throw err;
    })));
});
