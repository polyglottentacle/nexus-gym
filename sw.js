/* Beta: l'app si apre anche senza rete. __VERSIONE__, __BASE__ e __FILE__ li scrive la build. */
const BASE = "/nexus-gym/";
const CACHE = 'nexus-beta-2bbbb3c5b326';
const FILE = ["assets/ActionIcon-BIW15v4i.js","assets/AnalyticsScreen-ZpPCd68r.js","assets/AuthCallbackScreen-BzduWaZT.js","assets/CloudSync-BzHVf4wl.js","assets/DailyScreen-CjboXc-d.js","assets/ExerciseLibraryScreen-DUR41rcK.css","assets/ExerciseLibraryScreen-TgJ7b4GJ.js","assets/FoodScannerScreen-B5A5qfz2.js","assets/FoodScannerScreen-C8VgI003.css","assets/GlassCard-1Kvl2jaS.js","assets/HistoryScreen-AkWixSox.js","assets/HomeScreen-C7dNLs0V.js","assets/InstallCard-Cpw0ghue.js","assets/LegalScreen-NwyjNyoS.js","assets/MuscleMapScreen-CknHna3W.js","assets/NumberInput-CWI5gw94.js","assets/PhoneHeader-DqxQ_Inc.js","assets/ProfileSetupScreen-CRqiVzmr.js","assets/ProgressLine-xCi3GNuF.js","assets/RoutineBuilderScreen-CU-vPDpQ.css","assets/RoutineBuilderScreen-DNPYDUqX.js","assets/WorkoutScreen-DUj6qzMu.js","assets/WorkoutSummaryScreen-jQY2Kr3b.js","assets/arrow-left-DGGl6_73.js","assets/arrow-right-B0JExcEn.js","assets/arrow-up-CELirPhl.js","assets/body/body-front-v1.webp","assets/bot-i8ZrLZyQ.js","assets/check-iNTFMTfv.js","assets/chevron-down-Bt1r8wkW.js","assets/clock-BDEQLk9M.js","assets/cloudSyncStatus-BcrKvs4r.js","assets/coach/coach-aether.webp","assets/coach/coach-feminine.webp","assets/coach/coach-neutral.webp","assets/dist-A29MRmz9.js","assets/exerciseTranslations-jw6eap2Y.js","assets/fileExport-bb0Xrzcw.js","assets/fusi-DsUbqpxx.js","assets/index-Bp5k8Vbm.js","assets/index-DxMtudxW.css","assets/legalTranslations-Bzgm54iH.js","assets/muscleStats-BWtZ6XxI.js","assets/native-DEY7a24T.js","assets/numbers-dS1_Ityn.js","assets/pencil-BF6wGt7k.js","assets/play-DHLD8Eau.js","assets/plus-Cz7-kSDh.js","assets/rotate-ccw-DoelUw5p.js","assets/search-Dn4slyY8.js","assets/shield-check-hCVJkzXX.js","assets/sparkles-CUEnPkcg.js","assets/store-B-b0FKlN.js","assets/supabase-Ci84zKME.js","assets/trash-2-UaY7v_se.js","assets/trending-up-Dyjz5lNI.js","assets/useDialogFocus-CTPyHqWy.js","assets/useEntitlements-CevDcO11.js","assets/utensils-DuYz9UKT.js","assets/web-BAmzziid.js","assets/web-BCiZSvqp.js","assets/web-BiDA3AID.js","assets/web-CM8UxJWy.js","assets/web-DG5MxlOj.js","assets/web-JBw5eM6c.js","assets/web-f1TAhdE6.js","assets/x-C5OxzZw_.js","favicon.svg","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-192.png","icons/icon-maskable-512.png","index.html","manifest.webmanifest"];
const HOME = `${BASE}index.html`;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(FILE.map((path) => new Request(BASE + path, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  // Sullo stesso sito vive anche Cassandra: si tocca solo la nostra memoria.
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith('nexus-beta-') && key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

/** Pagina fresca se la rete risponde presto, altrimenti quella salvata. */
async function page(request) {
  const saved = (await caches.open(CACHE)).match(HOME);
  const fresh = fetch(request).then((response) => (response.ok ? response : Promise.reject(new Error('risposta non valida'))));
  const slow = new Promise((resolve) => { setTimeout(resolve, 3000); }).then(() => saved).then((copy) => copy ?? fresh);
  try { return await Promise.race([fresh, slow]); } catch { return (await saved) ?? fetch(request); }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;
  if (request.mode === 'navigate') event.respondWith(page(request));
  else event.respondWith(caches.open(CACHE).then((cache) => cache.match(request, { ignoreSearch: true })).then((copy) => copy ?? fetch(request)));
});
