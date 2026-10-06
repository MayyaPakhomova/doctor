<?php

include $_SERVER['DOCUMENT_ROOT'] . '/head.php';
include $_SERVER['DOCUMENT_ROOT'] . '/header.php';

?>

<section class="contacts-page">
  <div class="container">
    <div class="top-title text-format">
      <h1>Контакты</h1>

      <div class="top-title__text text-format">
        Свяжитесь с нами удобным способом, чтобы задать вопросы или записаться на консультацию.
      </div>
    </div>
<div class="contacts-page__wrapper">
  <div class="contacts-page__top">
    <div class="contacts-info">
      <div class="contacts-info__item">
        <div class="contacts-info__title">ООО «Москоу Дентал Клиник»</div>

        <div class="contacts-info__inner">
          <div class="contacts-info__text">ИНН 7736641990</div>
          <div class="contacts-info__text">ОГРН 1127746272510</div>
        </div>
      </div>

      <div class="contacts-info__item">
        <div class="contacts-info__title">Телефон</div>
        <a class="contacts-info__text contacts-info__text--large" href="tel:+74993978888">+7 499 397 88 88</a>
      </div>

      <div class="contacts-info__item">
        <div class="contacts-info__title">Электронная почта</div>
        <a class="contacts-info__text contacts-info__text--mail contacts-info__text--large" href="mailto:info@moscowdentalclinic.ru">info@moscowdentalclinic.ru</a>
      </div>

      <div class="contacts-info__item">
        <div class="contacts-info__title">Адрес</div>
        <a class="contacts-info__text" href="https://yandex.ru/maps/-/CTdNUTJR" target="_blank" rel="noopener noreferrer">Москва, ул. Вавилова, д. 79 к. 1</a>
      </div>

      <div class="contacts-info__item">
        <div class="contacts-info__title">Время работы</div>
        <div class="contacts-info__text">Ежедневно с 10:00 до 22:00</div>
      </div>

      <div class="contacts-info__item">
        <div class="contacts-info__title">Мы в социальных сетях</div>

        <div class="contacts-info__socials">
          <a class="contacts-info__social social-icon" href="#" target="_blank" rel="noopener noreferrer" aria-label="Дзен"><?php include 'svg/dzen.php'; ?></a>
          <a class="contacts-info__social social-icon" href="#" target="_blank" rel="noopener noreferrer" aria-label="Telegram"><?php include 'svg/telegram.php'; ?></a>
          <a class="contacts-info__social social-icon" href="#" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><?php include 'svg/instagram.php'; ?></a>
        </div>
      </div>
    </div>

    <div class="contacts-form">
      <h3 class="contacts-form__title">Запишитесь на&nbsp;консультацию</h3>

      <div class="contacts-form__text text-format">
        Оставьте контакты, администратор свяжется с вами и подберёт удобное время.
      </div>

      <form class="consult-form">
        <div class="consult-form__item">
          <input type="text" name="name" placeholder="Имя*" required>
        </div>

        <div class="consult-form__item">
          <input type="tel" name="phone" placeholder="Телефон*" required>
        </div>

        <div class="consult-form__item">
          <textarea name="message" placeholder="Уточните, по какому вопросу нужна консультация"></textarea>
        </div>

        <button class="button mini feedback-form__submit" type="submit">Записаться на консультацию</button>

        <div class="feedback-form__agreements">
          <label class="feedback-form__checkbox">
            <input type="checkbox" name="personal-data" required>
            <span class="feedback-form__checkbox-mark"></span>
            <span class="feedback-form__checkbox-text">Я даю <a href="/soglasie-na-obrabotku-personalnyh-dannyh/">согласие на обработку персональных данных</a></span>
          </label>

          <label class="feedback-form__checkbox">
            <input type="checkbox" name="privacy-policy" required>
            <span class="feedback-form__checkbox-mark"></span>
            <span class="feedback-form__checkbox-text">Я ознакомлен(а) и принимаю <a href="/politika-konfidencialnosti/">политику конфиденциальности</a></span>
          </label>
        </div>
      </form>
    </div>
  </div>

  <div class="contacts-page__route">
    <div class="contacts-route">
      <h3 class="contacts-route__title">Как добраться</h3>

      <div class="contacts-route__text text-format">
        <p>Клиника находится по адресу:<br>Москва, ул. Вавилова, д. 79 к. 1.</p>
      </div>

      <div class="contacts-route__buttons">
        <h4 class="contacts-route__subtitle">От метро</h4>

        <div class="contacts-route__metro">
          <button class="contacts-route__link" type="button" data-route-metro="vavilovskaya">
            <span>Вавиловская</span>
            <i data-lucide="arrow-right"></i>
          </button>

          <button class="contacts-route__link" type="button" data-route-metro="profsoyuznaya">
            <span>Профсоюзная</span>
            <i data-lucide="arrow-right"></i>
          </button>

          <button class="contacts-route__link" type="button" data-route-metro="novye-cheremushki">
            <span>Новые Черёмушки</span>
            <i data-lucide="arrow-right"></i>
          </button>
        </div>

        <button class="button trans mini contacts-route__car" type="button" data-route-car>
          На автомобиле
          <i data-lucide="arrow-up-right"></i>
        </button>
      </div>
    </div>

    <div class="contacts-map">
      <div class="contacts-map__container" id="map"></div>
    </div>
  </div>
</div>
  </div>
</section>

<?php

include $_SERVER['DOCUMENT_ROOT'] . '/footer.php';

?>