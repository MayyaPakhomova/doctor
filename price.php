<?php
include $_SERVER['DOCUMENT_ROOT'] . '/head.php';
include $_SERVER['DOCUMENT_ROOT'] . '/header.php';
?>
<main  class="price-hero">

<section>
  <div class="container">
    <div class="price-hero__inner">
      <div class="price-hero__content">
        <nav class="breadcrumbs dark" aria-label="Хлебные крошки">
          <ul class="breadcrumbs__list" itemscope itemtype="https://schema.org/BreadcrumbList">
            <li class="breadcrumbs__item" itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
              <a href="index.php" class="breadcrumbs__link" itemprop="item"><span itemprop="name">Главная</span></a>
              <meta itemprop="position" content="1">
            </li>
            <li class="breadcrumbs__item" itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
              <span class="breadcrumbs__current" itemprop="name">Цены</span>
              <meta itemprop="position" content="2">
            </li>
          </ul>
        </nav>
        <div class="top-title text-format">
          <h1>Цены</h1>
          <div class="top-title__text text-format">
            <p>Ознакомьтесь со стоимостью лечения в нашей клинике.</p>
            <p>Указанные цены являются ориентировочными. Точную стоимость лечения уточняйте на ресепшене клиники.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="prices">
  <div class="container">
    <div class="prices__layout">
      <aside class="prices__sidebar">
        <nav class="prices__nav" aria-label="Разделы прайса">
          <a class="prices__nav-link is-active" href="#prices-orthopedics" aria-current="location">Ортопедия</a>
          <a class="prices__nav-link" href="#prices-therapy">Терапия</a>
          <a class="prices__nav-link" href="#prices-surgery">Хирургия</a>
          <a class="prices__nav-link" href="#prices-orthodontics">Ортодонтия</a>
          <a class="prices__nav-link" href="#prices-hygiene">Гигиена</a>
          <a class="prices__nav-link" href="#prices-whitening">Отбеливание</a>
        </nav>
      </aside>

      <div class="prices__content">
        <section class="prices__section" id="prices-orthopedics" data-prices-section>
          <h2 class="prices__title">Ортопедия</h2>

          <div class="prices__group">
            <h3 class="prices__group-title">Виниры</h3>
            <div class="prices__row"><span class="prices__name">Винир E.max стандарт</span><span class="prices__cost">от 50 000 ₽</span></div>
            <div class="prices__row"><span class="prices__name">Винир керамический Эстетик</span><span class="prices__cost">от 80 000 ₽</span></div>
            <div class="prices__row"><span class="prices__name">Винир под ключ</span><span class="prices__cost">от 50 000 ₽</span></div>
            <div class="prices__row"><span class="prices__name">Голливудская улыбка: 10 виниров под ключ</span><span class="prices__cost">от 500 000 ₽</span></div>
          </div>

          <div class="prices__group">
            <h3 class="prices__group-title">Коронка из циркония</h3>
            <div class="prices__row"><span class="prices__name">Коронка циркониевая на зубе</span><span class="prices__cost">от 50 000 ₽</span></div>
          </div>

          <div class="prices__group">
            <h3 class="prices__group-title">Коронка на имплантате</h3>
            <div class="prices__row"><span class="prices__name">Коронка металлокерамическая на импланте</span><span class="prices__cost">от 50 000 ₽</span></div>
            <div class="prices__row"><span class="prices__name">Коронка из диоксида циркония на импланте</span><span class="prices__cost">от 50 000 ₽</span></div>
            <div class="prices__row"><span class="prices__name">Временная коронка на имплантате</span><span class="prices__cost">25 000 ₽</span></div>
          </div>

          <div class="prices__group">
            <h3 class="prices__group-title">Съёмные протезы</h3>
            <div class="prices__row"><span class="prices__name">Протез-бабочка на 1–3 зуба</span><span class="prices__cost">18 000 ₽</span></div>
            <div class="prices__row"><span class="prices__name">Полный съёмный пластиночный протез</span><span class="prices__cost">от 50 000 ₽</span></div>
            <div class="prices__row"><span class="prices__name">Частичный съёмный пластиночный протез</span><span class="prices__cost">от 50 000 ₽</span></div>
            <div class="prices__row"><span class="prices__name">Частичный нейлоновый протез</span><span class="prices__cost">от 50 000 ₽</span></div>
            <div class="prices__row"><span class="prices__name">Бюгельный протез</span><span class="prices__cost">от 100 000 ₽</span></div>
          </div>
        </section>

        <section class="prices__section" id="prices-therapy" data-prices-section>
          <h2 class="prices__title">Терапия</h2>

          <div class="prices__group">
            <h3 class="prices__group-title">Лечение кариеса</h3>
            <div class="prices__row"><span class="prices__name">Лечение поверхностного кариеса</span><span class="prices__cost">12 000 ₽</span></div>
            <div class="prices__row"><span class="prices__name">Лечение глубокого кариеса</span><span class="prices__cost">15 000 ₽</span></div>
            <div class="prices__row"><span class="prices__name">Лечение кариеса под микроскопом</span><span class="prices__cost">15 000 ₽</span></div>
          </div>

          <div class="prices__group">
            <h3 class="prices__group-title">Лечение пульпита</h3>
            <div class="prices__row"><span class="prices__name">Лечение пульпита</span><span class="prices__cost">от 15 000 ₽</span></div>
            <div class="prices__row"><span class="prices__name">Лечение пульпита одноканального зуба</span><span class="prices__cost">от 15 000 ₽</span></div>
            <div class="prices__row"><span class="prices__name">Лечение пульпита четырёхканального зуба</span><span class="prices__cost">от 15 000 ₽</span></div>
          </div>

          <div class="prices__group">
            <h3 class="prices__group-title">Восстановление зуба</h3>
            <div class="prices__row"><span class="prices__name">Художественная реставрация переднего зуба</span><span class="prices__cost">24 000 ₽</span></div>
            <div class="prices__row"><span class="prices__name">Восстановление зуба при помощи керамической вкладки</span><span class="prices__cost">48 000 ₽</span></div>
          </div>
        </section>

        <section class="prices__section" id="prices-surgery" data-prices-section>
          <h2 class="prices__title">Хирургия</h2>

          <div class="prices__group">
            <h3 class="prices__group-title">Имплантация зубов</h3>
            <div class="prices__row"><span class="prices__name">Установка импланта Straumann</span><span class="prices__cost">65 000 ₽</span></div>
            <div class="prices__row"><span class="prices__name">Установка импланта Dentium</span><span class="prices__cost">50 000 ₽</span></div>
          </div>

          <div class="prices__group">
            <h3 class="prices__group-title">Удаление зубов</h3>
            <div class="prices__row"><span class="prices__name">Удаление подвижного зуба</span><span class="prices__cost">10 000 ₽</span></div>
            <div class="prices__row"><span class="prices__name">Простое удаление зуба</span><span class="prices__cost">10 000 ₽</span></div>
            <div class="prices__row"><span class="prices__name">Сложное удаление зуба</span><span class="prices__cost">от 150 000 ₽</span></div>
          </div>

          <div class="prices__group">
            <h3 class="prices__group-title">Удаление зуба мудрости</h3>
            <div class="prices__row"><span class="prices__name">Удаление зуба мудрости</span><span class="prices__cost">от 150 000 ₽</span></div>
            <div class="prices__row"><span class="prices__name">Сложное удаление зуба мудрости</span><span class="prices__cost">от 150 000 ₽</span></div>
          </div>

          <div class="prices__group">
            <h3 class="prices__group-title">Костная пластика</h3>
            <div class="prices__row"><span class="prices__name">Костная пластика</span><span class="prices__cost">от 50 000 ₽</span></div>
            <div class="prices__row"><span class="prices__name">Наращивание костной ткани</span><span class="prices__cost">от 50 000 ₽</span></div>
          </div>

          <div class="prices__group">
            <h3 class="prices__group-title">Синус-лифтинг</h3>
            <div class="prices__row"><span class="prices__name">Закрытый синус-лифтинг</span><span class="prices__cost">от 50 000 ₽</span></div>
            <div class="prices__row"><span class="prices__name">Открытый синус-лифтинг</span><span class="prices__cost">от 50 000 ₽</span></div>
          </div>

          <div class="prices__group">
            <h3 class="prices__group-title">All-on-4/6</h3>
            <div class="prices__row"><span class="prices__name">Установка 4 имплантов Dentium (All-on-4)</span><span class="prices__cost">от 350 000 ₽</span></div>
            <div class="prices__row"><span class="prices__name">Установка 4 имплантов Straumann (All-on-4)</span><span class="prices__cost">от 400 000 ₽</span></div>
            <div class="prices__row"><span class="prices__name">Металлокерамический протез All-on-4</span><span class="prices__cost">от 250 000 ₽</span></div>
            <div class="prices__row"><span class="prices__name">Временный адаптационный протез All-on-6</span><span class="prices__cost">от 250 000 ₽</span></div>
          </div>
        </section>

        <section class="prices__section" id="prices-orthodontics" data-prices-section>
          <h2 class="prices__title">Ортодонтия</h2>

          <div class="prices__group">
            <h3 class="prices__group-title">Брекеты</h3>
            <div class="prices__row"><span class="prices__name">Установка брекет-системы</span><span class="prices__cost">от 130 000 ₽</span></div>
            <div class="prices__row"><span class="prices__name">Металлические самолигирующие брекеты</span><span class="prices__cost">от 130 000 ₽</span></div>
            <div class="prices__row"><span class="prices__name">Керамическая брекет-система</span><span class="prices__cost">от 150 000 ₽</span></div>
            <div class="prices__row"><span class="prices__name">Сапфировая брекет-система</span><span class="prices__cost">от 150 000 ₽</span></div>
          </div>

          <div class="prices__group">
            <h3 class="prices__group-title">Элайнеры</h3>
            <div class="prices__row"><span class="prices__name">Элайнеры</span><span class="prices__cost">от 130 000 ₽</span></div>
            <div class="prices__row"><span class="prices__name">Лечение на элайнерах, 1 степень сложности</span><span class="prices__cost">от 130 000 ₽</span></div>
            <div class="prices__row"><span class="prices__name">Лечение на элайнерах, 2 степень сложности</span><span class="prices__cost">от 150 000 ₽</span></div>
          </div>

          <div class="prices__group">
            <h3 class="prices__group-title">Пластинки</h3>
            <div class="prices__row"><span class="prices__name">Ортодонтическая пластинка</span><span class="prices__cost">25 000 ₽</span></div>
          </div>
        </section>

        <section class="prices__section" id="prices-hygiene" data-prices-section>
          <h2 class="prices__title">Гигиена</h2>

          <div class="prices__group">
            <h3 class="prices__group-title">Профессиональная гигиена полный комплекс</h3>
            <div class="prices__row"><span class="prices__name">Комплексная профгигиена</span><span class="prices__cost">15 000 ₽</span></div>
          </div>
        </section>

        <section class="prices__section" id="prices-whitening" data-prices-section>
          <h2 class="prices__title">Отбеливание</h2>

          <div class="prices__group">
            <h3 class="prices__group-title">Профессиональное отбеливание</h3>
            <div class="prices__row"><span class="prices__name">Отбеливание зубов Amazing White</span><span class="prices__cost">25 000 ₽</span></div>
            <div class="prices__row"><span class="prices__name">Отбеливание зубов ZOOM 4</span><span class="prices__cost">35 000 ₽</span></div>
          </div>
        </section>

        <div class="prices__note text-format">
          <p>Окончательная стоимость лечения определяется после осмотра и составления индивидуального плана лечения.</p>
        </div>
      </div>
    </div>
  </div>
</section>

</main>
<?php
include $_SERVER['DOCUMENT_ROOT'] . '/footer.php';
?>