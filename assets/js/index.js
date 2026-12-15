"use strict";

function initAccordion(accordionSelector, itemClass, contentClass) {
  document.querySelectorAll(accordionSelector).forEach(function (container) {
    var items = container.querySelectorAll(itemClass);
    items.forEach(function (item) {
      var content = item.querySelector(contentClass);
      item.addEventListener('click', function (e) {
        if (e.target.closest(contentClass)) return;
        var isOpen = item.classList.contains('is-open');
        items.forEach(function (other) {
          if (other !== item) {
            other.classList.remove('is-open');
            var otherContent = other.querySelector(contentClass);
            otherContent.style.maxHeight = "0";
          }
        });
        if (isOpen) {
          content.style.maxHeight = content.scrollHeight + "px";
          setTimeout(function () {
            content.style.maxHeight = "0";
          }, 10);
          item.classList.remove('is-open');
        } else {
          item.classList.add('is-open');
          content.style.maxHeight = content.scrollHeight + "px";
        }
      });
      if (item.classList.contains('is-open')) {
        setTimeout(function () {
          content.style.maxHeight = content.scrollHeight + "px";
        }, 100);
      } else {
        content.style.maxHeight = "0";
      }
    });
  });
}

// Инициализация
document.addEventListener('DOMContentLoaded', function () {
  // FAQ
  initAccordion('.faq-accordion', '.faq-accordion__item', '.faq-accordion__content');
});
"use strict";

document.addEventListener('DOMContentLoaded', function () {
  /* -------------------------
     1. Типографика .text-format
     Заменяет пробелы после коротких слов на неразрывные,
     фиксит инициалы и кавычки
  -------------------------- */
  function processNode(node) {
    if (node.nodeType === 3) {
      var text = node.textContent;
      if (!text.trim()) return;
      text = text.replace(/(\s|^)([А-Яа-яЁё]{1,2})\s+([А-Яа-яЁё]{1,2})(\s|$)/g, "$1$2\xA0$3\xA0");
      text = text.replace(/(\s|^)([А-Яа-яЁё]{1,2})\s/g, "$1$2\xA0");
      text = text.replace(/([А-ЯЁ])\.\s+([А-ЯЁ])\./g, "$1.\xA0$2.").replace(/([А-ЯЁ])\.\s+([А-ЯЁ][а-яё]+)/g, "$1.\xA0$2");
      text = text.replace(/"([^"]+)"/g, '«$1»');
      node.textContent = text;
    } else if (node.nodeType === 1) {
      node.childNodes.forEach(processNode);
    }
  }
  document.querySelectorAll('.text-format').forEach(function (el) {
    return processNode(el);
  });
  /* -------------------------
     1. Типографика .text-clean
     Удаление точек
       -------------------------- */
  document.querySelectorAll('.text-clean').forEach(function (item) {
    var walker = document.createTreeWalker(item, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (walker.nextNode()) {
      if (walker.currentNode.textContent.trim()) {
        nodes.push(walker.currentNode);
      }
    }
    var lastNode = nodes.at(-1);
    if (lastNode) {
      lastNode.textContent = lastNode.textContent.replace(/\.(\s*)$/, '$1');
    }
  });

  /* -------------------------
    Кнопка "наверх"
  -------------------------- */
  function initBackToTop() {
    var backTopButton = document.querySelector('.back-top');
    if (!backTopButton) {
      return;
    }
    var toggleButtonState = function toggleButtonState() {
      var isVisible = window.pageYOffset > 200;
      backTopButton.classList.toggle('active', isVisible);
    };
    window.addEventListener('scroll', toggleButtonState);
    backTopButton.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
    toggleButtonState();
  }
  initBackToTop();
  var doctor = document.querySelector('.hero__doctor');
  var visual = document.querySelector('.hero__visual');
  if (doctor && visual) {
    var setDoctorWidth = function setDoctorWidth() {
      var doctorWidth = doctor.getBoundingClientRect().width;
      visual.style.setProperty('--doctor-width', "".concat(doctorWidth, "px"));
    };
    var observer = new ResizeObserver(setDoctorWidth);
    observer.observe(doctor);
    if (doctor.complete) {
      setDoctorWidth();
    } else {
      doctor.addEventListener('load', setDoctorWidth);
    }
  }
  var about = document.querySelector('.about');
  if (about) {
    var aboutTitle = about.querySelector('.about__title h2');
    if (aboutTitle) {
      var setAboutTitleHeight = function setAboutTitleHeight() {
        about.style.setProperty('--about-title-height', "".concat(aboutTitle.offsetHeight, "px"));
      };
      setAboutTitleHeight();
      var titleObserver = new ResizeObserver(setAboutTitleHeight);
      titleObserver.observe(aboutTitle);
    }
  }
});
var wysiwygImages = document.querySelectorAll('.wysiwyg-component img');
var wysiwygVideos = document.querySelectorAll('.wysiwyg-component video');
wysiwygImages.forEach(function (wysiwygImage) {
  var setWysiwygImageType = function setWysiwygImageType() {
    if (wysiwygImage.naturalWidth > wysiwygImage.naturalHeight) {
      wysiwygImage.classList.add('is-landscape');
    } else {
      wysiwygImage.classList.add('is-vertical');
    }
  };
  if (wysiwygImage.complete) {
    setWysiwygImageType();
  } else {
    wysiwygImage.addEventListener('load', setWysiwygImageType);
  }
});
wysiwygVideos.forEach(function (wysiwygVideo) {
  var setWysiwygVideoType = function setWysiwygVideoType() {
    if (wysiwygVideo.videoWidth > wysiwygVideo.videoHeight) {
      wysiwygVideo.classList.add('is-landscape');
    } else {
      wysiwygVideo.classList.add('is-vertical');
    }
  };
  if (wysiwygVideo.readyState >= 1) {
    setWysiwygVideoType();
  } else {
    wysiwygVideo.addEventListener('loadedmetadata', setWysiwygVideoType);
  }
});

