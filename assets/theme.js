// Theme button and footer year for the app pages. Same behaviour as on the home page:
// the site follows the device's light or dark setting until the visitor picks the other one.
(function () {
  var root = document.documentElement;
  var btn = document.getElementById('theme-btn');
  var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function systemTheme() { return media && media.matches ? 'dark' : 'light'; }
  function currentTheme() { return root.getAttribute('data-theme') || systemTheme(); }
  function label() {
    var next = currentTheme() === 'dark' ? 'light' : 'dark';
    btn.setAttribute('aria-label', 'Switch to ' + next + ' theme');
    btn.title = 'Switch to ' + next + ' theme';
  }

  btn.addEventListener('click', function () {
    var next = currentTheme() === 'dark' ? 'light' : 'dark';
    try {
      if (next === systemTheme()) {
        root.removeAttribute('data-theme');
        localStorage.removeItem('theme');
      } else {
        root.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
      }
    } catch (e) {
      root.setAttribute('data-theme', next);
    }
    label();
  });

  if (media) {
    if (media.addEventListener) media.addEventListener('change', label);
    else if (media.addListener) media.addListener(label);
  }
  label();
  document.getElementById('year').textContent = new Date().getFullYear();
})();
