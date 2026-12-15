
document.addEventListener('DOMContentLoaded', function () {
  const prices = document.querySelector('.prices');

  if (!prices) return;

  const links = [...prices.querySelectorAll('.prices__nav-link')];
  const sections = [...prices.querySelectorAll('[data-prices-section]')];

  if (!links.length || !sections.length) return;

  const setActive = function (id) {
    links.forEach(function (link) {
      const active = link.getAttribute('href') === `#${id}`;

      link.classList.toggle('is-active', active);

      if (active) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const updateActive = function () {
    const headerHeight = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 0;
    const offset = headerHeight + 60;
    let current = sections[0];

    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= offset) {
        current = section;
      }
    });

    setActive(current.id);
  };

  links.forEach(function (link) {
    link.addEventListener('click', function (event) {
      const target = document.getElementById(link.hash.slice(1));

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });

      setActive(target.id);
    });
  });

  let ticking = false;

  window.addEventListener('scroll', function () {
    if (ticking) return;

    ticking = true;

    requestAnimationFrame(function () {
      updateActive();
      ticking = false;
    });
  }, { passive: true });

  window.addEventListener('resize', updateActive);

  updateActive();
});
