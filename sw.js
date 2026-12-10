// Tonalli · La cuenta de los días: guarda el sitio para usarlo sin internet.
// Primero intenta la red (para recibir cambios); si no hay conexión, usa lo guardado.
const VERSION = "cuenta-v109";
const ARCHIVOS = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "fuentes/literata-latin-400-normal.woff2", "fuentes/literata-latin-400-italic.woff2", "fuentes/literata-latin-600-normal.woff2", "fuentes/nunito-latin-600-normal.woff2", "fuentes/nunito-latin-700-normal.woff2",
  "Cuenta_de_Anahuac_cuaderno_v33.html", "Firmas_y_canchas.html", "La_cuenta_en_tambor.html", "Las_tres_ecuaciones.html", "Cuenta_del_Sur.html",
  "Cuenta_del_Ecuador.html", "Cuenta_de_Anahuac_completa.html", "privacidad.html", "icon-maskable-512.png", "La_Piedra_del_Sol.html", "paginas_libros.json", "piedra_relieve.webp", "piedra_dibujo.webp",
  "glifos/00.webp", "glifos/01.webp", "glifos/02.webp", "glifos/03.webp", "glifos/04.webp", "glifos/05.webp", "glifos/06.webp", "glifos/07.webp", "glifos/08.webp", "glifos/09.webp", "glifos/10.webp", "glifos/11.webp", "glifos/12.webp", "glifos/13.webp", "glifos/14.webp", "glifos/15.webp", "glifos/16.webp", "glifos/17.webp", "glifos/18.webp", "glifos/19.webp", "glifos/venus.webp"];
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
