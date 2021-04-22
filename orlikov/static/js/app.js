"use strict";

function _extends() { _extends = Object.assign || function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

/* ^^^
 * Глобальные-вспомогательные функции
 * ========================================================================== */

/**
  * Возвращает HTML-код иконки из SVG-спрайта
  *
  * @param {String} name Название иконки из спрайта
  * @param {Object} opts Объект настроек для SVG-иконки
  *
  * @example SVG-иконка
  * getSVGSpriteIcon('some-icon', {
  *   tag: 'div',
  *   type: 'icons', // colored для подключения иконки из цветного спрайта
  *   class: '', // дополнительные классы для иконки
  *   mode: 'inline', // external для подключаемых спрайтов
  *   url: '', // путь до файла спрайта, необходим только для подключаемых спрайтов
  * });
  */
function getSVGSpriteIcon(name, opts) {
  opts = _extends({
    tag: 'div',
    type: 'icons',
    "class": '',
    mode: 'inline',
    url: ''
  }, opts);
  var external = '';
  var typeClass = '';

  if (opts.mode === 'external') {
    external = "".concat(opts.url, "/sprite.").concat(opts.type, ".svg");
  }

  if (opts.type !== 'icons') {
    typeClass = " svg-icon--".concat(opts.type);
  }

  opts["class"] = opts["class"] ? " ".concat(opts["class"]) : '';
  return "\n    <".concat(opts.tag, " class=\"svg-icon svg-icon--").concat(name).concat(typeClass).concat(opts["class"], "\" aria-hidden=\"true\" focusable=\"false\">\n      <svg class=\"svg-icon__link\">\n        <use xlink:href=\"").concat(external, "#").concat(name, "\"></use>\n      </svg>\n    </").concat(opts.tag, ">\n  ");
}
/* ^^^
 * JQUERY Actions
 * ========================================================================== */


$(function () {
  'use strict';
  /**
   * определение существования элемента на странице
   */

  $.exists = function (selector) {
    return $(selector).length > 0;
  };
  /**
     * Simple menu
     * @version 1.0.0-beta.1
     */


  ;

  (function ($) {
    $.fn.simpleMenu = function (options) {
      var settings = $.extend(true, {
        timing: 300,
        topMargin: 0,
        menu: {
          list: 'ul',
          item: 'li',
          trigger: 'a'
        },
        classes: {
          opened: 'opened',
          active: 'active',
          used: 'used'
        },
        attrs: {
          opened: {
            key: 'opened',
            "true": 'true',
            "false": 'false'
          }
        }
      }, options);
      var $this = this;
      var $trigers = $this.find(settings.menu.list).parent(settings.menu.item).find('> ' + settings.menu.trigger);
      $trigers.on('click', function (event) {
        event.preventDefault();
        var $list = $(this).parent(settings.menu.item).find('> ' + settings.menu.list);
        $list.css({
          display: 'block'
        });

        if ($list.parent(settings.menu.item).hasClass(settings.classes.opened)) {
          $list.stop().animate({
            marginTop: -($list.outerHeight(true) - settings.topMargin)
          }, settings.timing, function () {
            $list.attr(settings.attrs.opened.key, settings.attrs.opened["false"]).addClass(settings.classes.used).parent(settings.menu.item).removeClass(settings.classes.opened);
          });
        } else {
          if (!$list.hasClass(settings.classes.used)) {
            $list.css({
              marginTop: -($list.outerHeight(true) - settings.topMargin)
            }).addClass(settings.classes.used);
          }

          $list.parent(settings.menu.item).addClass('opening').end().stop().animate({
            marginTop: 0 + settings.topMargin
          }, settings.timing, function () {
            $list.attr(settings.attrs.opened.key, settings.attrs.opened["true"]).parent(settings.menu.item).removeClass('opening').end().addClass(settings.classes.used).parent(settings.menu.item).addClass(settings.classes.opened);
          });
        }
      });
    };
  })(jQuery);
  /**
     * Мобильное меню сайта
     */


  var asideMenuBtn = $('.app-header__menu');
  var asideMenu = $('.b-aside-menu');
  var asideHead = $('.b-aside-menu__header');
  var asideFoot = $('.b-aside-menu__footer');
  var asideMenuContent = $('.b-aside-menu__content');
  var asideMenuScroller = $('.b-aside-menu__scroller-content');

  function openAsideMenu() {
    asideMenu.addClass('js-animate js-opening');
  }

  function closeAsideMenu() {
    asideMenu.removeClass('js-animate');
    setTimeout(function () {
      asideMenu.removeClass('js-opening');
    }, 150);
  }

  var pxScroller = document.querySelector('.b-aside-menu__scroller');

  function pxAsideHead(event) {
    asideHead.css({
      transform: 'translateY(' + event.target.scrollTop / 1.8 + 'px)'
    });
  }

  asideMenuBtn.on('pointerup', function (event) {
    event.preventDefault();
    openAsideMenu();
  });
  $('.b-aside-menu__close').on('pointerup', function (event) {
    event.preventDefault();
    closeAsideMenu();
  });
  $('.b-aside-menu__overlay').on('pointerup', function (event) {
    event.preventDefault();
    closeAsideMenu();
  });
  /**
     * Клонирование меню в мобильное
     */

  if ($.exists('.app-header__list-menu')) {
    var newAsideNav = $('.app-header__list-menu').clone(true);
    newAsideNav.removeAttr('class').addClass('aside-nav-list').prependTo(asideMenuScroller);
  }

  if ($.exists('.app-header__bottom-menu > ul')) {
    var newAsideNav2 = $('.app-header__bottom-menu > ul').clone(true);
    newAsideNav2.removeAttr('class').addClass('aside-nav-list').prependTo(asideMenuScroller);
  }

  if ($.exists('.app-header__button')) {
    var newAsideNav = $('.app-header__button').clone(true);
    newAsideNav.removeAttr('class').addClass('b-aside__link').prependTo(asideFoot);
  }

  if ($.exists('.app-header__bottom-button')) {
    var newAsideNav = $('.app-header__bottom-button').clone(true);
    newAsideNav.removeAttr('class').addClass('b-aside__button').prependTo(asideFoot);
  }

  if ($.exists('.app-header__logo')) {
    var newAsideNav = $('.app-header__logo').clone(true);
    newAsideNav.removeAttr('class').addClass('b-aside__logo').prependTo(asideHead);
  }

  $.each(asideMenuScroller.find('li'), function (index, element) {
    if ($(element).find('ul').length) {
      var triggerIcon = ['<div class="svg-icon svg-icon--angle-down">', '<svg class="svg-icon__link" fill="#000000" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">', '<path d="M7 10l5 5 5-5z"/> <path d="M0 0h24v24H0z" fill="none"/>', '</svg>', '</div>'].join('');
      var subMenuTrigger = $('<div class="sub-menu-trigger">' + triggerIcon + '</div>');
      $(element).addClass('is-has-child').append(subMenuTrigger);
    }
  });

  if ($.exists('.aside-nav-list')) {
    $('.aside-nav-list').simpleMenu({
      timing: 500,
      menu: {
        trigger: '.sub-menu-trigger'
      }
    });
  }

  if ($('.b-awards__items').length) {
    $('.b-awards__items').owlCarousel({
      items: 1,
      loop: 1,
      nav: 1,
      margin: 10,
      dots: 1,
      smartSpeed: 2000,
      autoplay: 1,
      autoplayTimeout: 7000,
      navText: ['<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"/></svg>', '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"/></svg>'],
      responsive: {
        481: {
          margin: 20,
          items: 2
        },
        769: {
          items: 3,
          margin: 30
        },
        1025: {
          items: 4,
          margin: 35
        }
      }
    });
  } // Группы объектов


  var groups = [{
    name: "<span>Ателье Орликов</span>",
    style: "islands#blueStretchyIcon",
    items: [{
      center: [55.771058, 37.648667],
      name: "<span>Орликов переулок, д.6</span>",
      address: "Орликов переулок, д.6",
      time: "с 9-00 до 23-00",
      phone: "+7 (495) 021-11-12",
      phonen: "+74950211112",
      detail: "/contacts/orlikov/"
    }, {
      center: [55.801821, 37.524255],
      name: "<span>Ленинградский проспект, д.59</span>",
      address: "Ленинградский проспект, д.59",
      time: "с 10-00 до 22-00",
      phone: "+7 (495) 648-4545",
      phonen: "+74956484545",
      detail: "/contacts/leningradsky/"
    }, {
      center: [55.773167, 37.590139],
      name: "<span>ул. 1-ая Тверская-Ямская, д. 13</span>",
      address: "1-ая Тверская-Ямская, д. 13",
      time: "с 10-00 до 22-00",
      phone: "+7 (495) 021-11-12",
      phonen: "+74950211112",
      detail: "/contacts/tverskaya/"
    }, {
      center: [55.728879, 37.623929],
      name: "<span>ул. Большая Серпуховская, д. 6/5</span>",
      address: "ул. Большая Серпуховская, д. 6/5",
      time: "с 10-00 до 22-00",
      phone: "+7 (495) 021-11-12",
      phonen: "+74950211112",
      detail: "/contacts/serpukhovka/"
    }, {
      center: [55.724777, 37.605996],
      name: "<span>Ленинский проспект, д.7</span>",
      address: "Ленинский проспект, д.7",
      time: "с 10-00 до 22-00",
      phone: "+7 (495) 021-11-12",
      phonen: "+74950211112",
      detail: "/contacts/leninsky7/"
    }, {
      center: [55.788667, 37.679278],
      name: "<span>Русаковская ул., д.31</span>",
      address: "Русаковская ул. д.31",
      time: "с 10-00 до 22-00",
      phone: "+7 (495) 021-11-12",
      phonen: "+74950211112",
      detail: "/contacts/sokolniki/"
    }, {
      center: [55.740972, 37.538889],
      name: "<span>Кутузовский пр-т, д.35</span>",
      address: "Кутузовский пр-т, д.35",
      time: "с 10-00 до 22-00",
      phone: "+7 (495) 021-11-12",
      phonen: "+74950211112",
      detail: "/contacts/kutuzovsky/"
    }]
  }];
  ymaps.ready(init);

  function init() {
    // Создание экземпляра карты.
    var myMap = new ymaps.Map('map', {
      center: [55.770704, 37.648421],
      zoom: 11
    }, {
      searchControlProvider: 'yandex#search'
    }),
        HintLayout = ymaps.templateLayoutFactory.createClass('<div class="contacts__marker"><div class="contacts__marker_item"><div class="contacts__marker_icon"></div><p class="contacts__marker_text">{{ properties.address }}</p></div><div class="contacts__marker_item"><div class="contacts__marker_icon"></div><p class="contacts__marker_text">{{ properties.time }}</p></div><a href="tel:{{ properties.phonen }}" class="contacts__marker_item"> <div class="contacts__marker_icon"></div><p class="contacts__marker_text">{{ properties.phone }}</p></a></div>', {
      // Определяем метод getShape, который
      // будет возвращать размеры макета хинта.
      // Это необходимо для того, чтобы хинт автоматически
      // сдвигал позицию при выходе за пределы карты.
      getShape: function getShape() {
        var el = this.getElement(),
            result = null;

        if (el) {
          var firstChild = el.firstChild;
          result = new ymaps.shape.Rectangle(new ymaps.geometry.pixel.Rectangle([[0, 0], [firstChild.offsetWidth, firstChild.offsetHeight]]));
        }

        return result;
      }
    });
    var balloonLayout = ymaps.templateLayoutFactory.createClass('<div class="b-marker">' + '<div class="b-marker__item">' + '<div class="svg-icon svg-icon--location" aria-hidden="true"><svg class="svg-icon__link"><use xlink:href="#location"></use></svg></div>' + '{{ properties.address }}' + '</div>' + '<div class="b-marker__item">' + '<div class="svg-icon svg-icon--clock" aria-hidden="true"><svg class="svg-icon__link"><use xlink:href="#clock"></use></svg></div>' + '{{ properties.time }}' + '</div>' + '<div class="b-marker__item">' + '<div class="svg-icon svg-icon--phone" aria-hidden="true"><svg class="svg-icon__link"><use xlink:href="#phone"></use></svg></div>' + '<a href="tel:{{ properties.phonen }}">{{ properties.phone }}</a>' + '</div>' + '<a href="{{ properties.detail }}" class="btn">' + 'Как добраться' + '</a>' + '</div>', {
      build: function build() {
        this.constructor.superclass.build.call(this);
        this._$element = $('.contacts__marker', this.getParentElement());

        this._$element.find('.close').on('click', $.proxy(this.onCloseClick, this));
      },
      onCloseClick: function onCloseClick(e) {
        e.preventDefault();
        this.events.fire('userclose');
      },
      getShape: function getShape() {
        var el = this.getElement(),
            result = null;

        if (el) {
          var firstChild = el.firstChild;
          result = new ymaps.shape.Rectangle(new ymaps.geometry.pixel.Rectangle([[0, 0], [firstChild.offsetWidth, firstChild.offsetHeight]]));
        }

        return result;
      }
    }),
        // Контейнер для меню.
    menu = $('<ul/>');
    groups[0].items[5].name = groups[0].items[5].name + '(с 10:00 до 22:00)';
    groups[0].items[3].name = groups[0].items[3].name + '(с 10:00 до 22:00)';
    groups[0].items[2].name = groups[0].items[2].name + '(с 10:00 до 22:00)';
    groups[0].items[4].name = groups[0].items[4].name + '(с 10:00 до 22:00)';
    groups[0].items[6].name = groups[0].items[6].name + '(с 10:00 до 22:00)';
    groups[0].items[1].name = groups[0].items[1].name + '(с 10:00 до 22:00)';
    groups[0].items[0].name = groups[0].items[0].name + '(с 9:00 до 23:00)'; //groups[0].items[7].name = groups[0].items[7].name + ' (с 10:00 до 22:00)';

    for (var i = 0, l = groups.length; i < l; i++) {
      createMenuGroup(groups[i]);
    }

    function createMenuGroup(group) {
      // Пункт меню.
      var menuItem = $('<li></li>'),
          // Коллекция для геообъектов группы.
      collection = new ymaps.GeoObjectCollection(null, {
        preset: group.style
      }),
          // Контейнер для подменю.
      submenu = $('<ul/>'); // Добавляем коллекцию на карту.

      myMap.geoObjects.add(collection); // Добавляем подменю.

      menuItem.append(submenu) // Добавляем пункт в меню.
      .appendTo(menu);

      for (var j = 0, m = group.items.length; j < m; j++) {
        createSubMenu(group.items[j], collection, submenu);
      }
    }

    if (window.matchMedia("(max-width: 992px)").matches) {
      myMap.setCenter([55.770704, 37.648421]);
    }

    ;

    if (window.matchMedia("(max-width: 768px)").matches) {
      myMap.setCenter([55.770704, 37.648421]);
    }

    ;

    if (window.matchMedia("(max-width: 620px)").matches) {
      myMap.setCenter([55.76, 37.62]);
    }

    ;

    function createSubMenu(item, collection, submenu) {
      // Пункт подменю.
      var submenuItem = $('<li><a href="#"><div class="svg-icon svg-icon--location" aria-hidden="true"><svg class="svg-icon__link"><use xlink:href="#location"></use></svg></div>' + item.name + '</a></li>'),
          // Создаем метку.
      placemark = new ymaps.Placemark(item.center, {
        balloonContent: item.name,
        address: item.address,
        time: item.time,
        phone: item.phone,
        phonen: item.phonen,
        detail: item.detail
      }, {
        balloonLayout: balloonLayout,
        balloonPanelMaxMapArea: 0,
        // hintLayout: HintLayout,
        hideIconOnBalloonOpen: false,
        iconLayout: 'default#imageWithContent',
        iconImageHref: 'img/marker.png',
        iconImageSize: [60, 60],
        iconImageOffset: [-30, -30]
      }); // Добавляем метку в коллекцию.

      collection.add(placemark); // Добавляем пункт в подменю.

      submenuItem.appendTo(submenu) // При клике по пункту подменю открываем/закрываем баллун у метки.
      .find('a').bind('click', function () {
        if (!placemark.hint.isOpen()) {
          placemark.balloon.open();
        } else {
          placemark.balloon.close();
        }

        return false;
      });
    }

    if ($('.b-map__location').length) {
      // Добавляем меню в тэг BODY.
      menu.appendTo($('.b-map__location')); // Выставляем масштаб карты чтобы были видны все группы.

      myMap.setBounds(myMap.geoObjects.getBounds());

      if (window.matchMedia("(max-width: 992px)").matches) {
        myMap.behaviors.disable(['drag']);
      }

      ;
    }
  }

  $('.b-tabs__content ').responsiveTabs({
    startCollapsed: 'accordion',
    animation: 'slide'
  });
  $('.b-tabs__content ').each(function (index, el) {
    if ($(this).find('.b-tabs__list').length == 1) {
      $(this).responsiveTabs({
        startCollapsed: 'accordion',
        animation: 'slide'
      });
    }
  });
  $('.b-workExamples__slider').owlCarousel({
    items: 1,
    loop: true,
    dots: false,
    margin: 0,
    nav: true,
    autoplay: true
  });
  $('.i-slider__items').owlCarousel({
    items: 1,
    loop: true,
    margin: 0,
    autoplay: 1,
    smartSpeed: 2000,
    autoplayTimeout: 7000,
    nav: true,
    navText: ['<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"/></svg>', '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"/></svg>'],
    responsive: {
      481: {
        autoplay: false
      }
    }
  });
  $('.m-slider__slider').owlCarousel({
    items: 1,
    loop: true,
    margin: 0,
    nav: true,
    autoplay: true
  });
  var PAGE = $('html, body');
  var pageScroller = $('.page-scroller');
  var inMemoryClass = 'page-scroller--memorized';
  var isVisibleClass = 'page-scroller--visible';
  var enabledOffset = 60;
  var pageYOffset = 0;
  var inMemory = false;

  function resetPageScroller() {
    setTimeout(function () {
      if (window.pageYOffset > enabledOffset) {
        pageScroller.addClass(isVisibleClass);
      } else if (!pageScroller.hasClass(inMemoryClass)) {
        pageScroller.removeClass(isVisibleClass);
      }
    }, 150);

    if (!inMemory) {
      pageYOffset = 0;
      pageScroller.removeClass(inMemoryClass);
    }

    inMemory = false;
  }

  if (pageScroller.length > 0) {
    window.addEventListener('scroll', resetPageScroller, window.supportsPassive ? {
      passive: true
    } : false);
    pageScroller.on('click', function (event) {
      event.preventDefault();
      window.removeEventListener('scroll', resetPageScroller);

      if (window.pageYOffset > 0 && pageYOffset === 0) {
        inMemory = true;
        pageYOffset = window.pageYOffset;
        pageScroller.addClass(inMemoryClass);
        PAGE.stop().animate({
          scrollTop: 0
        }, 500, 'swing', function () {
          window.addEventListener('scroll', resetPageScroller, window.supportsPassive ? {
            passive: true
          } : false);
        });
      } else {
        pageScroller.removeClass(inMemoryClass);
        PAGE.stop().animate({
          scrollTop: pageYOffset
        }, 500, 'swing', function () {
          pageYOffset = 0;
          window.addEventListener('scroll', resetPageScroller, window.supportsPassive ? {
            passive: true
          } : false);
        });
      }
    });
  }
});