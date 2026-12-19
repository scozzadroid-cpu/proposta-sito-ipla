// Menu principale su schermi stretti: apre e chiude la navigazione.
// Senza JavaScript il menu resta sempre visibile.
(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav-principale');
  if (!btn || !nav) return;
  btn.hidden = false;
  nav.setAttribute('data-chiuso', '');
  btn.addEventListener('click', function () {
    var aperto = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!aperto));
    if (aperto) nav.setAttribute('data-chiuso', '');
    else nav.removeAttribute('data-chiuso');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
      btn.click();
      btn.focus();
    }
  });
})();
