const CACHE = 'sonora-c5dcaabff31a';
const FILES = ["./","assets/AbstractID3Parser-Dt2cMwxN.js","assets/AiffParser-Bt57pk8s.js","assets/AsfParser-Dx18fIIl.js","assets/CafParser-CLFvv1kp.js","assets/DsdiffParser-9F_0e7py.js","assets/DsfParser-DTW5RdLr.js","assets/EmbeddedID3v2-C79F8qGu.js","assets/FlacParser-DHHZqDhS.js","assets/FlacStream-DYyXsRqu.js","assets/FrameParser-BS1rjOCa.js","assets/ID3v2Parser-Dm6v9Ahg.js","assets/MP4Parser-Bu_ViEyz.js","assets/MatroskaParser-BRz9UTM5.js","assets/MpegParser-wDh0DjJI.js","assets/MusepackParser-mJEAZvdy.js","assets/OggParser-Dz5A33xh.js","assets/TokenizerView-NdurbWEm.js","assets/VorbisStream-DghjwrL9.js","assets/WavPackParser-DX1zwQlF.js","assets/WaveParser-DxYjI1qo.js","assets/bricolage-grotesque-latin-ext-wght-normal-CcLUaPy7.woff2","assets/bricolage-grotesque-latin-wght-normal-DLoelf7F.woff2","assets/bricolage-grotesque-vietnamese-wght-normal-BUzh504Q.woff2","assets/index-BPx2E0en.css","assets/index-DdwYQ1k5.js","assets/instrument-sans-latin-ext-wght-normal-B5bTHO_g.woff2","assets/instrument-sans-latin-wght-normal-BbzFLZTg.woff2","assets/newsreader-latin-ext-wght-normal-C-3rgBeH.woff2","assets/newsreader-latin-wght-normal-CCVVNp6i.woff2","assets/newsreader-vietnamese-wght-normal-Czsa-EzN.woff2","index.html"];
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
