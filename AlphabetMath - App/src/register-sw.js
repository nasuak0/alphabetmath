/* AlphabetMath — turns on the offline helper (public/sw.js).

   Website build only: `npm run dev` skips it (import.meta.env.PROD is false),
   so a stale saved copy can never hide a change while you work.
   This is shell plumbing, not app code — the app itself still lives in
   "AlphabetMath - Mobile/zmath/". */
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register(import.meta.env.BASE_URL + 'sw.js')
      .then(() => navigator.serviceWorker.ready)
      .then((reg) => {
        // Hand the helper every file this page already loaded, so it can save them.
        const urls = performance
          .getEntriesByType('resource')
          .map((entry) => entry.name)
          .filter((url) => url.startsWith(location.origin));
        if (reg.active) reg.active.postMessage({ type: 'cache-urls', urls });
      })
      .catch(() => {}); // No helper = the site still works online, just not offline.
  });
}