/* -------------------------
 Для слабовидящих
-------------------------- */
document.addEventListener('DOMContentLoaded', function () {
  new isvek.Bvi({
    target: '.bvi-open',
    theme: 'white',
    fontFamily: 'arial',
    fontSize: 16,
    letterSpacing: 'normal',
    lineHeight: 'normal',
    images: 'grayscale',
    speech: true,
    panelFixed: true,
    panelHide: false,
    reload: false,
    lang: 'ru-RU',
    copyright: true
  });
});
"use strict";

document.addEventListener('DOMContentLoaded', function () {
  var mapElement = document.getElementById('contacts-map');
  var mapContainer = document.querySelector('.contacts-map');
  if (!mapElement || !mapContainer) return;
  var clinicCoords = [55.678913, 37.546616];
  var metroPoints = {
    vavilovskaya: [55.684065, 37.540079],
    profsoyuznaya: [55.677315, 37.561837],
    'novye-cheremushki': [55.671255, 37.555370]
  };
  mapElement.style.pointerEvents = 'none';
  var styleElement = document.createElement('style');
  styleElement.innerHTML = "\n    #contacts-map [class*=\"ground-pane\"] {\n      filter: grayscale(.6) sepia(.1) saturate(.7) brightness(1.05);\n      opacity: .65;\n      transition: filter .4s ease, opacity .4s ease;\n    }\n\n    #contacts-map.is-active [class*=\"ground-pane\"] {\n      filter: none;\n      opacity: 1;\n    }\n  ";
  document.head.appendChild(styleElement);
  var mapTitle = document.createElement('div');
  mapTitle.className = 'map__title';
  mapTitle.textContent = 'Для активации карты нажмите на нее';
  mapContainer.appendChild(mapTitle);
  var mapActivated = false;
  var activateMap = function activateMap() {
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
    mapTitle.style.top = "".concat(event.clientY - this.getBoundingClientRect().top + 20, "px");
    mapTitle.style.left = "".concat(event.clientX - this.getBoundingClientRect().left + 20, "px");
  });
  mapContainer.addEventListener('mouseleave', function () {
    if (mapActivated) return;
    mapTitle.style.display = 'none';
  });
  var initContactsMap = function initContactsMap() {
    ymaps.ready(function () {
      var map = new ymaps.Map('contacts-map', {
        center: clinicCoords,
        zoom: 18,
        controls: []
      });
      var placemark = new ymaps.Placemark(clinicCoords, {}, {
        iconLayout: 'default#image',
        iconImageHref: '/wp-content/themes/moscowdentalclinic_theme/assets/img/security-pin.svg',
        iconImageSize: [50, 50],
        iconImageOffset: [-24, -50]
      });
      map.geoObjects.add(placemark);
      var activeRoute = null;
      var metroButtons = document.querySelectorAll('[data-route-metro]');
      var carButton = document.querySelector('[data-route-car]');
      var removeRoute = function removeRoute() {
        if (!activeRoute) return;
        map.geoObjects.remove(activeRoute);
        activeRoute = null;
      };
      metroButtons.forEach(function (button) {
        button.addEventListener('click', function () {
          var metro = button.dataset.routeMetro;
          var metroCoords = metroPoints[metro];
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
          activeRoute = new ymaps.multiRouter.MultiRoute({
            referencePoints: [metroCoords, clinicCoords],
            params: {
              routingMode: 'pedestrian'
            }
          }, {
            boundsAutoApply: true,
            wayPointVisible: false,
            pinVisible: false
          });
          map.geoObjects.add(activeRoute);
        });
      });
      if (carButton) {
        carButton.addEventListener('click', function () {
          window.open("https://yandex.ru/maps/?rtext=~".concat(clinicCoords.join(','), "&rtt=auto"), '_blank', 'noopener,noreferrer');
        });
      }
    });
  };
  if (typeof ymaps !== 'undefined') {
    initContactsMap();
    return;
  }
  var script = document.createElement('script');
  script.src = 'https://api-maps.yandex.ru/2.1/?lang=ru_RU';
  script.onload = initContactsMap;
  document.head.appendChild(script);
});
"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
var doctorSingle = document.querySelector('.doctor-single');
var doctorInfoAside = document.querySelector('.doctor-info__aside');
if (doctorSingle && doctorInfoAside) {
  var ticking = false;
  var toggleDoctorAside = function toggleDoctorAside() {
    var headerHeight = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 0;
    var doctorBottom = doctorSingle.getBoundingClientRect().bottom;
    doctorInfoAside.classList.toggle('is-visible', doctorBottom <= headerHeight);
    ticking = false;
  };
  var handleDoctorScroll = function handleDoctorScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(toggleDoctorAside);
  };
  toggleDoctorAside();
  window.addEventListener('scroll', handleDoctorScroll, {
    passive: true
  });
  window.addEventListener('resize', toggleDoctorAside);
}
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-education-toggle]').forEach(function (button) {
    var section = button.closest('.doctor-info__section');
    var list = section.querySelector('.doctor-info__education');
    var items = list.querySelectorAll('.doctor-info__education-item');
    if (items.length <= 4) return;
    var extraItems = Array.from(items).slice(4);
    var expanded = false;
    extraItems.forEach(function (item) {
      item.hidden = true;
    });
    button.hidden = false;
    button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
      var startHeight, previousOverflow, endHeight, animation;
      return _regeneratorRuntime().wrap(function _callee$(_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            if (!button.disabled) {
              _context.next = 2;
              break;
            }
            return _context.abrupt("return");
          case 2:
            button.disabled = true;
            startHeight = list.getBoundingClientRect().height;
            previousOverflow = list.style.overflow;
            expanded = !expanded;
            extraItems.forEach(function (item) {
              item.hidden = !expanded;
            });
            endHeight = list.getBoundingClientRect().height;
            extraItems.forEach(function (item) {
              item.hidden = false;
            });
            list.style.overflow = 'hidden';
            animation = list.animate([{
              height: "".concat(startHeight, "px")
            }, {
              height: "".concat(endHeight, "px")
            }], {
              duration: 350,
              easing: 'ease-in-out'
            });
            extraItems.forEach(function (item) {
              item.animate([{
                opacity: expanded ? 0 : 1
              }, {
                opacity: expanded ? 1 : 0
              }], {
                duration: 350,
                easing: 'ease-in-out'
              });
            });
            _context.next = 14;
            return animation.finished;
          case 14:
            extraItems.forEach(function (item) {
              item.hidden = !expanded;
            });
            list.style.overflow = previousOverflow;
            button.setAttribute('aria-expanded', String(expanded));
            button.textContent = expanded ? 'Свернуть' : 'Смотреть все';
            button.disabled = false;
          case 19:
          case "end":
            return _context.stop();
        }
      }, _callee);
    })));
  });
});
"use strict";

