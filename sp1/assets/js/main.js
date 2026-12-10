/* Ted the Teddy Rabbit — small UX improvements */
(function () {
  'use strict';

  function each(list, fn) { Array.prototype.forEach.call(list, fn); }
  function clean(path) {
    if (path.charAt(0) !== '/') { path = '/' + path; } /* IE omits the leading slash */
    return path.replace(/index\.html$/, '');
  }

  /* Auto-update year in footer */
  each(document.querySelectorAll('[data-year]'), function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* Highlight the current menu item based on URL */
  var here = clean(location.pathname);
  each(document.querySelectorAll('.main-nav a'), function (a) {
    var target = clean(a.pathname);
    if (target === here) {
      a.classList.add('active');
      a.setAttribute('aria-current', 'page');
    }
  });

  /* Contact form validation */
  var form = document.querySelector('form[data-contact]');
  if (form) {
    form.addEventListener('submit', function (e) {
      var errs = [];
      var name = form.elements['name'].value.trim();
      var email = form.elements['email'].value.trim();
      var msg = form.elements['message'].value.trim();
      if (!name) errs.push('Please enter your name.');
      if (!/^\S+@\S+\.\S+$/.test(email)) errs.push('Please enter a valid e-mail.');
      if (msg.length < 10) errs.push('Message must be at least 10 characters.');
      if (errs.length) { e.preventDefault(); alert(errs.join('\n')); }
    });
  }
})();