// Mobile navigation menu toggle for Country Boy Junk Removal Services
(function () {
  var toggleButton = document.querySelector('[data-menu-toggle]');
  var mobileNav = document.getElementById('mobile-nav');

  if (!toggleButton || !mobileNav) {
    return;
  }

  function setMenuState(isOpen) {
    toggleButton.setAttribute('aria-expanded', String(isOpen));
    mobileNav.classList.toggle('is-open', isOpen);
    var label = toggleButton.querySelector('[data-menu-label]');
    if (label) {
      label.textContent = isOpen ? 'Close' : 'Menu';
    }
  }

  toggleButton.addEventListener('click', function () {
    var expanded = toggleButton.getAttribute('aria-expanded') === 'true';
    setMenuState(!expanded);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && toggleButton.getAttribute('aria-expanded') === 'true') {
      setMenuState(false);
      toggleButton.focus();
    }
  });

  mobileNav.addEventListener('click', function (event) {
    if (event.target.closest('a')) {
      setMenuState(false);
    }
  });
})();