document.addEventListener("DOMContentLoaded", function () {
  var selectors = document.querySelectorAll('input[type="tel"]');
  if (typeof Inputmask !== 'undefined') {
    var im = new Inputmask('+7 (999) 999-99-99');
    setTimeout(function () {
      if (selectors && selectors.length) {
        selectors.forEach(function (selector) {
          im.mask(selector);
        });
      }
    }, 500);
  }
  document.addEventListener('wpcf7mailsent', function (response) {
    var messages = document.querySelectorAll('.wpcf7-response-output');
    var button = response.target.querySelector('.button');
    button === null || button === void 0 || button.classList.add('button--no-shadow');
    messages.forEach(function (message) {
      message.classList.add('transparent-background', 'transparent-background-hidden');
      setTimeout(function () {
        message.textContent = '';
        message.classList.remove('transparent-background', 'transparent-background-hidden');
        button === null || button === void 0 || button.classList.remove('button--no-shadow');
      }, 3500);
    });
  }, false);
  var forms = document.querySelectorAll('.wpcf7-submit');
  var messages = document.querySelectorAll('.wpcf7-response-output');
  forms.forEach(function (form) {
    form.addEventListener('click', function () {
      messages.forEach(function (message) {
        if (message.textContent === '') {
          message.classList.add('transparent-background');
          setTimeout(function () {
            messages.forEach(function (message) {
              message.textContent = '';
              message.classList.remove('transparent-background');
            });
          }, 4000);
        }
      });
    });
  });
});
document.addEventListener('DOMContentLoaded', function () {
  var modal = document.querySelector('.modal-form');
  if (!modal) return;
  var title = modal.querySelector('.modal-form__title');
  var desc = modal.querySelector('.modal-form__desc');
  if (title) {
    modal.dataset.defaultTitle = title.innerHTML;
  }
  if (desc) {
    modal.dataset.defaultDesc = desc.innerHTML;
  }
});
document.addEventListener('click', function (e) {
  var _btn$dataset$title, _btn$dataset$desc, _btn$dataset$btn;
  var btn = e.target.closest('[data-path="modal-form"], [data-path="doctor-appointment"]');
  if (!btn) return;
  var modal = document.querySelector(".modal-form[data-target=\"".concat(btn.dataset.path, "\"]"));
  if (!modal) return;
  var title = modal.querySelector('.modal-form__title');
  var desc = modal.querySelector('.modal-form__desc');
  var submitBtn = modal.querySelector('.feedback__btn');
  var hasTitle = (_btn$dataset$title = btn.dataset.title) === null || _btn$dataset$title === void 0 ? void 0 : _btn$dataset$title.trim();
  var hasDesc = (_btn$dataset$desc = btn.dataset.desc) === null || _btn$dataset$desc === void 0 ? void 0 : _btn$dataset$desc.trim();
  var hasBtn = (_btn$dataset$btn = btn.dataset.btn) === null || _btn$dataset$btn === void 0 ? void 0 : _btn$dataset$btn.trim();
  if (title) {
    title.innerHTML = hasTitle ? btn.dataset.title : modal.dataset.defaultTitle;
  }
  if (desc) {
    desc.innerHTML = hasDesc ? btn.dataset.desc : modal.dataset.defaultDesc;
  }
  if (submitBtn) {
    submitBtn.textContent = hasBtn ? btn.dataset.btn : 'Отправить';
  }
  var inputTitle = modal.querySelector('input[name="form_title"]');
  if (inputTitle) {
    inputTitle.value = (title === null || title === void 0 ? void 0 : title.textContent.trim()) || '';
  }
});
document.addEventListener('DOMContentLoaded', function () {
  document.cookie = 'cf7_start_time=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/';
  var cf7Forms = document.querySelectorAll('.wpcf7 form');
  if (!cf7Forms.length) {
    return;
  }
  cf7Forms.forEach(function (form) {
    var timeCookieSet = false;
    function setStartTime() {
      if (timeCookieSet) {
        return;
      }
      timeCookieSet = true;
      document.cookie = 'cf7_start_time=' + Math.floor(Date.now() / 1000) + '; path=/';
    }
    form.querySelectorAll('input, textarea, select').forEach(function (field) {
      field.addEventListener('input', setStartTime, {
        once: true
      });
      field.addEventListener('paste', setStartTime, {
        once: true
      });
      field.addEventListener('change', setStartTime, {
        once: true
      });
    });
  });
  var formUid = document.getElementById('form-uid');
  if (formUid) {
    formUid.value = Math.floor(Date.now() / 1000);
  }
});
var customSelects = document.querySelectorAll('[data-custom-select]');
customSelects.forEach(function (select) {
  var trigger = select.querySelector('[data-custom-select-trigger]');
  var value = select.querySelector('[data-custom-select-value]');
  var dropdown = select.querySelector('[data-custom-select-dropdown]');
  var input = select.querySelector('[data-custom-select-input]');
  var options = select.querySelectorAll('.custom-select__option');
  trigger.addEventListener('click', function () {
    var isOpen = select.classList.toggle('is-open');
    trigger.setAttribute('aria-expanded', String(isOpen));
  });
  options.forEach(function (option) {
    option.addEventListener('click', function () {
      value.textContent = option.textContent.trim();
      input.value = option.dataset.value;
      options.forEach(function (item) {
        item.classList.toggle('is-selected', item === option);
      });
      select.classList.remove('is-open');
      trigger.setAttribute('aria-expanded', 'false');
    });
  });
});
var appointmentLinks = document.querySelectorAll('[data-appointment-link]');
var appointment = document.querySelector('#appointment');
var pageTitle = document.querySelector('h1');
if (pageTitle) {
  document.querySelectorAll('[name="consult-page-title"]').forEach(function (input) {
    input.value = pageTitle.textContent.trim();
  });
}
if (!appointment) {
  appointmentLinks.forEach(function (link) {
    link.setAttribute('href', '#');
    link.setAttribute('data-path', 'appointment');
    link.addEventListener('click', function (event) {
      event.preventDefault();
    });
  });
}
"use strict";

