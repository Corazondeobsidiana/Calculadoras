// Tonalli · La cuenta de los días: guarda el sitio para usarlo sin internet.
// Primero intenta la red (para recibir cambios); si no hay conexión, usa lo guardado.
const VERSION = "cuenta-v22";
const ARCHIVOS = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "fuentes/literata-latin-400-normal.woff2", "fuentes/literata-latin-400-italic.woff2", "fuentes/literata-latin-600-normal.woff2", "fuentes/nunito-latin-600-normal.woff2", "fuentes/nunito-latin-700-normal.woff2",
  "Cuenta_de_Anahuac_cuaderno_v31.html", "Cuenta_de_Anahuac_cuaderno_v30.html", "Las_tres_ecuaciones.html", "Cuenta_del_Sur.html",
  "Cuenta_del_Ecuador.html", "Cuenta_de_Anahuac_completa.html", "privacidad.html", "icon-maskable-512.png", "La_Piedra_del_Sol.html"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => Promise.all(ARCHIVOS.map(a => c.add(a).catch(() => null)))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  if (r.url.endsWith(".ics") || r.url.endsWith(".xlsx")) return; // el calendario y el Excel, siempre de la red
  e.respondWith(fetch(r).then(resp => {
    if (resp.ok) { const copia = resp.clone(); caches.open(VERSION).then(c => c.put(r, copia)); }
    return resp;
  }).catch(() => caches.match(r, {ignoreSearch: true}).then(m => m || caches.match("index.html"))));
});
