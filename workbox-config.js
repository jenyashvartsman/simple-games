/** Builds dist/sw.js after the web export, so the web version works offline. */
module.exports = {
  globDirectory: 'dist',
  globPatterns: ['**/*.{html,js,json,ttf,png,ico}'],
  globIgnores: ['metadata.json', 'sw.js'],
  swDest: 'dist/sw.js',

  // Every screen is the same page, so any address opens offline.
  navigateFallback: '/simple-games/index.html',

  // Expo puts a content hash in these names, so they never need a second download.
  dontCacheBustURLsMatching: /[.-][0-9a-f]{32}(@\dx)?\./,

  // Keep Workbox's own code in sw.js. By default it is loaded from a Google server.
  inlineWorkboxRuntime: true,
  sourcemap: false,

  // The first visit is covered at once. A new release waits until the app is fully closed,
  // so it never reloads the page or mixes two versions during play.
  clientsClaim: true,
  skipWaiting: false,
};
