// Runs before paint (no defer): marks that JS is on (so the CSS may hide the phone menu
// behind the ☰ button) and applies a saved light/dark choice so the other theme never flashes.
(function () {
  document.documentElement.classList.add('js');
  try {
    var t = localStorage.getItem('theme');
    if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
  } catch (_) { /* storage blocked: follow the system theme */ }
})();
