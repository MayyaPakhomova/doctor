<?php
include $_SERVER['DOCUMENT_ROOT'] . '/head.php';
include $_SERVER['DOCUMENT_ROOT'] . '/header.php';
?>
<main class="work-hero">
  <div class="fluid-decor">
    <div class="fluid-glow"></div>
  </div>
  <div class="work-hero__section">
    <section>
      <div class="container">
        <div class="work-hero__inner">
          <div class="work-hero__content">
            <nav class="breadcrumbs dark" aria-label="Хлебные крошки">
              <ul class="breadcrumbs__list" itemscope itemtype="https://schema.org/BreadcrumbList">
                <li class="breadcrumbs__item" itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
                  <a href="index.php" class="breadcrumbs__link" itemprop="item"><span itemprop="name">Главная</span></a>
                  <meta itemprop="position" content="1">
                </li>
                <li class="breadcrumbs__item" itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
                  <span class="breadcrumbs__current" itemprop="name">Наши работы</span>
                  <meta itemprop="position" content="2">
                </li>
              </ul>
            </nav>
            <div class="top-title text-format">
              <h1>Наши работы</h1>
              <div class="top-title__text text-format">
                <p> Примеры лечения пациентов нашей клиники.</p>
                <p> Сравните фотографии до и после, чтобы увидеть, какие задачи решали врачи и каких результатов удалось добиться.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="work">
      <div class="container">

        <div class="work__filters" role="group" aria-label="Фильтр работ">
          <button class="work__filter is-active" type="button" data-work-filter="all" aria-pressed="true">Все работы</button>
          <button class="work__filter" type="button" data-work-filter="orthopedics" aria-pressed="false">Ортопедия</button>
          <button class="work__filter" type="button" data-work-filter="therapy" aria-pressed="false">Терапия</button>
          <button class="work__filter" type="button" data-work-filter="surgery" aria-pressed="false">Хирургия</button>
          <button class="work__filter" type="button" data-work-filter="orthodontics" aria-pressed="false">Ортодонтия</button>
          <button class="work__filter" type="button" data-work-filter="hygiene" aria-pressed="false">Гигиена</button>
          <button class="work__filter" type="button" data-work-filter="whitening" aria-pressed="false">Отбеливание</button>
          <button class="work__filter" type="button" data-work-filter="comfort" aria-pressed="false">Комфорт</button>
        </div>



        <div class="work__grid">
          <article class="work-card" data-work-category="surgery">
            <div class="work-card__content text-format">
              <button class="work-card__category" type="button" data-work-category-link="surgery">Хирургия</button>
              <h3 class="work-card__title">Восстановление зубов при полной потере</h3>
              <div class="work-card__text">Провели комплексное лечение и восстановили функцию и эстетику зубного ряда.</div>
            </div>
            <div class="before-after__compare work-card__compare">
              <div class="before-after__after"><img src="assets/img/results/result-after.webp" alt="Результат после лечения"></div>
              <div class="before-after__before"><img src="assets/img/results/result-before.webp" alt="Состояние до лечения"></div>
              <div class="before-after__label before-after__label--after">После</div>
              <div class="before-after__label before-after__label--before">До</div>
              <button class="before-after__drag" type="button" aria-label="Сравнить результат до и после"><i data-lucide="chevrons-left-right"></i></button>
            </div>
          </article>

          <article class="work-card" data-work-category="therapy">
            <div class="work-card__content text-format">
              <button class="work-card__category" type="button" data-work-category-link="therapy">Терапия</button>
              <h3 class="work-card__title">Восстановление переднего зуба</h3>
              <div class="work-card__text">Восстановили повреждённый зуб, сохранив естественную форму, цвет и прозрачность эмали.</div>
            </div>
            <div class="before-after__compare work-card__compare">
              <div class="before-after__after"><img src="assets/img/results/result-after.webp" alt="Результат после лечения"></div>
              <div class="before-after__before"><img src="assets/img/results/result-before.webp" alt="Состояние до лечения"></div>
              <div class="before-after__label before-after__label--after">После</div>
              <div class="before-after__label before-after__label--before">До</div>
              <button class="before-after__drag" type="button" aria-label="Сравнить результат до и после"><i data-lucide="chevrons-left-right"></i></button>
            </div>
          </article>

          <article class="work-card" data-work-category="orthodontics">
            <div class="work-card__content text-format">
              <button class="work-card__category" type="button" data-work-category-link="orthodontics">Ортодонтия</button>
              <h3 class="work-card__title">Исправление скученности зубов</h3>
              <div class="work-card__text">Скорректировали положение зубов и прикус, добившись ровного и гармоничного зубного ряда.</div>
            </div>
            <div class="before-after__compare work-card__compare">
              <div class="before-after__after"><img src="assets/img/results/result-after.webp" alt="Результат после лечения"></div>
              <div class="before-after__before"><img src="assets/img/results/result-before.webp" alt="Состояние до лечения"></div>
              <div class="before-after__label before-after__label--after">После</div>
              <div class="before-after__label before-after__label--before">До</div>
              <button class="before-after__drag" type="button" aria-label="Сравнить результат до и после"><i data-lucide="chevrons-left-right"></i></button>
            </div>
          </article>

          <article class="work-card" data-work-category="whitening">
            <div class="work-card__content text-format">
              <button class="work-card__category" type="button" data-work-category-link="whitening">Отбеливание</button>
              <h3 class="work-card__title">Осветление эмали и выравнивание оттенка</h3>
              <div class="work-card__text">Провели профессиональное отбеливание и сделали оттенок зубов светлее и равномернее.</div>
            </div>
            <div class="before-after__compare work-card__compare">
              <div class="before-after__after"><img src="assets/img/results/result-after.webp" alt="Результат после лечения"></div>
              <div class="before-after__before"><img src="assets/img/results/result-before.webp" alt="Состояние до лечения"></div>
              <div class="before-after__label before-after__label--after">После</div>
              <div class="before-after__label before-after__label--before">До</div>
              <button class="before-after__drag" type="button" aria-label="Сравнить результат до и после"><i data-lucide="chevrons-left-right"></i></button>
            </div>
          </article>

          <article class="work-card" data-work-category="orthopedics">
            <div class="work-card__content text-format">
              <button class="work-card__category" type="button" data-work-category-link="orthopedics">Ортопедия</button>
              <h3 class="work-card__title">Восстановление жевательных зубов</h3>
              <div class="work-card__text">Восстановили анатомическую форму зубов и полноценную жевательную функцию.</div>
            </div>
            <div class="before-after__compare work-card__compare">
              <div class="before-after__after"><img src="assets/img/results/result-after.webp" alt="Результат после лечения"></div>
              <div class="before-after__before"><img src="assets/img/results/result-before.webp" alt="Состояние до лечения"></div>
              <div class="before-after__label before-after__label--after">После</div>
              <div class="before-after__label before-after__label--before">До</div>
              <button class="before-after__drag" type="button" aria-label="Сравнить результат до и после"><i data-lucide="chevrons-left-right"></i></button>
            </div>
          </article>

          <article class="work-card" data-work-category="therapy">
            <div class="work-card__content text-format">
              <button class="work-card__category" type="button" data-work-category-link="therapy">Терапия</button>
              <h3 class="work-card__title">Эстетическая реставрация зубов</h3>
              <div class="work-card__text">Скорректировали форму зубов, сохранив естественный вид улыбки.</div>
            </div>
            <div class="before-after__compare work-card__compare">
              <div class="before-after__after"><img src="assets/img/results/result-after.webp" alt="Результат после лечения"></div>
              <div class="before-after__before"><img src="assets/img/results/result-before.webp" alt="Состояние до лечения"></div>
              <div class="before-after__label before-after__label--after">После</div>
              <div class="before-after__label before-after__label--before">До</div>
              <button class="before-after__drag" type="button" aria-label="Сравнить результат до и после"><i data-lucide="chevrons-left-right"></i></button>
            </div>
          </article>

          <article class="work-card" data-work-category="orthopedics">
            <div class="work-card__content text-format">
              <button class="work-card__category" type="button" data-work-category-link="orthopedics">Ортопедия</button>
              <h3 class="work-card__title">Восстановление улыбки с помощью коронок</h3>
              <div class="work-card__text">Восстановили форму и эстетику передних зубов с помощью ортопедических конструкций.</div>
            </div>
            <div class="before-after__compare work-card__compare">
              <div class="before-after__after"><img src="assets/img/results/result-after.webp" alt="Результат после лечения"></div>
              <div class="before-after__before"><img src="assets/img/results/result-before.webp" alt="Состояние до лечения"></div>
              <div class="before-after__label before-after__label--after">После</div>
              <div class="before-after__label before-after__label--before">До</div>
              <button class="before-after__drag" type="button" aria-label="Сравнить результат до и после"><i data-lucide="chevrons-left-right"></i></button>
            </div>
          </article>

          <article class="work-card" data-work-category="orthodontics">
            <div class="work-card__content text-format">
              <button class="work-card__category" type="button" data-work-category-link="orthodontics">Ортодонтия</button>
              <h3 class="work-card__title">Коррекция положения зубов</h3>
              <div class="work-card__text">Провели ортодонтическое лечение и добились правильного положения зубов.</div>
            </div>
            <div class="before-after__compare work-card__compare">
              <div class="before-after__after"><img src="assets/img/results/result-after.webp" alt="Результат после лечения"></div>
              <div class="before-after__before"><img src="assets/img/results/result-before.webp" alt="Состояние до лечения"></div>
              <div class="before-after__label before-after__label--after">После</div>
              <div class="before-after__label before-after__label--before">До</div>
              <button class="before-after__drag" type="button" aria-label="Сравнить результат до и после"><i data-lucide="chevrons-left-right"></i></button>
            </div>
          </article>

          <article class="work-card" data-work-category="hygiene">
            <div class="work-card__content text-format">
              <button class="work-card__category" type="button" data-work-category-link="hygiene">Гигиена</button>
              <h3 class="work-card__title">Профессиональная гигиена полости рта</h3>
              <div class="work-card__text">Удалили зубной налёт и твёрдые отложения, восстановив естественный вид поверхности зубов.</div>
            </div>
            <div class="before-after__compare work-card__compare">
              <div class="before-after__after"><img src="assets/img/results/result-after.webp" alt="Результат после лечения"></div>
              <div class="before-after__before"><img src="assets/img/results/result-before.webp" alt="Состояние до лечения"></div>
              <div class="before-after__label before-after__label--after">После</div>
              <div class="before-after__label before-after__label--before">До</div>
              <button class="before-after__drag" type="button" aria-label="Сравнить результат до и после"><i data-lucide="chevrons-left-right"></i></button>
            </div>
          </article>

          <article class="work-card" data-work-category="comfort">
            <div class="work-card__content text-format">
              <button class="work-card__category" type="button" data-work-category-link="comfort">Комфорт</button>
              <h3 class="work-card__title">Лечение зубов под седацией</h3>
              <div class="work-card__text">Провели восстановление повреждённых зубов с применением седации для комфортного лечения.</div>
            </div>
            <div class="before-after__compare work-card__compare">
              <div class="before-after__after"><img src="assets/img/results/result-after.webp" alt="Результат после лечения"></div>
              <div class="before-after__before"><img src="assets/img/results/result-before.webp" alt="Состояние до лечения"></div>
              <div class="before-after__label before-after__label--after">После</div>
              <div class="before-after__label before-after__label--before">До</div>
              <button class="before-after__drag" type="button" aria-label="Сравнить результат до и после"><i data-lucide="chevrons-left-right"></i></button>
            </div>
          </article>
        </div>


        <div class="work__bottom">
          <button class="button work__more" type="button" data-work-more>Показать ещё</button>
        </div>
      </div>
    </section>
  </div>
</main>
<?php
include $_SERVER['DOCUMENT_ROOT'] . '/footer.php';
?>