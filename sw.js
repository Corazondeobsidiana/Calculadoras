// Tonalli · La cuenta de los días: guarda el sitio para usarlo sin internet.
// Abre al instante con lo guardado y, mientras, trae de la red lo nuevo para la siguiente vez
// (stale-while-revalidate). Si no hay conexión, todo sigue funcionando con lo guardado.
// También da el aviso del día: el nombre se calcula aquí mismo, en el teléfono; no hay servidor.
const VERSION = "cuenta-v179";
const ARCHIVOS = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "fuentes/literata-num-400-normal.woff2", "fuentes/literata-num-400-italic.woff2", "fuentes/literata-num-600-normal.woff2", "fuentes/nunito-num-400-normal.woff2", "fuentes/nunito-num-600-normal.woff2", "fuentes/nunito-num-700-normal.woff2",
  "Cuenta_de_Anahuac_cuaderno.html", "Firmas_y_canchas.html", "La_cuenta_en_tambor.html", "Las_tres_ecuaciones.html", "Cuenta_del_Sur.html",
  "Cuenta_del_Ecuador.html", "Cuenta_de_Anahuac_completa.html", "privacidad.html", "terminos.html", "icon-maskable-512.png", "icon-monochrome-512.png", "La_Piedra_del_Sol.html", "paginas_libros.json", "raices.json", "ingles3.json", "ingles_calc.json", "telar_piezas.json", "piedra_relieve.webp",
  "glifos/00.webp", "glifos/01.webp", "glifos/02.webp", "glifos/03.webp", "glifos/04.webp", "glifos/05.webp", "glifos/06.webp", "glifos/07.webp", "glifos/08.webp", "glifos/09.webp", "glifos/10.webp", "glifos/11.webp", "glifos/12.webp", "glifos/13.webp", "glifos/14.webp", "glifos/15.webp", "glifos/16.webp", "glifos/17.webp", "glifos/18.webp", "glifos/19.webp", "glifos/venus.webp",
  "codices/rumbos.webp", "codices/t01.webp", "codices/t02.webp", "codices/t03.webp", "codices/t04.webp", "codices/t05.webp", "codices/t06.webp", "codices/t07.webp", "codices/t08.webp", "codices/t09.webp", "codices/t10.webp", "codices/t11.webp", "codices/t12.webp", "codices/t13.webp", "codices/t14.webp", "codices/t15.webp", "codices/t16.webp", "codices/t17.webp", "codices/t18.webp", "codices/t19.webp", "codices/t20.webp"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => Promise.all(ARCHIVOS.map(a => c.add(new Request(a, {cache: "reload"})).catch(() => null)))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION && k !== "tonalli-aviso").map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// la página principal se guarda sin su ?app=1 para que siempre se encuentre
const llave = r => {
  const u = new URL(r.url);
  if (r.mode === "navigate" && (u.pathname.endsWith("/") || u.pathname.endsWith("/index.html"))) return new URL("index.html", self.registration.scope).href;
  return r;
};
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  if (r.url.endsWith(".ics") || r.url.endsWith(".xlsx")) return; // el calendario y el Excel, siempre de la red
  const k = llave(r);
  e.respondWith(caches.open(VERSION).then(async c => {
    const guardado = await c.match(k, {ignoreSearch: true});
    const red = fetch(r).then(resp => {
      if (resp && resp.ok && resp.type === "basic") c.put(k, resp.clone());
      return resp;
    }).catch(() => null);
    if (guardado) { e.waitUntil(red); return guardado; }
    const resp = await red;
    return resp || (r.mode === "navigate" ? await c.match("index.html") : undefined) || Response.error();
  }));
});