document.addEventListener('DOMContentLoaded', function () {
  var mapElement = document.getElementById('map');
  var mapContainer = document.querySelector('.map');
  if (!mapElement || !mapContainer) return;
  ymaps.ready(function () {
    var myMap = new ymaps.Map('map', {
      center: [55.678913, 37.546616],
      zoom: 16.2,
      controls: []
    });
    var myPlacemark = new ymaps.Placemark([55.678913, 37.546616], {}, {
      iconLayout: 'default#image',
      iconImageHref: '/wp-content/themes/moscowdentalclinic_theme/assets/img/security-pin.svg',
      iconImageSize: [50, 50],
      iconImageOffset: [-24, -50]
    });
    myMap.geoObjects.add(myPlacemark);
  });
  mapElement.style.pointerEvents = 'none';
  var styleElement = document.createElement('style');
  styleElement.innerHTML = "\n    [class*=\"ground-pane\"] {\n      filter: grayscale(.6) sepia(.1) saturate(.7) brightness(1.05);\n    }\n  ";
  document.head.appendChild(styleElement);
  var mapTitle = document.createElement('div');
  mapTitle.className = 'map__title';
  mapTitle.textContent = 'Для активации карты нажмите на нее';
  mapContainer.appendChild(mapTitle);
  var activated = false;
  var activateMap = function activateMap() {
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
    mapTitle.style.top = "".concat(event.clientY - this.getBoundingClientRect().top + 20, "px");
    mapTitle.style.left = "".concat(event.clientX - this.getBoundingClientRect().left + 20, "px");
  };
  mapContainer.onmouseleave = function () {
    if (activated) return;
    mapTitle.style.display = 'none';
  };
});
"use strict";

