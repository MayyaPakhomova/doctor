
document.addEventListener('DOMContentLoaded', function () {
  const work = document.querySelector('.work');

  if (!work) return;

  const filters = [...work.querySelectorAll('[data-work-filter]')];
  const cards = [...work.querySelectorAll('[data-work-category]')];
  const categoryLinks = work.querySelectorAll('[data-work-category-link]');
  const moreButton = work.querySelector('[data-work-more]');
  const filtersContainer = work.querySelector('.work__filters');

  const perPage = 6;
  let activeFilter = 'all';
  let visibleCount = perPage;

  const updateCards = function () {
    const filtered = cards.filter(function (card) {
      return activeFilter === 'all' || card.dataset.workCategory === activeFilter;
    });

    cards.forEach(function (card) {
      const index = filtered.indexOf(card);
      card.hidden = index === -1 || index >= visibleCount;
    });

    if (moreButton) {
      moreButton.hidden = filtered.length <= visibleCount;
    }
  };

  filters.forEach(function (button) {
    button.addEventListener('click', function () {
      activeFilter = button.dataset.workFilter;
      visibleCount = perPage;

      filters.forEach(function (item) {
        const active = item === button;

        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });

      updateCards();
    });
  });

  categoryLinks.forEach(function (button) {
    button.addEventListener('click', function () {
      const filter = filters.find(function (item) {
        return item.dataset.workFilter === button.dataset.workCategoryLink;
      });

      if (!filter) return;

      filter.click();

      if (filtersContainer) {
        filtersContainer.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  if (moreButton) {
    moreButton.addEventListener('click', function () {
      visibleCount += perPage;
      updateCards();
    });
  }

  updateCards();
});
