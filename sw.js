const CACHE_NAME = "jp20270108-pwa-v9";

const PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./mobile.html",
  "./styles.css",
  "./mobile.css",
  "./data.js",
  "./app.js",
  "./mobile.js",
  "./manifest.json",
  "./images/app-icon.svg",
  "./images/app-icon-192.png",
  "./images/app-icon-512.png",
  "./images/akihabara.jpg",
  "./images/asakusa_rockza.jpg",
  "./images/food_artisan_bread.jpg",
  "./images/food_coco_curry.jpg",
  "./images/food_dorayaki.jpg",
  "./images/food_egg_sando.jpg",
  "./images/food_french_cake.jpg",
  "./images/food_kameju.jpg",
  "./images/food_komeda.jpg",
  "./images/food_pancake.jpg",
  "./images/food_pizza.jpg",
  "./images/food_pudding.jpg",
  "./images/food_royalhost_curry.jpg",
  "./images/food_taiwan_veg.jpg",
  "./images/food_tantanmen.jpg",
  "./images/food_tempura.jpg",
  "./images/food_vegan_burger.jpg",
  "./images/food_vegan_ramen.jpg",
  "./images/hilton_yokohama.jpg",
  "./images/ikebukuro.jpg",
  "./images/item_binoculars.jpg",
  "./images/item_rice_cooker.jpg",
  "./images/joshinji.jpg",
  "./images/karatetsu.jpg",
  "./images/kotobukiya.jpg",
  "./images/k_arena.jpg",
  "./images/mazu_temple.jpg",
  "./images/meiji_jingu.jpg",
  "./images/narita.jpg",
  "./images/onsen.jpg",
  "./images/sensoji.jpg",
  "./images/shinjuku_jazz.jpg",
  "./images/skyliner.jpg",
  "./images/tokudaiji.jpg",
  "./images/tokyu_toyoko.jpg",
  "./images/tokyo_station.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Let live weather API go straight to network (app handles offline fallback gracefully)
  if (url.hostname.includes("open-meteo.com")) return;

  // Images: Cache-first for instant mobile scrolling & offline display
  if (req.destination === "image" || url.pathname.includes("/images/")) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone));
          return res;
        });
      })
    );
    return;
  }

  // HTML / JS / CSS: Network-first so GitHub updates arrive immediately, fallback to offline cache
  event.respondWith(
    fetch(req)
      .then((res) => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then((c) => c.put(req, clone));
        return res;
      })
      .catch(() => caches.match(req).then((cached) => cached || caches.match("./mobile.html")))
  );
});
