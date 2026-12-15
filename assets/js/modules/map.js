document.addEventListener('DOMContentLoaded', function () {
  const mapElement = document.getElementById('map');
  const mapContainer = document.querySelector('.map');

  if (!mapElement || !mapContainer) return;

  ymaps.ready(function () {
    const myMap = new ymaps.Map('map', {
      center: [55.678913, 37.546616],
      zoom: 16.2,
      controls: []
    });

    const myPlacemark = new ymaps.Placemark(
      [55.678913, 37.546616],
      {},
      {
        iconLayout: 'default#image',
        iconImageHref: '/wp-content/themes/moscowdentalclinic_theme/assets/img/security-pin.svg',
        iconImageSize: [50, 50],
        iconImageOffset: [-24, -50]
      }
    );

    myMap.geoObjects.add(myPlacemark);
  });

  mapElement.style.pointerEvents = 'none';

  const styleElement = document.createElement('style');

  styleElement.innerHTML = `
    [class*="ground-pane"] {
      filter: grayscale(.6) sepia(.1) saturate(.7) brightness(1.05);
    }
  `;

  document.head.appendChild(styleElement);

  const mapTitle = document.createElement('div');

  mapTitle.className = 'map__title';
  mapTitle.textContent = 'Для активации карты нажмите на нее';

  mapContainer.appendChild(mapTitle);

  let activated = false;

  const activateMap = function () {
    if (activated) return;
    activated = true;

    mapElement.style.pointerEvents = 'auto';
    mapContainer.setAttribute('data-lenis-prevent-wheel', '');

    mapTitle.remove();
    styleElement.remove();
  };

  mapContainer.addEventListener('click', activateMap);
  mapContainer.addEventListener('pointerup', activateMap);

  mapContainer.onmousemove = function (event) {
    if (activated) return;

    mapTitle.style.display = 'block';
    mapTitle.style.top = `${event.clientY - this.getBoundingClientRect().top + 20}px`;
    mapTitle.style.left = `${event.clientX - this.getBoundingClientRect().left + 20}px`;
  };

  mapContainer.onmouseleave = function () {
    if (activated) return;
    mapTitle.style.display = 'none';
  };
});