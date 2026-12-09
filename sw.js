/* MOVA Learning Studio: permite abrir la app sin internet.
   Al publicar cambios, suba el número de versión para que todos reciban la actualización. */
const VERSION = "mova-v154";
const CORE = ["./", "index.html", "studio-plus.js", "studio-games.js", "studio-lote10.js", "studio-lote11.js", "toefl-bank.js", "mova-voice.js", "mova-auth.js", "mova-companion.js", "mova-push.js", "mova-redesign.js", "mova-polish.js", "mova-grammar.js", "mova-flashcards.js", "mova-gate.js", "mova-teacher-view.js", "mova-cuenta.js", "mova-remember.js", "sp-data.js", "mova-live-play.js", "fc-extra.js", "kids-visual.js", "children-visual.js", "teens-visual.js", "fc-kids.webp", "fc-children.webp", "fc-teens.webp", "mova-secciones.js", "mova-math.js", "mova-math-lessons.js", "mova-math-temas.js", "temas-g4.js", "temas-g10.js", "mova-math-panel.js", "mova-play.js", "mova-about.js", "mova-listening.js", "mova-everyday.js", "mova-write.js", "write-data.js", "buddy-bella.webp", "ee-data.js", "thumb-everyday.webp", "mova-theme.js", "mova-entry.js", "mova-task.js", "mova-online.js", "manifest.json", "icon-192.png", "icon-512.png", "maskable-512.png", "apple-touch-icon.png",
  "juego-word-quest.html", "juego-mision-matematica.html", "juego-level-up.html", "juego-verb-memory.html", "juego-sentence-builder.html", "juego-locked-library.html",
  "juego-toefl-practice.html", "juego-sentence-scramble.html", "juego-likes-dislikes.html", "juego-word-forms.html",
  "juego-lee-con-mochi.html", "juego-feria-mochi.html", "juego-writing.html", "wl-data.js", "wl-check.js", "juego-sopa-de-letras.html", "juego-crucigrama.html", "juego-craftland.html", "cl-cover.webp", "cl-island.webp", "juego-sugar-town.html", "juego-retos.html", "juego-speaking.html", "ruta.html", "ruta-data.js", "mova-libros.js", "libros-quiz.js", "libros-nik3.js", "libros-bq-kids.js", "libros-bq-teens.js", "libros-bq-teens2.js", "libros-bq-keystone2.js", "mova-logo-print.png", "libros-bq-poptropica.js", "libros-bq-dreammakers.js", "libros-bq-kids2.js", "libros-bq-nik.js", "libros-bq-nik56.js", "libros-bq-focus.js", "libros-bq-highnote.js", "libros-bq-keystone.js", "libros-bq-nik4.js", "libros-mate.js", "mova-bq.js", "vocab-extra.js", "me-readings.js", "mova-park.js", "mova-sugar.js", "st-cover.webp", "st-logo.webp", "aviso-privacidad.html",
  "mochi-hola.webp", "mochi-lee.webp", "mochi-piensa.webp", "mochi-salta.webp",
  "wf-cover.webp", "wf-sorter.webp", "wf-detective.webp", "wf-slot.webp", "wf-fix.webp"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(VERSION).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const fresh = req.mode === "navigate" || (url.origin === location.origin && /\.(js|html)$/.test(url.pathname));
  if (fresh) {
    e.respondWith(fetch(req, { cache: "no-cache" }).then((res) => { if (res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); } return res; }).catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || caches.match("index.html"))));
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => {
    if (res.ok && (url.origin === location.origin || req.url.includes("fonts.g"))) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); }
    return res;
  })));
});

/* Notificaciones push (v106) */
self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { body: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.title || "MOVA Learning Studio", {
    body: d.body || "", icon: "icon-192.png", badge: "icon-192.png", tag: d.tag || "mova", lang: "es",
    data: { url: d.url || "/?open=progress" }
  }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || "/", self.location.origin).href;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
    for (const c of list) { if (c.url.startsWith(self.location.origin) && "navigate" in c) { return c.navigate(url).then((w) => (w || c).focus()); } }
    return self.clients.openWindow(url);
  }));
});
