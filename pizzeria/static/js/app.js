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
  }; // открытие меню


  $('.js-column').on('click', function (event) {
    event.preventDefault();
    var type = $(this).data('type');

    if (type == 'menu') {
      $('.b-column--menu').toggleClass('is-opened');
    } else {
      $('.b-column--cart').toggleClass('is-opened');
    }
  });

  if ($('.app-header__menu').length) {
    var cloneBlock = $('.app-header__menu > ul').clone().addClass('is-mobile desktop-list');
    $('.b-column--menu .b-column__content').prepend(cloneBlock);
  }

  if ($('.app-header__phone').length) {
    var cloneBlock = $('.app-header__phone').clone().removeAttr('class').addClass('is-mobile b-column__phone');
    $('.b-column--menu .b-column__content').append(cloneBlock);
  }

  if ($('.app-header__time').length) {
    var cloneBlock = $('.app-header__time').clone().removeAttr('class').addClass('is-mobile b-column__time');
    $('.b-column--menu .b-column__content').append(cloneBlock);
  }

  $('.is-search').on('click', function (event) {
    event.preventDefault();
    $('.app-header__form').toggleClass('is-opened');
  });
  $('.b-amount__button').on('click', function (event) {
    event.preventDefault();
    var amountItem = $(this).closest('.b-amount');
    var amount = Number(amountItem.find('.b-amount__number').html());

    if ($(this).hasClass('b-amount__button--plus')) {
      amount = amount + 1;
    } else if (amount != 0) {
      amount = amount - 1;
    }

    amountItem.find('.b-amount__number').html(amount);
  });
  $('.b-filter__preference-button').on('click', function (event) {
    event.preventDefault();
    $('.b-filter__preference-button, .b-filter__preference-content').toggleClass('is-opened');
  });
  $(document).on('click', '.b-filter__preference-item', function (event) {
    event.preventDefault();
    $('.b-filter__preference-block').append($(this));
  });
  $('.b-filter__preference-reset').on('click', function (event) {
    event.preventDefault();
    $('.b-filter__preference-content').prepend($('.b-filter__preference-block').html());
    $('.b-filter__preference-block').html("");
  });
  $('.b-filter__close, .b-filter__open').on('click', function (event) {
    event.preventDefault();
    $('.b-filter__content').toggleClass('is-opened');
  });
  $('.c-cart__bonus-trigger').on('click', function (event) {
    event.preventDefault();
    $('.c-cart__bonus-in').slideToggle();
  });
  $('.b-order__item-wrap--receiving .b-radio input').on('change', function (event) {
    $('.b-order__content').slideUp();
    $($(this).data('id')).slideDown();
  });
  var sliderArrow = '<svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M27.4142 14.2928L13.7071 28L12.2929 26.5857L24.5858 14.2928L12.2929 1.99995L13.7071 0.585737L27.4142 14.2928Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M1.6727 13.3437L26 13.3438L26 15.3438L1.6727 15.3437L1.6727 13.3437Z"/></svg>  ';

  if ($('.b-product__items--slider').length) {
    var sliderPics = tns({
      container: '.b-product__items--slider',
      items: 1,
      mouseDrag: true,
      navPosition: 'bottom',
      controlsText: [sliderArrow, sliderArrow],
      responsive: {
        641: {
          items: 2
        },
        1025: {
          items: 3
        },
        1441: {
          items: 4
        }
      }
    });
  }

  $('.b-product__composition-title').on('click', function (event) {
    event.preventDefault();
    $(this).toggleClass('is-opened');
    $(this).closest('.b-product__composition').find('.b-product__composition-block').slideToggle();
  });
  $('.b-region__button').on('click', function (event) {
    event.preventDefault();
    var type = $(this).data('type');
    $('[data-type]').removeClass('is-active');
    $('[data-type="' + type + '"]').addClass('is-active');
  });
  var placemarks = [{
    latitude: 59.915267,
    longitude: 30.312877,
    hintContent: '2-я Красноармейская улица',
    balloonContent: '2-я Красноармейская улица'
  }, {
    latitude: 60.033185,
    longitude: 30.428598,
    hintContent: 'Проспект Просвещения, 99',
    balloonContent: 'Проспект Просвещения, 99'
  }, {
    latitude: 60.006012,
    longitude: 30.264206,
    hintContent: 'Проспект Испытателей, 30 ',
    balloonContent: 'Проспект Испытателей, 30 '
  }, {
    latitude: 59.847037,
    longitude: 30.446618,
    hintContent: 'проспект Девятого Января, 9к1',
    balloonContent: 'проспект Девятого Января, 9к1'
  }];

  if ($("#mapRegion").length) {
    var init = function init() {
      var map = new ymaps.Map("mapRegion", {
        center: [59.918077, 30.304899],
        zoom: 10,
        controls: ['zoomControl'],
        behaviors: ['drag']
      });

      for (var i = 0; i < placemarks.length; i++) {
        geoObjects[i] = new ymaps.Placemark([placemarks[i].latitude, placemarks[i].longitude], {
          hintContent: placemarks[i].hintContent,
          balloonContent: placemarks[i].balloonContent
        }, {
          iconLayout: 'default#image',
          iconImageHref: 'img/map-icon.svg',
          iconImageSIze: [32, 46],
          iconImageOffset: [-16, -46]
        });
      }

      var region = ymaps.geoQuery(ymaps.regions.load("RU", {
        lang: "ru",
        quality: 3
      })).search('properties.hintContent = "Санкт-Петербург"').setOptions({
        fillOpacity: '0.4',
        fillColor: '#1ab7d8',
        strokeColor: '#fa4d09'
      });
      var clusterer = new ymaps.Clusterer({});
      region.addToMap(map);
      map.geoObjects.add(clusterer);
      clusterer.add(geoObjects);
    };

    ymaps.ready(init);
    var geoObjects = [];
  }

  if ($('.b-stocks--slider .b-stocks__content-items').length) {
    var sliderPics = tns({
      container: '.b-stocks--slider .b-stocks__content-items',
      items: 1,
      mouseDrag: true,
      navPosition: 'bottom',
      controlsText: [sliderArrow, sliderArrow]
    });
  }

  $('.b-vacancy__item-title').on('click', function (event) {
    event.preventDefault();
    $(this).closest('.b-vacancy__item').toggleClass('is-active').find('.b-vacancy__item-content').slideToggle();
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