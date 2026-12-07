// Minimaler Worker für Illusion Bowling: liefert ausschließlich die
// statischen Dateien (index.html, style.css, main.js, levels.js) aus.
// Three.js kommt weiterhin per CDN (unpkg), es gibt keinen Build-Schritt.

const HAS_EXTENSION = /\.[a-z0-9]+$/i;

export default {
  async fetch(request, env) {
    const res = await env.ASSETS.fetch(request);
    if (res.status !== 404) return res;

    // Unbekannte Pfade ohne Dateiendung (z. B. /spiel) auf die Startseite
    // umlenken, statt eine 404 zu zeigen.
    const url = new URL(request.url);
    if (HAS_EXTENSION.test(url.pathname)) return res;
    return env.ASSETS.fetch(new URL("/", url), request);
  },
};
