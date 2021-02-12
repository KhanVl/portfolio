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

  $('.b-search input').on('keyup', function (event) {
    if ($(this).val().length > 4) {
      $('.b-search__block').addClass('active');
    } else {
      $('.b-search__block').removeClass('active');
    }
  });
  /**
     * Мобильное меню сайта
     */

  var asideMenuBtn = $('.b-aside-menu-btn');
  var asideMenu = $('.b-aside-menu');
  var asideHead = $('.b-aside-menu__head');
  var asideMenuContent = $('.b-aside-menu__content');
  var asideMenuScroller = $('.b-aside-menu__scroller-content');
  var asideMenuFoot = $('.b-aside-menu__foot');

  function openAsideMenu() {
    asideMenu.addClass('js-animate js-opening');
  }

  function closeAsideMenu() {
    asideMenu.removeClass('js-animate');
    setTimeout(function () {
      asideMenu.removeClass('js-opening');
    }, 150);
  }

  asideMenuBtn.on('click', function (event) {
    event.preventDefault();
    openAsideMenu();
  });
  $('.b-aside-menu__close').on('click', function (event) {
    event.preventDefault();
    closeAsideMenu();
  });
  $('.b-aside-menu__overlay').on('click', function (event) {
    event.preventDefault();
    closeAsideMenu();
  });
  /**
     * Клонирование меню в мобильное
     */

  if ($.exists('.app-header__list')) {
    var newAsideNav = $('.app-header__list').clone(true);
    newAsideNav.removeClass('app-header__list').addClass('aside-nav-list').prependTo(asideMenuScroller);
  }

  if ($.exists('.app-header__folder')) {
    var newAsideNav = $('.app-header__folder').clone(true);
    newAsideNav.removeClass('app-header__folder');
    $('.app-header__folder').after('<ul class="aside-nav-list aside-nav-list--folder aside-nav-list--mobile"><li><a href="#">Каталог товаров</a></li></ul>');
    asideMenuScroller.prepend('<ul class="aside-nav-list aside-nav-list--folder"><li><a href="#">Каталог товаров</a></li></ul>');
    $('.aside-nav-list--folder > li').append(newAsideNav);
  }

  $.each($('.aside-nav-list').find('li'), function (index, element) {
    if ($(element).find('ul').length) {
      var triggerIcon = ['<div class="svg-icon svg-icon--angle-down">', '<svg class="svg-icon__link" fill="#98B115" width="12" height="7" viewBox="0 0 12 7" xmlns="http://www.w3.org/2000/svg"><path d="M1.83895 0.31045L6.0056 4.43531L10.1722 0.31045C10.2717 0.212025 10.3897 0.133951 10.5196 0.0806839C10.6495 0.0274169 10.7887 1.03707e-09 10.9293 0C11.0699 -1.03707e-09 11.2092 0.0274169 11.3391 0.0806839C11.469 0.133951 11.587 0.212025 11.6864 0.31045C11.7858 0.408874 11.8647 0.525721 11.9185 0.654319C11.9723 0.782917 12 0.920748 12 1.05994C12 1.19913 11.9723 1.33696 11.9185 1.46556C11.8647 1.59416 11.7858 1.71101 11.6864 1.80943L6.75731 6.6891C6.65796 6.78765 6.53996 6.86584 6.41005 6.91919C6.28014 6.97254 6.14087 7 6.00023 7C5.85958 7 5.72032 6.97254 5.59041 6.91919C5.4605 6.86584 5.34249 6.78765 5.24314 6.6891L0.314049 1.80943C0.214496 1.71108 0.135515 1.59426 0.0816267 1.46565C0.0277379 1.33704 0 1.19917 0 1.05994C0 0.920708 0.0277379 0.782841 0.0816267 0.654233C0.135515 0.525625 0.214496 0.408802 0.314049 0.31045C0.732861 -0.0935314 1.42014 -0.104162 1.83895 0.31045Z"/></svg> ', '</div>'].join('');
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

  var sliderArrow = '<svg width="13" height="24" viewBox="0 0 13 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.3333 23.6667C10.7227 23.6674 11.1001 23.5318 11.4 23.2833C11.5688 23.1434 11.7083 22.9716 11.8105 22.7777C11.9128 22.5838 11.9758 22.3716 11.9959 22.1533C12.016 21.935 11.9929 21.7149 11.9278 21.5055C11.8627 21.2962 11.757 21.1017 11.6167 20.9333L4.15 12L11.35 3.05C11.4884 2.87952 11.5918 2.68336 11.6542 2.4728C11.7166 2.26223 11.7368 2.04141 11.7135 1.82303C11.6903 1.60465 11.6241 1.39301 11.5188 1.20029C11.4135 1.00756 11.2712 0.83754 11.1 0.700002C10.9276 0.548275 10.7256 0.433829 10.5068 0.363847C10.2881 0.293866 10.0572 0.26986 9.82871 0.293334C9.60022 0.316809 9.37905 0.387259 9.17908 0.500262C8.97911 0.613265 8.80465 0.766381 8.66666 0.950003L0.616662 10.95C0.371526 11.2482 0.237515 11.6223 0.237515 12.0083C0.237515 12.3944 0.371526 12.7684 0.616662 13.0667L8.95 23.0667C9.11719 23.2684 9.32958 23.4278 9.56993 23.5321C9.81028 23.6363 10.0718 23.6824 10.3333 23.6667Z" /></svg> ';

  if ($('.b-block1__slider').length) {
    var sliderPics = tns({
      container: '.b-block1__slider',
      items: 1,
      mouseDrag: true,
      controlsText: [sliderArrow, sliderArrow]
    });
  }

  $('.b-catalog__btn-filter a').on('click', function (event) {
    event.preventDefault();
    $('.b-filter').toggleClass('is-opened');
    $(this).toggleClass('is-opened');
  });
  $('.b-filter__title').on('click', function (event) {
    event.preventDefault();
    $(this).closest('.b-filter__content').find('.b-filter__item').slideToggle();
  });
  $('.b-orders__header').on('click', function (event) {
    event.preventDefault();
    $(this).closest('.b-orders').find('.b-orders__content').slideToggle();
    $(this).toggleClass('is-opened');
  });
  $('.b-orders__trigger').on('click', function (event) {
    event.preventDefault();
    $(this).closest('.b-orders').find('.b-orders__items').slideToggle();
    $(this).toggleClass('is-opened');
  });

  if ($('.b-product__slider').length) {
    var sliderThum;
    var sliderArrow2 = '<svg width="12" height="7" viewBox="0 0 12 7" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.83895 0.31045L6.0056 4.43531L10.1722 0.31045C10.2717 0.212025 10.3897 0.133951 10.5196 0.0806839C10.6495 0.0274169 10.7887 1.03707e-09 10.9293 0C11.0699 -1.03707e-09 11.2092 0.0274169 11.3391 0.0806839C11.469 0.133951 11.587 0.212025 11.6864 0.31045C11.7858 0.408874 11.8647 0.525721 11.9185 0.654319C11.9723 0.782917 12 0.920748 12 1.05994C12 1.19913 11.9723 1.33696 11.9185 1.46556C11.8647 1.59416 11.7858 1.71101 11.6864 1.80943L6.75731 6.6891C6.65796 6.78765 6.53996 6.86584 6.41005 6.91919C6.28014 6.97254 6.14087 7 6.00023 7C5.85958 7 5.72032 6.97254 5.59041 6.91919C5.4605 6.86584 5.34249 6.78765 5.24314 6.6891L0.314049 1.80943C0.214496 1.71108 0.135515 1.59426 0.0816267 1.46565C0.0277379 1.33704 0 1.19917 0 1.05994C0 0.920708 0.0277379 0.782841 0.0816267 0.654233C0.135515 0.525625 0.214496 0.408802 0.314049 0.31045C0.732861 -0.0935314 1.42014 -0.104162 1.83895 0.31045Z" fill="#98B115"/></svg> ';
    var sliderPr = tns({
      container: '.b-product__slider',
      items: 1,
      loop: false,
      navContainer: ".b-product__thumbnails",
      controlsText: [sliderArrow2, sliderArrow2]
    });

    if ($('.b-product__thumbnails').length) {
      sliderThum = tns({
        container: '.b-product__thumbnails',
        items: 3,
        loop: false,
        axis: "vertical",
        swipeAngle: false,
        mouseDrag: true,
        controls: false,
        nav: false
      });
    }

    sliderPr.events.on('transitionEnd', function (info, eventName) {
      // direct access to info object
      sliderThum.goTo(info.index);
    });
  }

  if ($('.b-promotion__items:not(.b-promotion__items--page)').length) {
    var sliderProm = tns({
      container: '.b-promotion__items',
      items: 1,
      gutter: 10,
      mouseDrag: true,
      controlsText: [sliderArrow, sliderArrow],
      responsive: {
        640: {
          items: 2
        },
        1024: {
          gutter: 30,
          items: 3
        }
      }
    });
  }

  if ($('.b-recomendet__items').length) {
    var sliderProm = tns({
      container: '.b-recomendet__items',
      items: 1,
      gutter: 10,
      mouseDrag: true,
      controlsText: [sliderArrow, sliderArrow],
      responsive: {
        640: {
          items: 2
        },
        1024: {
          gutter: 30,
          items: 4
        }
      }
    });
  }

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

  if ($('#mapRegion').length) {
    ymaps.ready(init);
  }

  var geoObjects = [];

  function init() {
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
        iconImageHref: 'img/map-icon.png',
        iconImageSIze: [43, 43],
        iconImageOffset: [-20, -20]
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
    var clusterer = new ymaps.Clusterer({}); // region.addToMap(map);

    map.geoObjects.add(clusterer);
    clusterer.add(geoObjects);
  }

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

  $('.js-form').on('submit', function (event) {
    // event.preventDefault();
    $(this).closest('.remodal').find('.js-request').slideDown();
    $(this).slideUp();
  }); // куить в один клиек

  var buyOneClick = $('[data-remodal-id=buyOneClick]').remodal();
  $('[href="#buyOneClick"]').on('click', function (event) {
    event.preventDefault();
    $('[data-remodal-id=buyOneClick]').find('.js-form').slideDown();
    $('[data-remodal-id=buyOneClick]').find('.js-request').slideUp();
    buyOneClick.open();
  }); // заказать звонок

  var signPersonal = $('[data-remodal-id=signPersonal]').remodal();
  $('[href="#signPersonal"]').on('click', function (event) {
    event.preventDefault();
    $('[data-remodal-id=signPersonal]').find('.js-form').slideDown();
    $('[data-remodal-id=signPersonal]').find('.js-request').slideUp();
    signPersonal.open();
  }); // авторизация

  var userCabinet = $('[data-remodal-id=userCabinet]').remodal();
  $('[href="#userCabinet"]').on('click', function (event) {
    event.preventDefault();
    $('[data-remodal-id=userCabinet]').find('.js-form').slideDown();
    $('[data-remodal-id=userCabinet]').find('.js-request').slideUp();
    userCabinet.open();
  });
});