var header = document.querySelector('[data-header]');
var staticHeader = document.body.hasAttribute('data-header-static');
if (header) {
  var headerTop = header.querySelector('.header__top');
  var headerBottom = header.querySelector('[data-header-bottom]');
  var burger = header.querySelector('[data-header-burger]');
  var services = header.querySelector('[data-services]');
  var submenuToggle = services === null || services === void 0 ? void 0 : services.querySelector('[data-submenu-toggle]');
  var mega = header.querySelector('[data-mega]');
  var megaContainer = header.querySelector('[data-mega-container]');
  var megaGrid = header.querySelector('.header__grid');
  var mobile = window.matchMedia('(max-width: 1160px)');
  var hero = document.querySelector('.hero');
  var fixedOffset = 300;
  var closeTimer;
  var megaScrollLocked = false;
  var setHeaderSizes = function setHeaderSizes() {
    var topHeight = (headerTop === null || headerTop === void 0 ? void 0 : headerTop.offsetHeight) || 0;
    var bottomHeight = (headerBottom === null || headerBottom === void 0 ? void 0 : headerBottom.offsetHeight) || 0;
    document.documentElement.style.setProperty('--header-bottom-height', "".concat(bottomHeight, "px"));
    if (!header.classList.contains('fixed') && !(headerBottom !== null && headerBottom !== void 0 && headerBottom.classList.contains('fixed'))) {
      document.documentElement.style.setProperty('--header-height', "".concat(topHeight + bottomHeight, "px"));
    }
  };
  var lockMegaMenuScroll = function lockMegaMenuScroll() {
    if (megaScrollLocked) {
      return;
    }
    var scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.style.setProperty('--scrollbar-width', "".concat(scrollbarWidth, "px"));
    megaScrollLocked = true;
    document.documentElement.classList.add('mega-menu-lock');
  };
  var unlockMegaMenuScroll = function unlockMegaMenuScroll() {
    if (!megaScrollLocked) {
      return;
    }
    megaScrollLocked = false;
    document.documentElement.classList.remove('mega-menu-lock');
    document.documentElement.style.removeProperty('--scrollbar-width');
  };
  var openServices = function openServices() {
    clearTimeout(closeTimer);
    services === null || services === void 0 || services.setAttribute('data-open', '');
    submenuToggle === null || submenuToggle === void 0 || submenuToggle.setAttribute('aria-expanded', 'true');
    if (!mobile.matches) {
      lockMegaMenuScroll();
    }
  };
  var closeServices = function closeServices() {
    var delay = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 250;
    clearTimeout(closeTimer);
    closeTimer = setTimeout(function () {
      services === null || services === void 0 || services.removeAttribute('data-open');
      submenuToggle === null || submenuToggle === void 0 || submenuToggle.setAttribute('aria-expanded', 'false');
      unlockMegaMenuScroll();
    }, delay);
  };
  var closeMobileMenu = function closeMobileMenu() {
    header.removeAttribute('data-open');
    burger === null || burger === void 0 || burger.setAttribute('aria-expanded', 'false');
    document.body.removeAttribute('data-menu-lock');
    services === null || services === void 0 || services.removeAttribute('data-open');
    submenuToggle === null || submenuToggle === void 0 || submenuToggle.setAttribute('aria-expanded', 'false');
  };
  var handleHeaderScroll = function handleHeaderScroll() {
    if (staticHeader) {
      header.classList.remove('fixed');
      headerBottom === null || headerBottom === void 0 || headerBottom.classList.remove('fixed');
      return;
    }
    var fixedOffset = hero ? hero.offsetHeight - ((headerBottom === null || headerBottom === void 0 ? void 0 : headerBottom.offsetHeight) || 0) : 300;
    var isFixed = window.scrollY > fixedOffset;
    if (mobile.matches) {
      headerBottom === null || headerBottom === void 0 || headerBottom.classList.remove('fixed');
      header.classList.toggle('fixed', isFixed);
      return;
    }
    header.classList.remove('fixed');
    headerBottom === null || headerBottom === void 0 || headerBottom.classList.toggle('fixed', isFixed);
  };
  services === null || services === void 0 || services.addEventListener('mouseenter', function () {
    if (mobile.matches) {
      return;
    }
    openServices();
  });
  services === null || services === void 0 || services.addEventListener('mouseleave', function () {
    if (mobile.matches) {
      return;
    }
    closeServices();
  });
  services === null || services === void 0 || services.addEventListener('focusin', function () {
    if (mobile.matches) {
      return;
    }
    openServices();
  });
  services === null || services === void 0 || services.addEventListener('focusout', function (event) {
    if (mobile.matches || services.contains(event.relatedTarget)) {
      return;
    }
    closeServices();
  });
  megaGrid === null || megaGrid === void 0 || megaGrid.addEventListener('mouseenter', function () {
    if (mobile.matches) {
      return;
    }
    clearTimeout(closeTimer);
  });
  megaGrid === null || megaGrid === void 0 || megaGrid.addEventListener('mouseleave', function () {
    if (mobile.matches) {
      return;
    }
    closeServices();
  });
  mega === null || mega === void 0 || mega.addEventListener('click', function (event) {
    if (mobile.matches || megaContainer !== null && megaContainer !== void 0 && megaContainer.contains(event.target)) {
      return;
    }
    closeServices(0);
  });
  submenuToggle === null || submenuToggle === void 0 || submenuToggle.addEventListener('click', function () {
    if (!mobile.matches) {
      return;
    }
    var isOpen = !services.hasAttribute('data-open');
    services.toggleAttribute('data-open', isOpen);
    submenuToggle.setAttribute('aria-expanded', isOpen);
  });
  burger === null || burger === void 0 || burger.addEventListener('click', function () {
    var isOpen = !header.hasAttribute('data-open');
    header.toggleAttribute('data-open', isOpen);
    burger === null || burger === void 0 || burger.setAttribute('aria-expanded', isOpen);
    document.body.toggleAttribute('data-menu-lock', isOpen);
    if (!isOpen) {
      services === null || services === void 0 || services.removeAttribute('data-open');
      submenuToggle === null || submenuToggle === void 0 || submenuToggle.setAttribute('aria-expanded', 'false');
    }
  });
  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') {
      return;
    }
    closeServices(0);
    closeMobileMenu();
  });
  mobile.addEventListener('change', function () {
    clearTimeout(closeTimer);
    closeMobileMenu();
    unlockMegaMenuScroll();
    header.classList.remove('fixed');
    headerBottom === null || headerBottom === void 0 || headerBottom.classList.remove('fixed');
    setHeaderSizes();
    handleHeaderScroll();
  });
  window.addEventListener('scroll', handleHeaderScroll, {
    passive: true
  });
  window.addEventListener('resize', function () {
    setHeaderSizes();
    handleHeaderScroll();
  });
  var headerResizeObserver = new ResizeObserver(function () {
    setHeaderSizes();
  });
  if (headerTop) {
    headerResizeObserver.observe(headerTop);
  }
  if (headerBottom) {
    headerResizeObserver.observe(headerBottom);
  }
  setHeaderSizes();
  handleHeaderScroll();
}
"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
var Modal = /*#__PURE__*/function () {
  function Modal(options) {
    var _this = this;
    _classCallCheck(this, Modal);
    var defaultOptions = {
      isOpen: function isOpen() {},
      isClose: function isClose() {},
      openAnimation: 'slideInRight',
      closeAnimation: 'slideOutRight'
    };
    this.options = Object.assign(defaultOptions, options);
    this.fixBlocks = document.querySelectorAll('.fix-block');
    this.modal = this.fixBlocks.length ? this.fixBlocks[0] : null; // Первый или null

    this.speed = false;
    this.animation = false;
    this.isOpen = false;
    this.modalContainer = false;
    this.previousActiveElement = false;
    this.disableScroll = function () {
      if (!_this.fixBlocks || !_this.fixBlocks.length) return;
      var paddingOffset = window.innerWidth - document.body.offsetWidth + 'px';
      _this.fixBlocks.forEach(function (el) {
        if (el) el.style.paddingRight = paddingOffset;
      });
      document.body.style.paddingRight = paddingOffset;
      document.body.classList.add('disable-scroll');
      var header = document.querySelector('.header');
      if (header) {
        header.style.paddingRight = paddingOffset;
      }
    };
    this.enableScroll = function () {
      document.body.classList.remove('disable-scroll');
      if (_this.fixBlocks && _this.fixBlocks.length) {
        _this.fixBlocks.forEach(function (el) {
          if (el) el.style.paddingRight = '0px';
        });
      }
      document.body.style.paddingRight = '0px';
      var header = document.querySelector('.header');
      if (header) {
        header.style.paddingRight = '0px';
      }
    };
    this.events();
  }
  return _createClass(Modal, [{
    key: "events",
    value: function events() {
      var _this2 = this;
      document.querySelectorAll('[data-path]').forEach(function (btn) {
        var anim = btn.getAttribute('data-animation');
        if (anim === null || anim.trim() === '') {
          btn.setAttribute('data-animation', 'fadeIn');
        }
      });
      if (this.modal) {
        document.addEventListener('click', function (e) {
          var clickedElement = e.target.closest('[data-path]');
          if (clickedElement) {
            var target = clickedElement.dataset.path;
            var animation = clickedElement.dataset.animation;
            var speed = clickedElement.dataset.speed;
            _this2.animation = animation ? animation : _this2.options.openAnimation;
            _this2.closeAnimation = _this2.animation.replace('In', 'Out');
            _this2.speed = speed ? parseInt(speed) : 400;
            _this2.modalContainer = document.querySelector("[data-target=\"".concat(target, "\"]"));
            _this2.open();
            return;
          }
          if (e.target.closest('.popup-close')) {
            _this2.close();
            return;
          }
        });
        this.modal.addEventListener('click', function (e) {
          if (!e.target.classList.contains('popup-card') && !e.target.closest('.popup-card') && _this2.isOpen) {
            _this2.close();
          }
        });
      }
    }
  }, {
    key: "open",
    value: function open() {
      if (!this.modal) return;
      this.previousActiveElement = document.activeElement;
      this.modal.style.setProperty('--transition-time', "".concat(this.speed / 1000, "s"));
      this.modal.classList.add('is-open');
      this.disableScroll();
      if (this.modalContainer) {
        this.modalContainer.classList.remove(this.options.closeAnimation);
        this.modalContainer.classList.add('modal-open', this.animation);
      }
      this.options.isOpen(this);
      this.isOpen = true;
    }
  }, {
    key: "close",
    value: function close() {
      var _this3 = this;
      if (this.modalContainer) {
        this.modalContainer.classList.remove(this.animation);
        this.modalContainer.classList.add(this.closeAnimation);
      }
      if (this.modal) this.modal.classList.remove('is-open');

      // Сброс формы
      if (this.modalContainer) {
        this.modalContainer.querySelectorAll('form').forEach(function (form) {
          form.reset();
          form.classList.remove('invalid', 'sent', 'failed', 'aborted', 'spam', 'unaccepted', 'submitting');
          form.querySelectorAll('.wpcf7-not-valid').forEach(function (field) {
            field.classList.remove('wpcf7-not-valid');
            field.removeAttribute('aria-invalid');
            field.removeAttribute('aria-describedby');
          });
          form.querySelectorAll('.wpcf7-not-valid-tip').forEach(function (error) {
            return error.remove();
          });
          var response = form.querySelector('.wpcf7-response-output');
          if (response) response.textContent = '';
        });
      }
      setTimeout(function () {
        if (_this3.modalContainer) {
          _this3.modalContainer.classList.remove('modal-open', _this3.closeAnimation);
        }
        _this3.enableScroll();
        _this3.options.isClose(_this3);
        _this3.isOpen = false;
      }, this.speed);
    }
  }]);
}();
var modal = new Modal();
"use strict";

