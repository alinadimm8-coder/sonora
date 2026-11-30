const CACHE = 'sonora-ea328eb01227';
const FILES = ["./","assets/AbstractID3Parser-_n8rCP37.js","assets/AiffParser-1vPrANQY.js","assets/AsfParser-C5BZtyT8.js","assets/CafParser-C5gtccbr.js","assets/DsdiffParser-BPBAt7A5.js","assets/DsfParser-C4Q0rFJn.js","assets/EmbeddedID3v2-CzqSv7PB.js","assets/FlacParser-DqVse9AQ.js","assets/FlacStream-CPC7SkGX.js","assets/FrameParser-CtLgaGdL.js","assets/ID3v2Parser-PCauBME9.js","assets/MP4Parser-CTjuHqlg.js","assets/MatroskaParser-A8t4pSZB.js","assets/MpegParser-COyBEWzA.js","assets/MusepackParser-DiMIwj9_.js","assets/OggParser-O7g06k3k.js","assets/TokenizerView-Ent0yGbr.js","assets/VorbisStream-DaFL5Bzn.js","assets/WavPackParser-643-h0_6.js","assets/WaveParser-ADMg7-7t.js","assets/bricolage-grotesque-latin-ext-wght-normal-CcLUaPy7.woff2","assets/bricolage-grotesque-latin-wght-normal-DLoelf7F.woff2","assets/bricolage-grotesque-vietnamese-wght-normal-BUzh504Q.woff2","assets/index-BeBsfgVz.js","assets/index-u3bW5xnm.css","assets/instrument-sans-latin-ext-wght-normal-B5bTHO_g.woff2","assets/instrument-sans-latin-wght-normal-BbzFLZTg.woff2","assets/newsreader-latin-ext-wght-normal-C-3rgBeH.woff2","assets/newsreader-latin-wght-normal-CCVVNp6i.woff2","assets/newsreader-vietnamese-wght-normal-Czsa-EzN.woff2","index.html"];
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