// ---------- el aviso del día ----------
const SIG = ["Cipactli","Ehécatl","Calli","Cuetzpalin","Cóatl","Miquiztli","Mázatl","Tochtli","Atl","Itzcuintli","Ozomatli","Malinalli","Ácatl","Océlotl","Cuauhtli","Cozcacuauhtli","Ollin","Técpatl","Quiáhuitl","Xóchitl"];
const ES = ["dragón","viento","casa","lagartija","serpiente","muerte","venado","conejo","agua","perro","mono","hierba","caña","jaguar","águila","zopilote rey","movimiento","pedernal","lluvia","flor"];
// en inglés, las glosas como las da la app en inglés
const EN = ["dragon","wind","house","lizard","serpent","death","deer","rabbit","water","dog","monkey","grass","reed","jaguar","eagle","king vulture","movement","flint","rain","flower"];
const md = (a, b) => ((a % b) + b) % b;
const jdn = (y, m, d) => { const a = Math.floor((14 - m) / 12), Y = y + 4800 - a, M = m + 12 * a - 3; return d + Math.floor((153 * M + 2) / 5) + 365 * Y + Math.floor(Y / 4) - Math.floor(Y / 100) + Math.floor(Y / 400) - 32045; };
function hoy() {
  const t = new Date(), J = jdn(t.getFullYear(), t.getMonth() + 1, t.getDate()), D = J - 584283; // la cuenta corrida desde 1521
  const n = md(D + 3, 13) + 1, s = md(D + 19, 20);
  return {J, n, s, fecha: t.getFullYear() + "-" + (t.getMonth() + 1) + "-" + t.getDate(), hora: t.getHours()};
}
async function marca(leer, valor) {
  const c = await caches.open("tonalli-aviso");
  if (leer) { const r = await c.match("ultimo"); return r ? r.text() : ""; }
  await c.put("ultimo", new Response(valor));
}
// la página deja aquí los próximos 60 días ya armados (nombre, cielo, consejo, invitación a anotar el sueño)
async function lista() {
  try { const c = await caches.open("tonalli-aviso"); const r = await c.match("lista"); return r ? await r.json() : null; } catch (e) { return null; }
}
const isoHoy = t => t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0");
async function avisa(forzar, idi) {
  const h = hoy(), L = await lista(), t = new Date(), f = isoHoy(t);
  // el idioma lo deja la página con la lista (o lo manda en el aviso de prueba)
  const en = (idi || (L && L.idioma)) === "en", T = (es, ing) => en ? ing : es;
  const it = L && Array.isArray(L.dias) ? L.dias.find(x => x.f === f) : null;
  const hh = L && /^\d{2}:\d{2}$/.test(L.hora || "") ? +L.hora.slice(0, 2) : 6;
  if (!forzar && (h.hora < Math.max(5, hh) || h.hora > 21)) return;
  if (!forzar && (await marca(true)) === h.fecha) return;
  // si lleva 7 días sin abrir la app, sólo los días especiales (sin regaños)
  if (!forzar && it && L.abierto && !it.esp) {
    const dias = Math.round((new Date(f) - new Date(L.abierto)) / 864e5);
    if (dias >= 7) { await marca(false, h.fecha); return; }
  }
  const titulo = it ? it.t : T("Hoy es ", "Today is ") + h.n + " " + SIG[h.s];
  const linea = it ? (h.hora < 14 ? it.m : it.a) : "";
  const cuerpo = it ? (it.c ? it.c + "\n" : "") + linea : h.n + " " + (en ? EN : ES)[h.s] + T(" · toca para ver su hora, su consejo y su práctica", " · tap to see its hour, its advice and its practice");
  const pensa = linea.startsWith("💭") || (!it && h.hora >= 14);
  await self.registration.showNotification(titulo, {
    body: cuerpo,
    icon: "glifos/" + String(h.s).padStart(2, "0") + ".webp",
    badge: "icon-192.png",
    tag: "tonalli-dia",
    data: {url: "./?app=1#empieza", sku: it && it.r ? (it.sku || "") : ""},
    actions: it && it.r ? [
      {action: "seguir", title: T("✓ Seguir con Tonalli+", "✓ Continue with Tonalli+")},
      {action: "cancela", title: T("Cancelar", "Cancel")}
    ] : [
      {action: (pensa ? "pensa" : "sueno"), title: (pensa ? T("💭 Anotar mi respuesta", "💭 Write down my answer") : T("🌙 Anotar mi sueño", "🌙 Write down my dream"))},
      {action: "tarjeta", title: T("🎴 Compartir la tarjeta", "🎴 Share the card")}
    ]
  });
  await marca(false, h.fecha);
}
self.addEventListener("periodicsync", e => { if (e.tag === "tonalli-dia") e.waitUntil(avisa(false)); });
self.addEventListener("message", e => { if (e.data && e.data.tipo === "aviso-prueba") e.waitUntil(avisa(true, e.data.idioma)); });
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const que = e.action || "";
  // aviso de renovación de Tonalli+: «Seguir» no hace nada (se renueva sola); «Cancelar» abre las suscripciones de Google Play
  if (que === "seguir") return;
  if (que === "cancela") {
    const sku = (e.notification.data && e.notification.data.sku) || "";
    e.waitUntil(self.clients.openWindow("https://play.google.com/store/account/subscriptions?package=com.corazondeobsidiana.tonalli" + (sku ? "&sku=" + sku : "")));
    return;
  }
  const hash = que === "sueno" ? "#sueno" : que === "pensa" ? "#pensamiento" : que === "tarjeta" ? "#tarjeta" : "#empieza";
  const url = new URL("./?app=1" + hash, self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type: "window", includeUncontrolled: true}).then(ws => {
    for (const w of ws) {
      if (w.url.startsWith(self.registration.scope) && "focus" in w) {
        if (que) w.postMessage({tipo: "abre", que});
        return w.focus();
      }
    }
    return self.clients.openWindow(url);
  }));
});