function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
document.addEventListener('DOMContentLoaded', function () {
  var prices = document.querySelector('.prices');
  if (!prices) return;
  var links = _toConsumableArray(prices.querySelectorAll('.prices__nav-link'));
  var sections = _toConsumableArray(prices.querySelectorAll('[data-prices-section]'));
  if (!links.length || !sections.length) return;
  var setActive = function setActive(id) {
    links.forEach(function (link) {
      var active = link.getAttribute('href') === "#".concat(id);
      link.classList.toggle('is-active', active);
      if (active) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };
  var updateActive = function updateActive() {
    var headerHeight = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 0;
    var offset = headerHeight + 60;
    var current = sections[0];
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= offset) {
        current = section;
      }
    });
    setActive(current.id);
  };
  links.forEach(function (link) {
    link.addEventListener('click', function (event) {
      var target = document.getElementById(link.hash.slice(1));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      setActive(target.id);
    });
  });
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      updateActive();
      ticking = false;
    });
  }, {
    passive: true
  });
  window.addEventListener('resize', updateActive);
  updateActive();
});
"use strict";

var compares = document.querySelectorAll('.before-after__compare');
compares.forEach(function (compare) {
  var before = compare.querySelector('.before-after__before');
  var drag = compare.querySelector('.before-after__drag');
  if (!before || !drag) return;
  var active = false;
  var startPosition = 10;
  before.style.clipPath = "inset(0 ".concat(100 - startPosition, "% 0 0)");
  drag.style.left = "".concat(startPosition, "%");
  var move = function move(x) {
    var rect = compare.getBoundingClientRect();
    var position = (x - rect.left) / rect.width * 100;
    position = Math.max(0, Math.min(100, position));
    before.style.clipPath = "inset(0 ".concat(100 - position, "% 0 0)");
    drag.style.left = "".concat(position, "%");
  };
  drag.addEventListener('pointerdown', function (e) {
    active = true;
    drag.setPointerCapture(e.pointerId);
  });
  drag.addEventListener('pointermove', function (e) {
    if (!active) return;
    move(e.clientX);
  });
  drag.addEventListener('pointerup', function () {
    active = false;
  });
  drag.addEventListener('pointercancel', function () {
    active = false;
  });
});
var resultsSlider = document.querySelector('.results__slider');
if (resultsSlider) {
  new Swiper(resultsSlider, {
    slidesPerView: 'auto',
    spaceBetween: 20,
    noSwiping: true,
    noSwipingClass: 'before-after__compare',
    navigation: {
      nextEl: '.results__next',
      prevEl: '.results__prev'
    },
    pagination: {
      el: '.results__pagination',
      clickable: true
    },
    breakpoints: {
      768: {
        spaceBetween: 30
      }
    }
  });
}
var pageServicesSlider = document.querySelector('[data-services-slider]');
if (pageServicesSlider) {
  new Swiper(pageServicesSlider, {
    effect: 'creative',
    speed: 1300,
    grabCursor: true,
    loop: true,
    creativeEffect: {
      prev: {
        translate: ['-35%', '25%', 0],
        opacity: 0
      },
      next: {
        translate: ['35%', '-25%', 0],
        opacity: 0
      }
    },
    autoplay: {
      delay: 3000,
      disableOnInteraction: false
    },
    pagination: {
      el: '.services-hero__pagination',
      clickable: true
    }
  });
}
var reviewsSlider = document.querySelector('.reviews__slider');
if (reviewsSlider) {
  var mobile = window.matchMedia('(max-width: 768px)');
  var reviewsSwiper = null;
  var initReviewsSlider = function initReviewsSlider() {
    if (mobile.matches && !reviewsSwiper) {
      reviewsSwiper = new Swiper(reviewsSlider, {
        slidesPerView: 1.1,
        spaceBetween: 16,
        speed: 700,
        pagination: {
          el: '.reviews__pagination',
          clickable: true
        },
        navigation: {
          prevEl: '.reviews__prev',
          nextEl: '.reviews__next'
        }
      });
    }
    if (!mobile.matches && reviewsSwiper) {
      reviewsSwiper.destroy(true, true);
      reviewsSwiper = null;
    }
  };
  initReviewsSlider();
  mobile.addEventListener('change', initReviewsSlider);
}
"use strict";

