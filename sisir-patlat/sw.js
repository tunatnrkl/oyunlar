// Oyunu ilk açılışta cihaza kaydeder; sonra internet olmadan da açılır.
// Oyun değişince SURUM artırılır, eski kopya silinir.
const SURUM = "sisir-patlat-5";
const DOSYALAR = ["./", "yenilikler.html", "manifest.webmanifest", "simge-180.png", "simge-192.png", "simge-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(SURUM).then((k) => k.addAll(DOSYALAR)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((adlar) => Promise.all(adlar.filter((a) => a.startsWith("sisir-patlat-") && a !== SURUM).map((a) => caches.delete(a))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const gezinme = e.request.mode === "navigate";
  // index.html ile klasör adresi aynı sayfadır; öteki sayfalar kendi adresiyle aranır
  const oyun = gezinme && new URL(e.request.url).pathname.endsWith("/index.html");
  e.respondWith(
    caches
      .match(oyun ? "./" : e.request, { ignoreSearch: gezinme })
      .then((k) => k || fetch(e.request).catch((h) => (gezinme ? caches.match("./") : Promise.reject(h)))),
  );
});
