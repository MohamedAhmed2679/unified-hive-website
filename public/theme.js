// Runs before the page is drawn, so visitors on the dark theme never see a flash of the light one.
(function () {
  var t = null;
  try { t = localStorage.getItem('uh-theme'); } catch (e) { /* storage blocked */ }
  if (t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches) document.documentElement.classList.add('dark');
})();
