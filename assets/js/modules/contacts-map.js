document.addEventListener('DOMContentLoaded', function () {
  const mapElement = document.getElementById('contacts-map');
  const mapContainer = document.querySelector('.contacts-map');

  if (!mapElement || !mapContainer) return;

  const clinicCoords = [55.678913, 37.546616];

  const metroPoints = {
    vavilovskaya: [55.684065, 37.540079],
    profsoyuznaya: [55.677315, 37.561837],
    'novye-cheremushki': [55.671255, 37.555370],
  };

  mapElement.style.pointerEvents = 'none';

  const styleElement = document.createElement('style');

  styleElement.innerHTML = `
    #contacts-map [class*="ground-pane"] {
      filter: grayscale(.6) sepia(.1) saturate(.7) brightness(1.05);
      opacity: .65;
      transition: filter .4s ease, opacity .4s ease;
    }

    #contacts-map.is-active [class*="ground-pane"] {
      filter: none;
      opacity: 1;
    }
  `;

  document.head.appendChild(styleElement);

  const mapTitle = document.createElement('div');

  mapTitle.className = 'map__title';
  mapTitle.textContent = 'Для активации карты нажмите на нее';

  mapContainer.appendChild(mapTitle);

  let mapActivated = false;

  const activateMap = function () {
    if (mapActivated) return;

    mapActivated = true;
    mapElement.style.pointerEvents = 'auto';
    mapElement.classList.add('is-active');
    mapContainer.setAttribute('data-lenis-prevent-wheel', '');
    mapTitle.remove();
  };

  mapContainer.addEventListener('click', activateMap);
  mapContainer.addEventListener('pointerup', activateMap);

  mapContainer.addEventListener('mousemove', function (event) {
    if (mapActivated) return;

    mapTitle.style.display = 'block';
    mapTitle.style.top = `${event.clientY - this.getBoundingClientRect().top + 20}px`;
    mapTitle.style.left = `${event.clientX - this.getBoundingClientRect().left + 20}px`;
  });

  mapContainer.addEventListener('mouseleave', function () {
    if (mapActivated) return;

    mapTitle.style.display = 'none';
  });

  const initContactsMap = function () {
    ymaps.ready(function () {
      const map = new ymaps.Map('contacts-map', {
        center: clinicCoords,
        zoom: 18,
        controls: [],
      });

      const placemark = new ymaps.Placemark(
        clinicCoords,
        {},
        {
          iconLayout: 'default#image',
          iconImageHref: '/wp-content/themes/moscowdentalclinic_theme/assets/img/security-pin.svg',
          iconImageSize: [50, 50],
          iconImageOffset: [-24, -50],
        },
      );

      map.geoObjects.add(placemark);

      let activeRoute = null;

      const metroButtons = document.querySelectorAll('[data-route-metro]');
      const carButton = document.querySelector('[data-route-car]');

      const removeRoute = function () {
        if (!activeRoute) return;

        map.geoObjects.remove(activeRoute);
        activeRoute = null;
      };

      metroButtons.forEach(function (button) {
        button.addEventListener('click', function () {
          const metro = button.dataset.routeMetro;
          const metroCoords = metroPoints[metro];

          if (!metroCoords) return;

          activateMap();

          if (button.classList.contains('is-active')) {
            removeRoute();
            button.classList.remove('is-active');

            map.setCenter(clinicCoords, 18);

            return;
          }

          removeRoute();

          metroButtons.forEach(function (item) {
            item.classList.remove('is-active');
          });

          button.classList.add('is-active');

          activeRoute = new ymaps.multiRouter.MultiRoute(
            {
              referencePoints: [
                metroCoords,
                clinicCoords,
              ],
              params: {
                routingMode: 'pedestrian',
              },
            },
            {
              boundsAutoApply: true,
              wayPointVisible: false,
              pinVisible: false,
            },
          );

          map.geoObjects.add(activeRoute);
        });
      });

      if (carButton) {
        carButton.addEventListener('click', function () {
          window.open(
            `https://yandex.ru/maps/?rtext=~${clinicCoords.join(',')}&rtt=auto`,
            '_blank',
            'noopener,noreferrer',
          );
        });
      }
    });
  };

  if (typeof ymaps !== 'undefined') {
    initContactsMap();

    return;
  }

  const script = document.createElement('script');

  script.src = 'https://api-maps.yandex.ru/2.1/?lang=ru_RU';
  script.onload = initContactsMap;

  document.head.appendChild(script);
});