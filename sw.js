'use strict';
// Speichert alle App-Dateien auf dem Gerät, damit die App ohne Internet läuft.
// Nach jeder Änderung an einer Datei die Versionsnummer erhöhen, sonst zeigt das iPhone weiter die alte Fassung.
const VERSION = 'blutdruckpass-4';
const DATEIEN = [
  'index.html',
  'anleitung.html',
  'manifest.webmanifest',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'tesseract/tesseract.min.js',
  'tesseract/worker.min.js',
  'tesseract/tesseract-core-simd-lstm.wasm.js',
  'tesseract/deu.traineddata.gz'
];

self.addEventListener('install', ev => {
  ev.waitUntil(
    caches.open(VERSION)
      .then(c => c.addAll(DATEIEN.map(d => new Request(d, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', ev => {
  ev.waitUntil(
    caches.keys()
      .then(namen => Promise.all(namen.filter(n => n.startsWith('blutdruckpass-') && n !== VERSION).map(n => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', ev => {
  const url = new URL(ev.request.url);
  if (ev.request.method !== 'GET' || url.origin !== location.origin) return;
  const start = new URL('./', location.href).pathname;
  const ziel = url.pathname === start ? 'index.html' : ev.request;
  ev.respondWith(caches.match(ziel, { ignoreSearch: true }).then(treffer => treffer || fetch(ev.request)));
});
