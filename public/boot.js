// Runs before the page paints. Kept as a file so the Content-Security-Policy needs no inline script.
try {
  var theme = localStorage.getItem('rh:theme');
  if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme;
  // A language chosen earlier applies when an unprefixed (English) page is opened directly.
  var lang = localStorage.getItem('rh:lang');
  var first = location.pathname.split('/')[1];
  if ((lang === 'es' || lang === 'it') && first !== 'es' && first !== 'it') {
    location.replace('/' + lang + location.pathname + location.search + location.hash);
  }
} catch (e) {}