var videoBlock = document.querySelector('[data-video-block]');
if (videoBlock) {
  var video = videoBlock.querySelector('[data-video]');
  var preview = videoBlock.querySelector('[data-video-preview]');
  var playButton = videoBlock.querySelector('[data-video-play]');
  videoBlock.addEventListener('click', function () {
    video.src = video.dataset.src;
    preview.style.display = 'none';
    playButton.style.display = 'none';
    video.style.display = 'block';
    video.play();
  }, {
    once: true
  });
}
"use strict";

function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
document.addEventListener('DOMContentLoaded', function () {
  var work = document.querySelector('.work');
  if (!work) return;
  var filters = _toConsumableArray(work.querySelectorAll('[data-work-filter]'));
  var cards = _toConsumableArray(work.querySelectorAll('[data-work-category]'));
  var categoryLinks = work.querySelectorAll('[data-work-category-link]');
  var moreButton = work.querySelector('[data-work-more]');
  var filtersContainer = work.querySelector('.work__filters');
  var perPage = 6;
  var activeFilter = 'all';
  var visibleCount = perPage;
  var updateCards = function updateCards() {
    var filtered = cards.filter(function (card) {
      return activeFilter === 'all' || card.dataset.workCategory === activeFilter;
    });
    cards.forEach(function (card) {
      var index = filtered.indexOf(card);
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
        var active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      updateCards();
    });
  });
  categoryLinks.forEach(function (button) {
    button.addEventListener('click', function () {
      var filter = filters.find(function (item) {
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
//# sourceMappingURL=index.js.map
