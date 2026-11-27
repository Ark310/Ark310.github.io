// Runs before paint (no defer) so a saved light/dark choice never flashes the other theme.
(function () {
  try {
    var t = localStorage.getItem('theme');
    if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
  } catch (_) { /* storage blocked: follow the system theme */ }
})();
